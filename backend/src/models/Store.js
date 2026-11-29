const mongoose = require('mongoose');
const OWNER_BUSINESS_TYPES = require('../constants/businessTypes');

// A tenant on the platform — one Store = one client's shop. Every
// store-scoped collection (Product, Order, Customer, etc.) will carry a
// `store` reference once tenant-scoping is wired up; this model is just the
// tenant record itself.
const storeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers and hyphens'],
    },
    // Optional custom domain the store owner has pointed at the platform,
    // in addition to the default <slug>.yourdomain.com.
    customDomain: { type: String, trim: true, lowercase: true, default: '' },
    owner: {
      name: { type: String, required: true, trim: true },
      email: { type: String, required: true, trim: true, lowercase: true },
      phone: { type: String, trim: true, default: '' },
      dateOfBirth: { type: Date },
      nationality: { type: String, trim: true, default: '' },
      businessType: {
        type: String,
        enum: ['', ...OWNER_BUSINESS_TYPES.map((t) => t.key)],
        default: '',
      },
      address: {
        line: { type: String, trim: true, default: '' },
        city: { type: String, trim: true, default: '' },
        state: { type: String, trim: true, default: '' },
        pincode: { type: String, trim: true, default: '' },
      },
    },
    // Business verification details — separate from the owner's own
    // (personal) identity above, since the registered business may have a
    // different legal name, address and contact number.
    business: {
      legalName: { type: String, trim: true, default: '' },
      phone: { type: String, trim: true, default: '' },
      address: {
        line: { type: String, trim: true, default: '' },
        apartment: { type: String, trim: true, default: '' },
        city: { type: String, trim: true, default: '' },
        state: { type: String, trim: true, default: '' },
        pincode: { type: String, trim: true, default: '' },
      },
    },
    category: { type: String, trim: true, default: '' },
    status: { type: String, enum: ['active', 'suspended'], default: 'active' },
    plan: { type: String, enum: ['free', 'starter', 'pro', 'basic', 'super'], default: 'free' },
    // CartDodo's own Razorpay Subscription auto-charging this store owner
    // every month for their plan — separate from paymentReference on Order,
    // which is a customer's own one-time payment to this store.
    billing: {
      razorpaySubscriptionId: { type: String, default: '' },
      razorpayCustomerId: { type: String, default: '' },
      subscriptionStatus: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Store', storeSchema);
