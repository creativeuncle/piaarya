const Store = require('../models/Store');
const PlatformBill = require('../models/PlatformBill');
const { verifyRazorpayWebhookSignature } = require('../services/platformPaymentGateway');

function billNumberFor(eventId, paymentId) {
  return `BILL-${paymentId || eventId || Date.now()}`;
}

// Razorpay calls this every time something happens on a subscription it
// manages for us — most importantly `subscription.charged`, fired each time
// it auto-renews a store owner's plan every month. We never initiate these
// renewal charges ourselves; Razorpay's Subscriptions product does that
// entirely on its own schedule, and just tells us the result here.
async function handleRazorpayWebhook(req, res, next) {
  try {
    const signature = req.headers['x-razorpay-signature'];
    const valid = await verifyRazorpayWebhookSignature(req.rawBody, signature);
    if (!valid) return res.status(400).json({ message: 'Invalid webhook signature' });

    const { event, payload } = req.body || {};
    const subscriptionEntity = payload?.subscription?.entity;
    const paymentEntity = payload?.payment?.entity;

    // Every event this handler cares about carries a subscription id — look
    // up which store it belongs to once, up front.
    const subscriptionId = subscriptionEntity?.id || paymentEntity?.notes?.subscription_id;
    const store = subscriptionId ? await Store.findOne({ 'billing.razorpaySubscriptionId': subscriptionId }) : null;

    if (event === 'subscription.charged' && store && paymentEntity) {
      const cycleStart = new Date((subscriptionEntity.current_start || Math.floor(Date.now() / 1000)) * 1000);
      const cycleEnd = new Date((subscriptionEntity.current_end || Math.floor(Date.now() / 1000)) * 1000);

      await PlatformBill.findOneAndUpdate(
        { store: store._id, billNumber: billNumberFor(payload?.event, paymentEntity.id) },
        {
          store: store._id,
          billNumber: billNumberFor(payload?.event, paymentEntity.id),
          billType: 'Subscription renewal',
          cycleStart,
          cycleEnd,
          amount: Math.round((paymentEntity.amount || 0) / 100),
          currency: paymentEntity.currency || 'INR',
          status: 'paid',
          issuedAt: new Date(),
        },
        { upsert: true, setDefaultsOnInsert: true }
      );
      store.billing.subscriptionStatus = 'active';
      await store.save();
    } else if (event === 'subscription.halted' || event === 'subscription.cancelled') {
      if (store) {
        store.billing.subscriptionStatus = event === 'subscription.cancelled' ? 'cancelled' : 'halted';
        await store.save();
      }
    } else if (event === 'payment.failed' && store && paymentEntity) {
      await PlatformBill.findOneAndUpdate(
        { store: store._id, billNumber: billNumberFor(payload?.event, paymentEntity.id) },
        {
          store: store._id,
          billNumber: billNumberFor(payload?.event, paymentEntity.id),
          billType: 'Subscription renewal',
          cycleStart: new Date(),
          cycleEnd: new Date(),
          amount: Math.round((paymentEntity.amount || 0) / 100),
          currency: paymentEntity.currency || 'INR',
          status: 'failed',
          issuedAt: new Date(),
        },
        { upsert: true, setDefaultsOnInsert: true }
      );
    }

    // Razorpay just needs a fast 2xx acknowledgement — it retries on
    // anything else, including events this handler doesn't act on.
    res.json({ received: true });
  } catch (err) {
    next(err);
  }
}

module.exports = { handleRazorpayWebhook };
