const crypto = require('crypto');
const Razorpay = require('razorpay');
const PlatformSettings = require('../models/PlatformSettings');

// Separate from paymentGateway.js (a store's own Razorpay account, used to
// charge that store's customers) — this is CartDodo's own Razorpay account,
// used to charge a store owner for their Basic/Super plan subscription.
async function getPlatformRazorpayCredentials() {
  const settings = await PlatformSettings.findOne();
  return {
    keyId: settings?.razorpay?.keyId,
    keySecret: settings?.razorpay?.keySecret,
    webhookSecret: settings?.razorpay?.webhookSecret,
  };
}

async function getPlatformRazorpayClient() {
  const { keyId, keySecret } = await getPlatformRazorpayCredentials();
  if (!keyId || !keySecret) return null;
  return new Razorpay({ key_id: keyId, key_secret: keySecret });
}

async function isPlatformRazorpayConfigured() {
  return Boolean(await getPlatformRazorpayClient());
}

// Reuses the cached Plan for this CartDodo plan tier as long as its amount
// still matches current pricing — Razorpay Plans are immutable, so a price
// change needs a brand new one (the old one is simply abandoned; existing
// subscribers already on it are unaffected).
async function getOrCreateRazorpayPlan(planKey, amount) {
  const razorpay = await getPlatformRazorpayClient();
  if (!razorpay) {
    throw new Error('Razorpay is not configured. Add Razorpay keys in Super Admin > Payment Settings.');
  }

  const settings = await PlatformSettings.findOne();
  const cached = settings?.razorpay?.plans?.[planKey];
  if (cached?.id && cached.amount === amount) return cached.id;

  const plan = await razorpay.plans.create({
    period: 'monthly',
    interval: 1,
    item: {
      name: `CartDodo ${planKey === 'super' ? 'Super' : 'Basic'} Plan`,
      amount: Math.round(amount * 100),
      currency: 'INR',
    },
  });

  await PlatformSettings.findOneAndUpdate(
    {},
    { [`razorpay.plans.${planKey}`]: { id: plan.id, amount } },
    { upsert: true }
  );

  return plan.id;
}

// total_count is required by Razorpay's API — a large number here just
// means "renew monthly for a very long time" rather than a real expiry; the
// subscription still renews every month until it's cancelled.
async function createRazorpaySubscription(planId) {
  const razorpay = await getPlatformRazorpayClient();
  if (!razorpay) {
    throw new Error('Razorpay is not configured. Add Razorpay keys in Super Admin > Payment Settings.');
  }
  const { keyId } = await getPlatformRazorpayCredentials();
  const subscription = await razorpay.subscriptions.create({
    plan_id: planId,
    customer_notify: 1,
    total_count: 1200,
  });
  return { ...subscription, keyId };
}

async function cancelRazorpaySubscription(subscriptionId) {
  const razorpay = await getPlatformRazorpayClient();
  if (!razorpay) return;
  await razorpay.subscriptions.cancel(subscriptionId);
}

// Checkout's subscription flow signs payment_id|subscription_id — note the
// field order is flipped from the one-time order flow (order_id|payment_id).
async function verifyPlatformRazorpaySubscriptionSignature({ razorpayPaymentId, razorpaySubscriptionId, razorpaySignature }) {
  const { keySecret } = await getPlatformRazorpayCredentials();
  if (!keySecret) return false;
  const expected = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpayPaymentId}|${razorpaySubscriptionId}`)
    .digest('hex');
  return expected === razorpaySignature;
}

// Webhook payloads are signed over the raw request body with a separate
// "webhook secret" (set in Razorpay Dashboard > Webhooks, and again here in
// Super Admin > Payment Settings) — not the account's API key secret.
async function verifyRazorpayWebhookSignature(rawBody, signatureHeader) {
  const { webhookSecret } = await getPlatformRazorpayCredentials();
  if (!webhookSecret || !signatureHeader) return false;
  const expected = crypto.createHmac('sha256', webhookSecret).update(rawBody).digest('hex');
  return expected === signatureHeader;
}

module.exports = {
  isPlatformRazorpayConfigured,
  getOrCreateRazorpayPlan,
  createRazorpaySubscription,
  cancelRazorpaySubscription,
  verifyPlatformRazorpaySubscriptionSignature,
  verifyRazorpayWebhookSignature,
};
