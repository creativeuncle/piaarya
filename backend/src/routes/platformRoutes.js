const express = require('express');
const { login, me } = require('../controllers/platformAuthController');
const { listStores, getStore, createStore, getDashboard, submitContact } = require('../controllers/platformController');
const {
  getPaymentSettings,
  updatePaymentSettings,
  getSmsSettings,
  updateSmsSettings,
  getWhatsappSettings,
  updateWhatsappSettings,
  getEmailSettings,
  updateEmailSettings,
} = require('../controllers/platformSettingsController');
const { handleRazorpayWebhook } = require('../controllers/webhookController');
const { requirePlatformAuth } = require('../middleware/platformAuth');

const router = express.Router();

router.post('/login', login);
router.get('/me', requirePlatformAuth, me);
// Public — the cartdodo.com marketing site's Contact form, no Super Admin
// login involved.
router.post('/contact', submitContact);
// Public — Razorpay calls this directly; it has its own signature-based
// authentication (see webhookController.js), not a Super Admin session.
router.post('/webhooks/razorpay', handleRazorpayWebhook);

router.use(requirePlatformAuth);
router.get('/stores', listStores);
router.post('/stores', createStore);
router.get('/stores/:id', getStore);
router.get('/dashboard', getDashboard);
router.get('/payment-settings', getPaymentSettings);
router.put('/payment-settings', updatePaymentSettings);
router.get('/sms-settings', getSmsSettings);
router.put('/sms-settings', updateSmsSettings);
router.get('/whatsapp-settings', getWhatsappSettings);
router.put('/whatsapp-settings', updateWhatsappSettings);
router.get('/email-settings', getEmailSettings);
router.put('/email-settings', updateEmailSettings);

module.exports = router;
