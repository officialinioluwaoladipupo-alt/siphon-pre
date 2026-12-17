export const pitchData = {
  meta: {
    title: 'Siphon — Pre-seed pitch',
    description: 'One Naira workspace for every frontier AI model. Pay in Naira with Paystack, switch between Claude, GPT, and DeepSeek in one place, and code from your terminal with @usesiphon/cli.',
    url: 'https://usesiphon.dev/',
    ogImage: 'https://usesiphon.dev/04_Social/og-image-1200x630.png',
    ogImageAlt: 'Siphon — One Naira workspace for every frontier AI model'
  },
  nav: [
    { href: '#problem', label: 'Problem' },
    { href: '#solution', label: 'Solution' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#model', label: 'Business' },
    { href: '#compliance', label: 'Compliance' },
    { href: '#ask', label: 'The Ask' }
  ],
  snapshot: [
    { label: 'Stage', value: 'Pre-seed' },
    { label: 'Location', value: 'Lagos, Nigeria' },
    { label: 'Platforms', value: 'Web · PWA · CLI' },
    { label: 'Payments', value: 'Paystack · Naira' },
    { label: 'Pricing', value: '₦1,500–₦25,000+' },
    { label: 'Website', value: 'In development' }
  ],
  badges: ['Naira-native', 'Pay-as-you-go', 'Open-source CLI'],
  problems: [
    {
      num: '01',
      title: 'Naira cards keep failing.',
      description: 'Paying for foreign USD subscriptions is frustrating and expensive.'
    },
    {
      num: '02',
      title: 'Monthly plans waste money.',
      description: "Paying $20–$40/month per AI tool doesn't make sense when you only need them for a few days or a single project."
    },
    {
      num: '03',
      title: 'Too many separate apps.',
      description: 'Jumping between chat tabs, PDF readers, code editors, and terminal tools slows you down.'
    }
  ],
  solutions: [
    {
      title: 'Multi-Model Chat',
      description: 'Switch between fast, coding, and flagship AI models inside the same conversation.'
    },
    {
      title: 'Files &amp; Canvas',
      description: 'Upload PDFs, Word docs, spreadsheets, and images (auto-deleted after 24 hours) and edit code or documents side-by-side.'
    },
    {
      title: 'Terminal Coding (<code>@usesiphon/cli</code>)',
      description: 'Run AI coding tasks straight from your terminal using the exact same balance.'
    },
    {
      title: 'Private Chat Mode',
      description: 'Keep sensitive chats strictly in your browser—nothing saved to our database.'
    }
  ],
  computePacks: [
    { name: 'Starter', price: '₦1,500', units: '1,500 CU', bestFor: 'Quick answers & students' },
    { name: 'Builder', price: '₦3,000', units: '3,000 CU', bestFor: 'Daily writing & side projects' },
    { name: 'Pro', price: '₦5,000', units: '5,000 CU', bestFor: 'Active developers' },
    { name: 'Growth', price: '₦10,000', units: '10,000 CU', bestFor: 'Heavy docs & multi-model coding' },
    { name: 'Scale', price: '₦25,000+', units: '25,000+ CU', bestFor: 'Power users, teams & CLI workflows' }
  ],
  unitEconomics: [
    {
      term: 'Paid upfront',
      detail: 'Every Compute Pack is settled in Naira via Paystack (<code>T+1</code>) before any AI tokens are used.'
    },
    {
      term: 'Healthy unit economics',
      detail: 'Out of every payout, <strong>60%</strong> refills our API float, <strong>8%</strong> covers servers and ops, <strong>5%</strong> sits in reserve for disputes/FX swings, and <strong>27%</strong> is net profit.'
    },
    {
      term: 'Built-in guardrails',
      detail: 'Balances stop cleanly at zero—no overdrafts, no unpaid bills, and <strong>100% reserve coverage</strong> at all times.'
    }
  ],
  complianceItems: [
    {
      title: 'Closed-loop credits',
      description: "Compute Packs are only for using AI inside Siphon—they can't be withdrawn, transferred, or traded."
    },
    {
      title: 'Naira only for users',
      description: 'Customers never hold USD wallets or touch FX. We handle upstream API payments strictly on the backend through authorised channels.'
    },
    {
      title: 'Privacy first',
      description: 'NDPA 2023–aligned policies, 24-hour automatic file deletion, and zero-storage Private Chat Mode.'
    }
  ],
  askItems: [
    {
      num: '01',
      description: '<strong>Grow our USD API float</strong> so users can buy and use packs instantly at scale.'
    },
    {
      num: '02',
      description: '<strong>Complete legal &amp; compliance sign-off</strong> (CBN/FCCPC/NDPA review and live Paystack onboarding).'
    },
    {
      num: '03',
      description: '<strong>Launch across dev communities &amp; campuses</strong> in Lagos, Abuja, and beyond.'
    }
  ],
  contact: {
    email: 'inioluwa@ivostudio.com.ng',
    mailto: 'mailto:inioluwa@ivostudio.com.ng?subject=Siphon%20pitch%20deck%20request',
    website: '<code>usesiphon.dev</code> (coming soon — currently in development)',
    location: 'Lagos, Nigeria'
  }
};
