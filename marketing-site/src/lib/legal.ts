export type LegalSection = { heading: string; body?: string[]; list?: string[] };
export type LegalDoc = {
  slug: string;
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

const CONTACT = "support@dodocart.com"; // TODO: replace with the real support email
const UPDATED = "8 November 2026";

export const legalDocs: LegalDoc[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description: "How Cart Dodo collects, uses and protects your information.",
    updated: UPDATED,
    intro:
      "Your privacy matters to us. This policy explains what information Cart Dodo collects, how we use it, and the choices you have.",
    sections: [
      {
        heading: "Information we collect",
        body: ["We collect information you give us directly and information generated when you use our services."],
        list: [
          "Account details such as your name, email address, phone number and store name.",
          "Billing information such as billing address and GST details. Card and UPI details are handled by our payment partners and are not stored by us.",
          "Content you add to the platform, including products, tasks, files and customer data.",
          "Usage and device data such as IP address, browser type, pages visited and actions taken.",
        ],
      },
      {
        heading: "How we use your information",
        list: [
          "To provide, maintain and improve the Cart Dodo platform.",
          "To process payments and send invoices, receipts and service notices.",
          "To provide support and respond to your requests.",
          "To detect, prevent and address fraud, abuse and security issues.",
          "To send product updates and marketing messages, which you can opt out of at any time.",
        ],
      },
      {
        heading: "Cookies and similar technologies",
        body: [
          "We use cookies to keep you signed in, remember preferences and understand how the site is used. You can control cookies through your browser settings, though some features may not work without them.",
        ],
      },
      {
        heading: "How we share information",
        body: ["We do not sell your personal information. We share it only in these situations:"],
        list: [
          "With service providers who help us run the platform, such as hosting, payments, analytics and email delivery, under confidentiality obligations.",
          "When required by law, court order or a valid government request.",
          "In connection with a merger, acquisition or sale of assets, with notice to you.",
          "With your consent or at your direction.",
        ],
      },
      {
        heading: "Data security",
        body: [
          "We use industry-standard safeguards, including encryption in transit and at rest, access controls and regular security reviews. No system is completely secure, so we cannot guarantee absolute security.",
        ],
      },
      {
        heading: "Data retention",
        body: [
          "We keep your information for as long as your account is active or as needed to provide the service. We may retain certain records for longer where required for legal, tax or accounting purposes.",
        ],
      },
      {
        heading: "Your rights and choices",
        list: [
          "Access, correct or update your personal information from your account settings.",
          "Request deletion of your account and associated data.",
          "Opt out of marketing emails using the unsubscribe link.",
          "Contact us to raise any privacy concern or request.",
        ],
      },
      {
        heading: "Children's privacy",
        body: ["Our services are not directed to children under 18, and we do not knowingly collect their information."],
      },
      {
        heading: "Changes to this policy",
        body: [
          "We may update this policy from time to time. When we make material changes we will update the date above and, where appropriate, notify you.",
        ],
      },
      {
        heading: "Contact us",
        body: [`If you have questions about this policy, write to us at ${CONTACT}.`],
      },
    ],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms & Conditions",
    description: "The terms that govern your use of Cart Dodo.",
    updated: UPDATED,
    intro:
      "These Terms & Conditions govern your access to and use of Cart Dodo. By creating an account or using our services, you agree to them.",
    sections: [
      {
        heading: "Eligibility and accounts",
        list: [
          "You must be at least 18 years old and able to enter into a binding contract.",
          "You are responsible for the accuracy of your account information and for keeping your login credentials secure.",
          "You are responsible for all activity that occurs under your account.",
        ],
      },
      {
        heading: "Use of the service",
        body: ["You agree not to misuse the platform. In particular, you will not:"],
        list: [
          "Use the service for any unlawful, fraudulent or harmful purpose.",
          "Sell prohibited, counterfeit or restricted goods through your store.",
          "Attempt to gain unauthorised access to the platform or other users' data.",
          "Interfere with or disrupt the service, or reverse engineer any part of it.",
        ],
      },
      {
        heading: "Plans, fees and payment",
        list: [
          "Paid plans are billed in Indian Rupees (₹) in advance, monthly or yearly, as selected at purchase.",
          "Prices are exclusive of GST and other applicable taxes unless stated otherwise.",
          "Subscriptions renew automatically until cancelled. You can cancel at any time from your account settings, effective at the end of the current billing period.",
          "We may change pricing with at least 30 days' notice before your next renewal.",
        ],
      },
      {
        heading: "Your content",
        body: [
          "You retain ownership of the content you add to Cart Dodo. You grant us a limited licence to host, process and display it solely to operate and improve the service for you. You are responsible for ensuring you have the rights to the content you upload.",
        ],
      },
      {
        heading: "Our intellectual property",
        body: [
          "Cart Dodo, including its software, design, logos and documentation, is owned by us and protected by intellectual property laws. These terms do not grant you any right to our trademarks or branding.",
        ],
      },
      {
        heading: "Availability and changes",
        body: [
          "We work hard to keep the service available but do not guarantee uninterrupted access. We may modify, suspend or discontinue features with reasonable notice where possible.",
        ],
      },
      {
        heading: "Suspension and termination",
        body: [
          "We may suspend or terminate your access if you breach these terms, fail to pay fees, or use the service in a way that creates risk or legal exposure. You may stop using the service and close your account at any time.",
        ],
      },
      {
        heading: "Disclaimer and limitation of liability",
        body: [
          "The service is provided on an “as is” and “as available” basis. To the maximum extent permitted by law, Cart Dodo is not liable for indirect, incidental or consequential damages, and our total liability for any claim is limited to the fees you paid in the three months before the claim arose.",
        ],
      },
      {
        heading: "Governing law",
        body: [
          "These terms are governed by the laws of India. Courts at our registered location will have exclusive jurisdiction over any dispute, subject to applicable law.",
        ],
      },
      {
        heading: "Changes to these terms",
        body: ["We may update these terms occasionally. Continued use of the service after changes take effect means you accept the updated terms."],
      },
      {
        heading: "Contact us",
        body: [`Questions about these terms? Reach us at ${CONTACT}.`],
      },
    ],
  },
  {
    slug: "return-and-refund",
    title: "Return & Refund Policy",
    description: "Our policy on cancellations, returns and refunds.",
    updated: UPDATED,
    intro:
      "We want you to be happy with Cart Dodo. This policy explains how cancellations and refunds work for our subscription plans.",
    sections: [
      {
        heading: "Free trial and free plan",
        body: [
          "You can try Cart Dodo on the free plan before paying. No payment is taken until you choose to upgrade to a paid plan.",
        ],
      },
      {
        heading: "Refund eligibility",
        list: [
          "New paid subscriptions are eligible for a full refund if requested within 7 days of the first payment.",
          "Refunds are available for duplicate or accidental charges when reported within 7 days.",
          "If you were charged due to a technical error on our side, we will correct it in full.",
        ],
      },
      {
        heading: "Non-refundable items",
        list: [
          "Renewal payments, once the renewal has been processed, unless the charge was made in error.",
          "Partial refunds for unused time on monthly or yearly plans after the 7-day window.",
          "Add-ons, domain registrations and third-party services that have already been fulfilled.",
          "Accounts terminated for violating our Terms & Conditions.",
        ],
      },
      {
        heading: "Cancelling your subscription",
        body: [
          "You can cancel at any time from your account settings. Your plan stays active until the end of the current billing period, after which it will not renew. Cancelling stops future charges but does not automatically trigger a refund.",
        ],
      },
      {
        heading: "How to request a refund",
        list: [
          `Email ${CONTACT} from your registered email address.`,
          "Include your store name, the payment date and the reason for the request.",
          "We will review and respond within 3 business days.",
        ],
      },
      {
        heading: "Refund timelines",
        body: [
          "Approved refunds are issued to the original payment method. Depending on your bank or payment provider, it may take 5–10 business days for the amount to appear in your account.",
        ],
      },
      {
        heading: "Returns of goods sold through stores",
        body: [
          "Cart Dodo provides software to merchants. Returns and refunds for products purchased from a merchant's store are governed by that merchant's own policy, so please contact the store directly.",
        ],
      },
      {
        heading: "Contact us",
        body: [`For any billing question, write to ${CONTACT}.`],
      },
    ],
  },
];

export const getLegalDoc = (slug: string) => legalDocs.find((d) => d.slug === slug);
