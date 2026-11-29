export const brand = { name: "Cart Dodo", year: 2026 };

export const authLinks = { login: "/login", buildStore: "/signup" };

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Why Choose", href: "/why-choose" },
  { label: "Testimonial", href: "/#testimonial" },
  { label: "Pricing", href: "/pricing" },
];

export const whyStats = [
  { value: "Unlimited", title: "Products", desc: "Add and manage unlimited products across your online store." },
  { value: "Multi-Store", title: "Ready", desc: "Manage multiple independent online stores from one centralized platform." },
  { value: "2 Plans", title: "Flexible Pricing", desc: "Choose between Basic and Super plans based on your business needs." },
  { value: "24/7", title: "Premium Support", desc: "Get round-the-clock support with the Super plan to keep your business running smoothly." },
];

export const features = [
  { title: "Product Management", desc: "Manage unlimited products, organize categories and track your inventory across multiple warehouses with ease." },
  { title: "Seamless Order Management", desc: "Manage customer orders, generate invoices and handle returns and exchanges from one centralized dashboard." },
  { title: "Marketing & Promotions", desc: "Create discount coupons, run email and WhatsApp campaigns, and grow your customer base with built-in marketing tools." },
  { title: "Inventory Management", desc: "Keep track of your stock levels, manage inventory across warehouses and stay updated on product availability." },
  { title: "Analytics & Reports", desc: "Monitor your store's performance, track business activity and gain insights through your analytics dashboard." },
  { title: "Team Management", desc: "Invite team members, assign roles and permissions, and collaborate efficiently to manage your online store." },
  { title: "Customer Management", desc: "Manage your customer directory, view customer profiles and keep all your customer information organized." },
  { title: "Storefront Customization", desc: "Choose from ready-made storefront themes and customize your homepage layout with the built-in Theme Editor." },
  { title: "Returns & Exchanges", desc: "Let customers raise return and exchange requests while you manage them directly from your admin dashboard." },
  { title: "Reviews & Wishlist", desc: "Manage product reviews, respond to customer feedback and monitor wishlist activity to understand customer interests." },
  { title: "Payments & Checkout", desc: "Connect your own Razorpay account, accept customer payments and provide a smooth checkout experience." },
  { title: "Store Settings & Integrations", desc: "Manage custom domains, shipping zones, GST, currencies, notifications and social login integrations from one place." },
];

export const faqs = [
  { q: "What is Cart Dodo?", a: "Cart Dodo is an all-in-one ecommerce SaaS platform that lets you create, manage and grow your own online store without worrying about hosting or technical setup." },
  { q: "Do I need my own domain to start?", a: "No. Every store gets a free subdomain (yourstore.cartdodo.com). You can also connect your own custom domain anytime." },
  { q: "What's the difference between Basic and Super plans?", a: "Both plans include a complete online store with unlimited products, inventory and analytics. Super offers unlimited team members, SMS notifications and 24/7 support." },
  { q: "How do my customers pay me?", a: "You can connect your own Razorpay account to your store and receive payments directly from your customers for their orders." },
  { q: "Can I customize the look of my online store?", a: "Absolutely! Choose from our ready-made storefront themes and customize your homepage layout section by section using the built-in Theme Editor." },
];

export const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "Why Choose", href: "/why-choose" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Return & Refund", href: "/return-and-refund" },
    ],
  },
];

export const inrPlans = [
  {
    name: "Basic",
    monthly: 999,
    yearly: 799, // assumption: 20% yearly discount
    desc: "Everything you need to launch and run your online store.",
    features: [
      "Customized online store",
      "Unlimited Products",
      "Returns & Exchange",
      "Analytics",
      "Inventory",
      "2 Team members",
      "Email Notifications",
      "5 Themes",
      "Basic support",
    ],
    cta: "Start with Basic",
    highlight: true,
  },
  {
    name: "Super",
    monthly: 1999,
    yearly: 1599, // assumption: 20% yearly discount
    desc: "Advanced tools to manage your team and scale your business.",
    features: [
      "Customized online store",
      "Unlimited Products",
      "Returns & Exchange",
      "Analytics",
      "Inventory",
      "5 Team members",
      "Email/SMS Notifications",
      "20 Themes",
      "Fast checkout",
      "24/7 support",
    ],
    cta: "Go Super",
    highlight: false,
  },
];

export const featureHighlights = [
  {
    eyebrow: "Product Management",
    image: { src: "/features/products.jpg", alt: "Cart Dodo admin Products screen" },
    title: "Manage your entire product catalog with ease",
    desc: "Add unlimited products, organize categories and keep your inventory organized — all from one simple dashboard.",
    points: ["Unlimited products and categories", "Inventory tracking across warehouses", "Easy product catalog management"],
  },
  {
    eyebrow: "Order Management",
    image: { src: "/features/orders.jpg", alt: "Cart Dodo admin Orders screen" },
    title: "Manage every order, from checkout to delivery",
    desc: "Stay on top of every customer order with a centralized dashboard. Manage orders, generate invoices and handle returns or exchanges with ease.",
    points: ["Centralized order management", "Easy invoice generation", "Returns and exchange handling"],
  },
  {
    eyebrow: "Analytics & Reports",
    image: { src: "/features/analytics.jpg", alt: "Cart Dodo admin Analytics screen" },
    title: "Understand how your store is performing",
    desc: "Get a clear view of your store's performance with a centralized analytics dashboard. Track business activity and make informed decisions to grow your online business.",
    points: ["Store performance dashboard", "Monitor business activity", "Track your store's progress"],
  },
];

