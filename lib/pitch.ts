export interface NavItem {
  href: string;
  label: string;
}

export interface SnapshotItem {
  label: string;
  value: string;
}

export interface ProblemItem {
  num: string;
  title: string;
  description: string;
}

export interface SolutionItem {
  title: string;
  codeBadge?: string;
  description: string;
}

export interface ComputePack {
  name: string;
  price: string;
  units: string;
  bestFor: string;
}

export interface UnitEconomicsItem {
  term: string;
  type: 'upfront' | 'split' | 'guardrails';
}

export interface ComplianceItem {
  title: string;
  description: string;
}

export interface AskItem {
  num: string;
  lead: string;
  rest: string;
}

export const pitchData = {
  meta: {
    title: 'Siphon — Pre-seed pitch',
    description:
      'One Naira workspace for every frontier AI model. Pay in Naira with Paystack, switch between Claude, GPT, and DeepSeek in one place, and code from your terminal with @usesiphon/cli.',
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
  ] satisfies NavItem[],
  snapshot: [
    { label: 'Stage', value: 'Pre-seed' },
    { label: 'Location', value: 'Lagos, Nigeria' },
    { label: 'Platforms', value: 'Web · PWA · CLI' },
    { label: 'Payments', value: 'Paystack · Naira' },
    { label: 'Pricing', value: '₦1,500–₦25,000+' },
    { label: 'Website', value: 'In development' }
  ] satisfies SnapshotItem[],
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
      description:
        "Paying $20–$40/month per AI tool doesn't make sense when you only need them for a few days or a single project."
    },
    {
      num: '03',
      title: 'Too many separate apps.',
      description: 'Jumping between chat tabs, PDF readers, code editors, and terminal tools slows you down.'
    }
  ] satisfies ProblemItem[],
  solutions: [
    {
      title: 'Multi-Model Chat',
      description: 'Switch between fast, coding, and flagship AI models inside the same conversation.'
    },
    {
      title: 'Files & Canvas',
      description:
        'Upload PDFs, Word docs, spreadsheets, and images (auto-deleted after 24 hours) and edit code or documents side-by-side.'
    },
    {
      title: 'Terminal Coding',
      codeBadge: '@usesiphon/cli',
      description: 'Run AI coding tasks straight from your terminal using the exact same balance.'
    },
    {
      title: 'Private Chat Mode',
      description: 'Keep sensitive chats strictly in your browser—nothing saved to our database.'
    }
  ] satisfies SolutionItem[],
  computePacks: [
    { name: 'Starter', price: '₦1,500', units: '1,500 CU', bestFor: 'Quick answers & students' },
    { name: 'Builder', price: '₦3,000', units: '3,000 CU', bestFor: 'Daily writing & side projects' },
    { name: 'Pro', price: '₦5,000', units: '5,000 CU', bestFor: 'Active developers' },
    { name: 'Growth', price: '₦10,000', units: '10,000 CU', bestFor: 'Heavy docs & multi-model coding' },
    { name: 'Scale', price: '₦25,000+', units: '25,000+ CU', bestFor: 'Power users, teams & CLI workflows' }
  ] satisfies ComputePack[],
  unitEconomics: [
    { term: 'Paid upfront', type: 'upfront' },
    { term: 'Healthy unit economics', type: 'split' },
    { term: 'Built-in guardrails', type: 'guardrails' }
  ] satisfies UnitEconomicsItem[],
  complianceItems: [
    {
      title: 'Closed-loop credits',
      description:
        "Compute Packs are only for using AI inside Siphon—they can't be withdrawn, transferred, or traded."
    },
    {
      title: 'Naira only for users',
      description:
        'Customers never hold USD wallets or touch FX. We handle upstream API payments strictly on the backend through authorised channels.'
    },
    {
      title: 'Privacy first',
      description: 'NDPA 2023–aligned policies, 24-hour automatic file deletion, and zero-storage Private Chat Mode.'
    }
  ] satisfies ComplianceItem[],
  askItems: [
    {
      num: '01',
      lead: 'Grow our USD API float',
      rest: 'so users can buy and use packs instantly at scale.'
    },
    {
      num: '02',
      lead: 'Complete legal & compliance sign-off',
      rest: '(CBN/FCCPC/NDPA review and live Paystack onboarding).'
    },
    {
      num: '03',
      lead: 'Launch across dev communities & campuses',
      rest: 'in Lagos, Abuja, and beyond.'
    }
  ] satisfies AskItem[],
  contact: {
    email: 'inioluwa@ivostudio.com.ng',
    mailto: 'mailto:inioluwa@ivostudio.com.ng?subject=Siphon%20pitch%20deck%20request',
    websiteDomain: 'usesiphon.dev',
    websiteStatus: '(coming soon — currently in development)',
    location: 'Lagos, Nigeria'
  }
};
