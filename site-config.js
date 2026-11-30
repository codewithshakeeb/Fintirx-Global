/**
 * Fintrix Global — Centralized Site Configuration
 * Populate [REAL DATA NEEDED] fields before custom domain launch.
 */
window.FINTRIX_CONFIG = {
  brandName: 'Fintrix Global',
  canonicalBaseUrl: 'https://fintirx-global.vercel.app', // [REAL DATA NEEDED: Switch to https://fintrixglobal.com when DNS is connected]
  contact: {
    phoneDisplay: '+92 300 1234567', // [REAL DATA NEEDED: Replace with verified business phone]
    phoneHref: 'tel:+923001234567',
    whatsappNumber: '923001234567', // [REAL DATA NEEDED: Replace with verified WhatsApp Business number]
    email: 'support@fintrixglobal.com',
    hours: 'Mon – Fri: 9:00 AM – 6:00 PM PKT',
    officeAddress: 'Karachi, Pakistan' // [REAL DATA NEEDED: Add full verified street address & SECP registration]
  },
  // [OWNER TO CONFIRM FINAL COPY]: Update hero headline/description for US-only vs US/UK scope.
  hero: {
    headline: 'Formation Faster',
    description: 'Launch your US or UK business from anywhere in the world. We handle the paperwork, filings, and compliance so you can focus on building your vision.'
  },
  // [OWNER TO CONFIRM FINAL COPY]: 6 Core Services for "Start Smart. Stay Compliant."
  coreServices: [
    {
      id: 'start-business',
      title: 'Start Your Business',
      description: 'We help you register your US LLC or UK LTD remotely, ensuring clean compliance from day one.'
    },
    {
      id: 'business-docs',
      title: 'Business Documentation',
      description: 'We prepare essential corporate records for banking, taxes, and e-commerce, including your Operating Agreement and Articles of Organization.'
    },
    {
      id: 'registered-agent',
      title: 'Registered Agent Service',
      description: 'We coordinate a reliable Registered Agent to receive official state and legal correspondence on your behalf.'
    },
    {
      id: 'sales-tax-reseller',
      title: 'Sales Tax & Reseller Support',
      description: 'We help set up your US sales tax permits and reseller documentation so you can stay compliant while sourcing tax-exempt inventory.'
    },
    {
      id: 'bookkeeping',
      title: 'Dedicated Bookkeeping',
      description: 'We organize and categorize your business transactions across deposit accounts and payment processors so your books stay audit-ready.'
    },
    {
      id: 'business-taxes',
      title: 'Business Taxes',
      description: 'We coordinate your annual tax paperwork with independent tax professionals to help maintain good standing and avoid late-filing penalties.'
    }
  ],
  // [OWNER TO CONFIRM FINAL LIST]: Text-only provider names (no unauthorized third-party logos)
  bankingProviders: [
    'Tide',
    'Taptap',
    'Slash',
    'Airwallex',
    'Wise',
    'Payoneer',
    'Zyla',
    'WorldFirst',
    'Sunrate',
    'PingPong'
  ],
  bankingNotice: 'We provide independent application assistance only. Each bank or provider decides whether to approve an account, and no approval is guaranteed. We are not affiliated with these providers.',
  // [REAL DATA NEEDED]: Add verified client reviews only with written permission.
  verifiedReviews: [],
  // [REAL DATA NEEDED]: Add real operational metrics only when provable.
  verifiedStats: null
};
