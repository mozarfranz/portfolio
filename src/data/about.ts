// About, approach and FAQ copy.

export const about = {
  /** Cut-out portrait with a transparent background (WebP with alpha). */
  photo: '/about/me.webp',
  intro: [
    'I help small businesses get a website that brings in customers, then I look after it, so you can get back to running your business.',
    "Building websites has always been my passion, and every project gets my full attention. You deal with me directly, by email or WhatsApp, from the first message to launch and long after: no account managers, no hand-offs, no surprises.",
  ],
  facts: [
    { label: 'Based in', value: 'Philippines', icon: 'map-pin' },
    { label: 'Works with', value: 'Businesses worldwide, remotely', icon: 'globe' },
    { label: 'Experience', value: '5 years building sites', icon: 'briefcase-business' },
  ],
  /** brand = Simple Icons slug; tools without a brand mark show a code icon. */
  toolkit: [
    { name: 'Astro', brand: 'astro' },
    { name: 'Cloudflare', brand: 'cloudflare' },
    { name: 'Shopify', brand: 'shopify' },
    { name: 'WordPress', brand: 'wordpress' },
    { name: 'WooCommerce', brand: 'woocommerce' },
    { name: 'Elementor', brand: 'elementor' },
    { name: 'Next.js', brand: 'nextdotjs' },
    { name: 'JavaScript', brand: 'javascript' },
    { name: 'HTML & CSS', brand: 'html5' },
    { name: 'Liquid' },
  ],
};

/** Headline numbers, shown in About, the Work heading and the care panel. */
export const stats = {
  built: '50+',
  managed: '160+',
  years: 5,
};

/**
 * Problem section: the alerts a WordPress / page-builder site owner gets, oldest first.
 * The feed starts on the first five and keeps adding the next one on top. Illustrative.
 * kind sets the colour; icon overrides the default icon for that kind.
 */
export const alerts: { kind: 'wp' | 'warn' | 'error' | 'mail'; icon?: string; title: string; detail: string; time: string }[] = [
  { kind: 'wp', title: '14 updates available', detail: 'Plugins, themes and WordPress core', time: 'Mon 9:02' },
  { kind: 'warn', title: 'Page builder licence expires in 3 days', detail: 'Renew to keep receiving updates', time: 'Mon 11:40' },
  { kind: 'error', title: 'Your site is experiencing a technical issue', detail: 'A plugin caused a fatal error', time: 'Tue 8:15' },
  { kind: 'warn', icon: 'gauge', title: 'Mobile speed score: 31/100', detail: 'Visitors wait 6.8 seconds for your homepage', time: 'Tue 13:20' },
  { kind: 'error', icon: 'shield-alert', title: 'Suspicious login attempts blocked', detail: '312 attempts in the last 24 hours', time: 'Wed 16:51' },
  { kind: 'mail', title: 'Customer: "your contact form isn\'t working"', detail: 'An enquiry you never received', time: 'Wed 18:07' },
  { kind: 'warn', icon: 'panels-top-left', title: 'Layout broken after update', detail: 'The header now covers the menu on mobile', time: 'Thu 10:12' },
  { kind: 'wp', title: 'Your PHP version is out of date', detail: 'Your host stops supporting it next month', time: 'Thu 14:30' },
  { kind: 'warn', icon: 'credit-card', title: 'Hosting renewal: $289', detail: 'Includes a "premium backups" add-on', time: 'Fri 9:00' },
  { kind: 'error', icon: 'server-crash', title: 'Your website is down', detail: 'Error establishing a database connection', time: 'Fri 22:41' },
  { kind: 'mail', title: 'Developer: "that change will take 3–4 days"', detail: 'Quote attached for one new page section', time: 'Sat 10:05' },
  { kind: 'warn', icon: 'lock-open', title: 'SSL certificate expires in 7 days', detail: 'Browsers will mark your site "Not secure"', time: 'Sun 19:30' },
  { kind: 'error', icon: 'bug', title: 'Malware detected', detail: '2 infected files found in /wp-content', time: 'Mon 7:48' },
  { kind: 'wp', icon: 'plug-zap', title: 'Plugin conflict after update', detail: 'Your checkout page shows a blank screen', time: 'Mon 12:03' },
];

