export const CONTACT = {
  email: 'hello@miraisolutions.org',
  whatsapp: 'https://wa.me/48536725470',
  calendly: 'https://calendly.com/miraisolutions',
} as const;

export const DEMOS = [
  {
    id: 'lumiere',
    name: 'Lumière Hair Salon',
    location: 'Warsaw, Poland',
    category: 'Hair Salon',
    url: 'https://lumiere-demo.pages.dev',
    image: '/demos/lumiere.png',
    tags: ['Booking', 'Portfolio', 'Mobile-first'],
  },
  {
    id: 'voltev',
    name: 'VoltEV Auto Repair',
    location: 'Berlin, Germany',
    category: 'Auto Shop',
    url: 'https://voltev-demo.pages.dev',
    image: '/demos/voltev.png',
    tags: ['Local SEO', 'Services', 'Trust-building'],
  },
  {
    id: 'saas',
    name: 'SaaS Dashboard',
    location: 'Vienna, Austria',
    category: 'SaaS / Tech',
    url: 'https://saas-demo.pages.dev',
    image: '/demos/saas.png',
    tags: ['Landing Page', 'Conversion', 'Animations'],
  },
  {
    id: 'tattoo',
    name: 'Tattoo Studio',
    location: 'Coming Soon',
    category: 'Beauty & Art',
    url: null,
    image: '/demos/tattoo.png',
    tags: ['Portfolio', 'Booking', 'Gallery'],
  },
  {
    id: 'fitness',
    name: 'Fitness Center',
    location: 'Coming Soon',
    category: 'Health & Fitness',
    url: null,
    image: '/demos/fitness.png',
    tags: ['Classes', 'Membership', 'Schedule'],
  },
  {
    id: 'cleaning',
    name: 'Cleaning Service',
    location: 'Coming Soon',
    category: 'Home Services',
    url: null,
    image: '/demos/cleaning.png',
    tags: ['Booking', 'Local SEO', 'Quotes'],
  },
] as const;

export const PRICING = {
  start: {
    eur: { setup: 499, monthly: 49 },
    pln: { setup: 2199, monthly: 219 },
    gbp: { setup: 429, monthly: 42 },
    cny: { setup: 3899, monthly: 379 },
    jpy: { setup: 79900, monthly: 7800 },
  },
  standard: {
    eur: { setup: 899, monthly: 89 },
    pln: { setup: 3999, monthly: 399 },
    gbp: { setup: 769, monthly: 76 },
    cny: { setup: 6999, monthly: 699 },
    jpy: { setup: 144900, monthly: 14400 },
  },
  pro: {
    eur: { setup: 1799, monthly: 149 },
    pln: { setup: 7999, monthly: 669 },
    gbp: { setup: 1549, monthly: 129 },
    cny: { setup: 13999, monthly: 1199 },
    jpy: { setup: 289900, monthly: 24900 },
  },
} as const;

export const CURRENCY_SYMBOLS: Record<string, string> = {
  eur: '€',
  pln: 'zł',
  gbp: '£',
  cny: '¥',
  jpy: '¥',
};

export const NAV_LINKS = [
  { href: '/work', label: 'work' },
  { href: '/pricing', label: 'pricing' },
  { href: '/process', label: 'process' },
  { href: '/about', label: 'about' },
  { href: '/contact', label: 'contact' },
] as const;

export const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'pl', label: 'PL', name: 'Polski' },
  { code: 'de', label: 'DE', name: 'Deutsch' },
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'zh', label: 'ZH', name: '中文' },
  { code: 'ja', label: 'JA', name: '日本語' },
] as const;
