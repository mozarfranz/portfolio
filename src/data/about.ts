// About, approach and FAQ copy.

export const about = {
  /** Cut-out portrait with a transparent background (WebP with alpha). */
  photo: '/about/me.webp',
  intro: [
    "I build websites for small businesses and then look after them, so you don't have to think about hosting, updates or fixes. New sites are built on modern tools that load fast and have less to break, and online stores run on Shopify.",
    'You deal with me directly from the first email to launch and after. No account managers, no hand-offs to someone you have never spoken to.',
    "I build sites as part of an agency team and take on my own freelance clients, so I'm used to working from a design, a deadline and a round of feedback, and to looking after sites long after launch.",
  ],
  facts: [
    { label: 'Based in', value: 'Philippines', icon: 'map-pin' },
    { label: 'Works with', value: 'Businesses worldwide, remotely', icon: 'globe' },
    { label: 'Experience', value: '3 years building sites', icon: 'briefcase-business' },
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
    a: 'Yes. I work remotely with clients anywhere. We keep in touch by email and calls at times that suit both time zones.',
  },
  {
    q: 'What do I need to do?',
    a: 'Send me your logo, photos and the details of your business. I handle the rest: design, build, hosting and launch, and you approve everything before it goes live.',
  },
  {
    q: 'How does pricing work?',
    a: 'Every website is a fixed price, quoted after a short chat about what you need, so there are no surprises. The care plan is a simple monthly fee. Send the form with a rough idea and I will reply with a quote.',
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
    a: "If you want to, yes: you'll be able to edit pages and posts, and I'll show you how. If you'd rather not, send me the change and I'll make it for you.",
  },
];
