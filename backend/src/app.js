const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const tenantScopePlugin = require('./middleware/tenantScopePlugin');

// Must run before any model file is required, so every tenant-scoped schema
// (anything with a `store` path) picks up auto-scoping when it's compiled.
mongoose.plugin(tenantScopePlugin);

const resolveStore = require('./middleware/resolveStore');
const dashboardRoutes = require('./routes/dashboardRoutes');
const orderRoutes = require('./routes/orderRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const inventoryRoutes = require('./routes/inventoryRoutes');
const warehouseRoutes = require('./routes/warehouseRoutes');
const customerRoutes = require('./routes/customerRoutes');
const couponRoutes = require('./routes/couponRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const returnRoutes = require('./routes/returnRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const marketingRoutes = require('./routes/marketingRoutes');
const teamRoutes = require('./routes/teamRoutes');
const wishlistRoutes = require('./routes/wishlistRoutes');
const navigationRoutes = require('./routes/navigationRoutes');
const authRoutes = require('./routes/authRoutes');
const meRoutes = require('./routes/meRoutes');
const settingsRoutes = require('./routes/settingsRoutes');
const pageRoutes = require('./routes/pageRoutes');
const appRoutes = require('./routes/appRoutes');
const shippingRoutes = require('./routes/shippingRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const giftCardRoutes = require('./routes/giftCardRoutes');
const currencyRoutes = require('./routes/currencyRoutes');
const themeRoutes = require('./routes/themeRoutes');
const adminAuthRoutes = require('./routes/adminAuthRoutes');
const platformRoutes = require('./routes/platformRoutes');
const signupRoutes = require('./routes/signupRoutes');
const domainRoutes = require('./routes/domainRoutes');
const pageLayoutRoutes = require('./routes/pageLayoutRoutes');
const storeRoutes = require('./routes/storeRoutes');
const billingRoutes = require('./routes/billingRoutes');
const cartRoutes = require('./routes/cartRoutes');
const pushRoutes = require('./routes/pushRoutes');
const publicFormsRoutes = require('./routes/publicFormsRoutes');
const { getSitemap, getRobotsTxt } = require('./controllers/seoController');
const errorHandler = require('./middleware/errorHandler');
const { UPLOAD_DIR } = require('./middleware/upload');

const app = express();

// CLIENT_URL may be a single origin or a comma-separated list (admin-next,
// super-admin-next, the cartdodo.com marketing site, etc). Storefront-next
// traffic isn't affected by this — it's same-origin through the reverse
// proxy on each store's own domain, not a cross-origin browser request.
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173').split(',').map((o) => o.trim());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      callback(new Error('Not allowed by CORS'));
    },
  })
);
// Captures the raw body alongside the parsed one — needed to verify the
// Razorpay webhook's signature, which is computed over the exact bytes
// Razorpay sent, not a re-serialized version of the parsed JSON.
app.use(express.json({ verify: (req, res, buf) => { req.rawBody = buf; } }));
app.use('/uploads', express.static(UPLOAD_DIR));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
// Platform (Super Admin) routes are cross-tenant by nature — mounted ahead
// of resolveStore so they never get bound to any single store's context.
app.use('/api/platform', platformRoutes);
// Store creation itself happens before any store exists, so it must run
// ahead of resolveStore too (same reasoning as /api/platform above).
app.use('/api/signup', signupRoutes);
app.use(resolveStore);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/uploads', uploadRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/warehouses', warehouseRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/coupons', couponRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/returns', returnRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/marketing', marketingRoutes);
app.use('/api/team', teamRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/navigation', navigationRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/me', meRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/pages', pageRoutes);
app.use('/api/apps', appRoutes);
app.use('/api/shipping', shippingRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/gift-cards', giftCardRoutes);
app.use('/api/currency', currencyRoutes);
app.use('/api/theme', themeRoutes);
app.use('/api/admin', adminAuthRoutes);
app.use('/api/domains', domainRoutes);
app.use('/api/page-layout', pageLayoutRoutes);
app.use('/api/store', storeRoutes);
app.use('/api/billing', billingRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/notifications/push', pushRoutes);
app.use('/api', publicFormsRoutes);
app.get('/sitemap.xml', getSitemap);
app.get('/robots.txt', getRobotsTxt);

app.use(errorHandler);

module.exports = app;
