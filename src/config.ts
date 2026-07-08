// ─────────────────────────────────────────────────────────────
// Site-wide configuration. Everything you need to customise
// lives in this one file.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Scenic Railway Tours',
  url: 'https://scenicrailwaytours.com',
  title: 'Scenic Railway Tours | The World’s Most Beautiful Train Journeys',
  description:
    'Independent guides to the world’s most scenic train journeys — from the Rocky Mountaineer to the Glacier Express. Routes, seating advice, and honest booking tips.',
  email: 'hello@scenicrailwaytours.com',
  author: 'Scenic Railway Tours Editorial Team',
};

// ── Google Analytics 4 ───────────────────────────────────────
// Paste your GA4 Measurement ID between the quotes
// (it looks like "G-XXXXXXXXXX"). Analytics is completely
// disabled while this is empty, so it never slows down the
// site before you're ready.
export const GA4_ID = '';

// ── MailerLite embedded forms ────────────────────────────────
// 1. In MailerLite go to  Forms → Embedded forms → Create.
// 2. In the embed code you'll see two things:
//      ml('account', '123456')        ← that number is your accountId
//      <div class="ml-embedded" data-form="AbC123">  ← that's a form ID
// 3. Paste the account ID once below, then one form ID per slot.
//    Until they're filled in, the site shows styled placeholder
//    forms so the design is complete either way.
export const MAILERLITE = {
  accountId: '', // e.g. '123456'
  forms: {
    homepage: '', // form shown above the fold on the homepage
    article: '', // form shown mid-article
    footer: '', // form shown in the site footer
  },
};

// ── Categories (the three hubs) ──────────────────────────────
export const CATEGORIES = [
  {
    slug: 'north-america',
    name: 'North America',
    tagline: 'Rockies, coastlines and big-sky country',
    description:
      'Scenic rail journeys across Canada and the United States — the Rocky Mountaineer, Amtrak’s great long-distance routes, and more.',
  },
  {
    slug: 'europe',
    name: 'Europe',
    tagline: 'Alpine passes and storybook valleys',
    description:
      'Europe’s legendary panoramic trains — the Glacier Express, the Bernina Express, and the continent’s most beautiful rail routes.',
  },
  {
    slug: 'luxury-trains',
    name: 'Luxury Trains',
    tagline: 'Five-star hotels on rails',
    description:
      'The world’s most indulgent rail experiences — the Venice Simplon-Orient-Express, the Royal Scotsman, and journeys where the train is the destination.',
  },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}
