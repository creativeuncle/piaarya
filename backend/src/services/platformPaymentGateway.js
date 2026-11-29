const crypto = require('crypto');
const Razorpay = require('razorpay');
const PlatformSettings = require('../models/PlatformSettings');

// Separate from paymentGateway.js (a store's own Razorpay account, used to
// charge that store's customers) — this is CartDodo's own Razorpay account,
// used to charge a store owner for their Basic/Super plan subscription.
async function getPlatformRazorpayCredentials() {
  const settings = await PlatformSettings.findOne();
  return { keyId: settings?.razorpay?.keyId, keySecret: settings?.razorpay?.keySecret };
}

async function getPlatformRazorpayClient() {
  const { keyId, keySecret } = await getPlatformRazorpayCredentials();
  if (!keyId || !keySecret) return null;
  return new Razorpay({ key_id: keyId, key_secret: keySecret });
}

async function isPlatformRazorpayConfigured() {
  return Boolean(await getPlatformRazorpayClient());
}

async function createPlatformRazorpayOrder({ amount, receipt }) {
  const razorpay = await getPlatformRazorpayClient();
  if (!razorpay) {
    throw new Error('Razorpay is not configured. Add Razorpay keys in Super Admin > Payment Settings.');
  }
  const { keyId } = await getPlatformRazorpayCredentials();
  const order = await razorpay.orders.create({
    amount: Math.round(amount * 100),
    currency: 'INR',
    receipt,
  });
  return { ...order, keyId };
}

async function verifyPlatformRazorpaySignature({ razorpayOrderId, razorpayPaymentId, razorpaySignature }) {
  const { keySecret } = await getPlatformRazorpayCredentials();
  if (!keySecret) return false;
  const expected = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex');
  return expected === razorpaySignature;
}

module.exports = {
  isPlatformRazorpayConfigured,
  createPlatformRazorpayOrder,
  verifyPlatformRazorpaySignature,
};