export const reasons = [
  { title: "Built for speed", desc: "A fast, clean interface that gets out of your way so your team can move quickly." },
  { title: "Secure by design", desc: "Bank-level encryption, granular permissions and regular audits protect your data." },
  { title: "Made for teams", desc: "Real-time collaboration keeps everyone aligned, whether you are 5 people or 500." },
  { title: "Clear insights", desc: "Dashboards and reports show progress and bottlenecks without manual updates." },
  { title: "Easy to customise", desc: "Adapt boards, workflows and branding to fit the way your team already works." },
  { title: "Support that cares", desc: "Real people ready to help, from onboarding to your hardest questions." },
];

// Cart Dodo includes every row; `others` is true, false or "Depends".
export const comparison: { feature: string; others: boolean | "Depends" }[] = [
  { feature: "Ready-to-use online store", others: true },
  { feature: "Free store subdomain", others: "Depends" },
  { feature: "No separate hosting required", others: "Depends" },
  { feature: "Unlimited product management", others: "Depends" },
  { feature: "Built-in inventory management", others: "Depends" },
  { feature: "Order & invoice management", others: "Depends" },
  { feature: "Email & WhatsApp marketing", others: false },
  { feature: "Store analytics dashboard", others: "Depends" },
  { feature: "Team roles & permissions", others: false },
  { feature: "Custom domain connection", others: true },
  { feature: "Returns & exchange management", others: false },
  { feature: "Integrated Razorpay payments", others: "Depends" },
];

// A card shows "Sample review" unless approved is true (the person has OK'd
// the wording and photo). Add new reviews with approved: false until then.
export const testimonialSlides = [
  {
    name: "Shubham",
    photo: "/reviews/store-owner-2.jpg",
    approved: true,
    quote: "Earlier, managing orders through WhatsApp and spreadsheets was getting confusing. With Cart Dodo, everything is organized in one dashboard. I can manage orders, generate invoices and keep track of everything in one place.",
  },
  {
    name: "Priya Sharma",
    photo: "/reviews/store-owner-1.jpg",
    approved: true,
    quote: "I'm not very technical, so I was worried about setting up my online store. But with Cart Dodo, getting started was surprisingly easy. I created my store, selected a theme and added my products without any hassle.",
  },
  {
    name: "Rohan Verma",
    photo: "/reviews/store-owner-6.jpg",
    approved: true,
    quote: "What I love most about Cart Dodo is how easy it makes inventory management. I can track stock levels, know which products are running low and use analytics to understand how my store is performing.",
  },
  {
    name: "Harvinder Singh",
    photo: "/reviews/store-owner-7.jpg",
    approved: true,
    quote: "We had been running our business offline for years and wanted to expand online. Cart Dodo made the transition simple. Setting up our store and connecting our own Razorpay account was straightforward.",
  },
  {
    name: "Simran Kaur",
    photo: "/reviews/store-owner-3.jpg",
    approved: true,
    quote: "Running promotional offers is much easier now. I can create discount coupons and run email and WhatsApp campaigns to reach my customers. It makes managing festive sales and special offers much simpler.",
  },
  {
    name: "Mehak",
    photo: "/reviews/store-owner-4.jpg",
    approved: true,
    quote: "I wanted one platform to manage my entire online business without dealing with multiple tools. Cart Dodo brings products, orders, customers, inventory and reviews together in one place. It makes daily store management much easier.",
  },
];

export const aboutStats = [
  { value: "10k+", label: "Active users" },
  { value: "50+", label: "Countries reached" },
  { value: "99.9%", label: "Uptime" },
  { value: "24/7", label: "Customer support" },
];

export const aboutValues = [
  { title: "Customer first", desc: "Every feature starts with a real problem our users face, and we measure success by their results." },
  { title: "Simplicity", desc: "Powerful software should feel effortless. We remove steps, clutter and jargon wherever we can." },
  { title: "Trust and security", desc: "We protect your data like our own, with transparent practices and bank-level security." },
  { title: "Always improving", desc: "We ship often, listen closely and keep raising the bar on speed, quality and reliability." },
];

export const milestones = [
  { year: "2023", title: "The idea", desc: "Cart Dodo starts as a small side project to help local shop owners get online." },
  { year: "2024", title: "First launch", desc: "We open to our first 500 merchants and learn what they actually need." },
  { year: "2025", title: "Growing fast", desc: "10,000 users, new automation and analytics, and our first team offsite." },
  { year: "2026", title: "Going further", desc: "Expanding across regions with deeper integrations and a mobile-first experience." },
];

export const team = [
  { name: "Aarav Mehta", role: "Co-founder & CEO", bg: "from-indigo-300 to-indigo-700" },
  { name: "Priya Sharma", role: "Co-founder & CTO", bg: "from-rose-300 to-rose-700" },
  { name: "Rohan Verma", role: "Head of Product", bg: "from-emerald-300 to-emerald-800" },
  { name: "Neha Kapoor", role: "Head of Growth", bg: "from-amber-300 to-orange-700" },
];