/** Solution section: an example month on the care plan. Illustrative. */
export const careStatus = [
  { label: 'Site', value: 'Online' },
  { label: 'Last backup', value: 'Today' },
  { label: 'Security check', value: 'Clean' },
];

export const careMonth = [
  { when: 'Week 1', title: 'Updates installed and tested', detail: 'Everything checked on desktop and mobile before it goes live.', icon: 'refresh-cw' },
  { when: 'Week 2', title: 'You asked for new opening hours', detail: 'One message. Updated and live, nothing for you to log in to.', icon: 'message-square-text', you: true },
  { when: 'Week 3', title: 'Security check and backup', detail: 'Site scanned, backup saved, contact form tested end to end.', icon: 'shield-check' },
  { when: 'Week 4', title: 'Monthly summary in your inbox', detail: 'A short note on what was done, and anything worth improving next.', icon: 'mail' },
];
/** Compact strip of the four headline promises, shown before the work. */
export const usps = [
  { title: 'Fixed price', icon: 'file-check-2', detail: 'Agreed before any work starts' },
  { title: 'Live in 2–3 weeks', icon: 'rocket', detail: 'From go-ahead to launch' },
  { title: 'One person, start to finish', icon: 'message-square-text', detail: 'You talk to the developer' },
  { title: 'Looked after every month', icon: 'shield-check', detail: 'Hosting, updates and fixes' },
];

export const approach = [
  {
    title: 'You talk to the developer',
    icon: 'message-square-text',
    detail: 'Every message goes to the person writing the code, so nothing gets lost in translation.',
  },
  {
    title: 'Built to be edited',
    icon: 'square-pen',
    detail: 'Pages, products and content are set up so you can change them yourself without breaking the layout.',
  },
  {
    title: 'Fast and secure by default',
    icon: 'gauge',
    detail: 'Built lean from the start, so pages load quickly and there is less to go wrong.',
  },
  {
    title: 'Fixed price',
    icon: 'file-check-2',
    detail: 'You know the full price before any work starts, and anything extra is agreed first.',
  },
  {
    title: 'You own everything',
    icon: 'key-round',
    detail: 'Your site, your accounts, your code. Logins and files are handed over at the end.',
  },
  {
    title: 'Help after launch',
    icon: 'life-buoy',
    detail: 'Updates, fixes and small changes when you need them, from someone who knows the build.',
  },
];

export const faqs = [
  {
    q: 'Do you work with businesses outside your country?',
    a: 'Yes. I work remotely with clients anywhere. We keep in touch by email, WhatsApp and calls at times that suit both time zones.',
  },
  {
    q: 'What do I need to do?',
    a: 'Send me your logo, photos and the details of your business. I handle the rest: design, build, hosting and launch, and you approve everything before it goes live.',
  },
  {
    q: 'How does pricing work?',
    a: 'Every website is a fixed price, quoted after a short chat about what you need, so there are no surprises. The care plan is a simple monthly fee. Send the form or a WhatsApp message with a rough idea and I will reply with a quote.',
  },
  {
    q: "What's included in the care plan?",
    a: 'Hosting, your SSL certificate, backups, updates and regular security checks, plus small changes when you need them. If something breaks, you tell me and I fix it.',
  },
  {
    q: 'Can you replace my old website?',
    a: 'Yes. I move sites off old WordPress themes, page builders and Wix, carry your pages and content across, and set up redirects so existing links keep working.',
  },
  {
    q: 'Will I be able to update the site myself?',
    a: "If you want to, yes: you'll be able to edit pages and posts, and I'll show you how. If you'd rather not, send me the change by email or WhatsApp and I'll make it for you.",
  },
];
