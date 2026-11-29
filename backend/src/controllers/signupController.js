const bcrypt = require('bcryptjs');
const Store = require('../models/Store');
const TeamMember = require('../models/TeamMember');
const PlatformSettings = require('../models/PlatformSettings');
const PlatformBill = require('../models/PlatformBill');
const { signAdminToken } = require('../middleware/adminAuth');
const {
  isPlatformRazorpayConfigured,
  getOrCreateRazorpayPlan,
  createRazorpaySubscription,
  verifyPlatformRazorpaySubscriptionSignature,
} = require('../services/platformPaymentGateway');

const SLUG_PATTERN = /^[a-z0-9-]+$/;
const RESERVED_SLUGS = new Set(['www', 'admin', 'api', 'app', 'default']);
const GST_RATE = 0.18;

function toPublicMember(member) {
  return { id: member._id, name: member.name, email: member.email, role: member.role, store: member.store };
}

function validateSignupBody(body) {
  const { owner, store } = body || {};
  if (!owner?.name || !owner?.email || !owner?.password) {
    return 'Name, email, and password are required';
  }
  if (owner.password.length < 6) {
    return 'Password must be at least 6 characters';
  }
  if (!store?.name || !store?.slug) {
    return 'Store name and URL are required';
  }
  const slug = String(store.slug).toLowerCase().trim();
  if (!SLUG_PATTERN.test(slug) || RESERVED_SLUGS.has(slug)) {
    return 'That store URL is not available';
  }
  return null;
}

// Shared by the free path (signup) and the paid path (verifyAndCreate,
// after a successful Razorpay payment) — creates the Store + its owner
// TeamMember and signs them in.
async function createStoreAndOwner({ owner, store, plan }) {
  const slug = String(store.slug).toLowerCase().trim();
  const existingStore = await Store.findOne({ slug });
  if (existingStore) {
    const err = new Error('That store URL is already taken');
    err.status = 409;
    throw err;
  }

  const newStore = await Store.create({
    name: store.name,
    slug,
    category: store.category || '',
    plan: plan === 'super' ? 'super' : 'basic',
    owner: {
      name: owner.name,
      email: owner.email,
      phone: owner.phone || '',
      address: {
        line: owner.address?.line || '',
        city: owner.address?.city || '',
        state: owner.address?.state || '',
        pincode: owner.address?.pincode || '',
      },
    },
  });

  const passwordHash = await bcrypt.hash(owner.password, 10);
  const member = await TeamMember.create({
    store: newStore._id,
    name: owner.name,
    email: owner.email,
    passwordHash,
    role: 'super_admin',
  });

  return { store: newStore, member };
}

async function checkSlug(req, res, next) {
  try {
    const slug = String(req.query.slug || '').toLowerCase().trim();
    if (!slug || !SLUG_PATTERN.test(slug) || RESERVED_SLUGS.has(slug)) {
      return res.json({ available: false });
    }
    const existing = await Store.findOne({ slug });
    res.json({ available: !existing });
  } catch (err) {
    next(err);
  }
}

// Free signup — used directly when no plan pricing is configured yet (see
// createSignupOrder below), so onboarding never breaks just because Super
// Admin hasn't finished setting up billing.
async function signup(req, res, next) {
  try {
    const error = validateSignupBody(req.body);
    if (error) return res.status(400).json({ message: error });

    const { owner, store, plan } = req.body;
    const { store: newStore, member } = await createStoreAndOwner({ owner, store, plan });

    res.status(201).json({
      token: signAdminToken(member),
      member: toPublicMember(member),
      store: { id: newStore._id, name: newStore.name, slug: newStore.slug },
    });
  } catch (err) {
    if (err.status) return res.status(err.status).json({ message: err.message });
    if (err.code === 11000) {
      return res.status(409).json({ message: 'That store URL is already taken' });
    }
    next(err);
  }
}

// Step 1 of the paid signup flow: tells the marketing site whether a
// Razorpay subscription is actually required (Super Admin has configured
// both Razorpay keys and a non-zero price for this plan), and if so, opens
// a Razorpay Subscription (auto-renewing every month — this is what
// actually sets up the recurring mandate, not a one-time Order). No Store
// exists yet at this point — it's only created after the first payment is
// verified (see verifyAndCreate).
async function createSignupOrder(req, res, next) {
  try {
    const { plan } = req.body || {};
    const planKey = plan === 'super' ? 'super' : 'basic';

    const settings = await PlatformSettings.findOne();
    const basePrice = settings?.planPricing?.[planKey] || 0;
    const configured = basePrice > 0 && (await isPlatformRazorpayConfigured());

    if (!configured) {
      return res.json({ requiresPayment: false });
    }

    const amount = Math.round(basePrice * (1 + GST_RATE));
    const razorpayPlanId = await getOrCreateRazorpayPlan(planKey, amount);
    const subscription = await createRazorpaySubscription(razorpayPlanId);

    res.json({
      requiresPayment: true,
      razorpay: { subscriptionId: subscription.id, keyId: subscription.keyId },
    });
  } catch (err) {
    next(err);
  }
}

// Step 2 of the paid signup flow: verifies the Razorpay Checkout widget's
// signature (proof the first payment + mandate authorization really
// happened, not forged in the browser), then creates the Store + owner
// exactly like the free path, saves the subscription id so future monthly
// renewals (handled entirely by Razorpay, see webhookController.js) can be
// matched back to this store, plus a paid PlatformBill for this first cycle
// so it shows up in Settings > Billing right away.
async function verifyAndCreate(req, res, next) {
  try {
    const { razorpaySubscriptionId, razorpayPaymentId, razorpaySignature, owner, store, plan } = req.body || {};
    if (!razorpaySubscriptionId || !razorpayPaymentId || !razorpaySignature) {
      return res.status(400).json({ message: 'Missing Razorpay payment details' });
    }

    const error = validateSignupBody({ owner, store });
    if (error) return res.status(400).json({ message: error });

    const valid = await verifyPlatformRazorpaySubscriptionSignature({
      razorpayPaymentId,
      razorpaySubscriptionId,
      razorpaySignature,
    });
    if (!valid) return res.status(400).json({ message: 'Payment verification failed' });

    const { store: newStore, member } = await createStoreAndOwner({ owner, store, plan });
    newStore.billing = { razorpaySubscriptionId, subscriptionStatus: 'active' };
    await newStore.save();

    const planKey = newStore.plan;
    const settings = await PlatformSettings.findOne();
    const basePrice = settings?.planPricing?.[planKey] || 0;
    const amount = Math.round(basePrice * (1 + GST_RATE));
    const cycleStart = new Date();
    const cycleEnd = new Date(cycleStart.getFullYear(), cycleStart.getMonth() + 1, cycleStart.getDate());

    await PlatformBill.create({
      store: newStore._id,
      billNumber: `BILL-${Date.now()}`,
      billType: 'Signup payment',
      cycleStart,
      cycleEnd,
      amount,
      currency: 'INR',
      status: 'paid',
      issuedAt: new Date(),
    });

    res.status(201).json({
      token: signAdminToken(member),
      member: toPublicMember(member),
      store: { id: newStore._id, name: newStore.name, slug: newStore.slug },
    });
  } catch (err) {
    if (err.status) return res.status(err.status).json({ message: err.message });
    if (err.code === 11000) {
      return res.status(409).json({ message: 'That store URL is already taken' });
    }
    next(err);
  }
}

module.exports = { checkSlug, signup, createSignupOrder, verifyAndCreate };
