// All site content lives here, so it can be edited without touching page layouts.

export const site = {
  name: 'Lovie Project',
  owner: 'Larisa',
  tagline: 'Businesses, books and travels, started as a grandmother.',
  // Public Blogger address, e.g. https://yourblog.blogspot.com
  // Set BLOG_URL in the environment, or fill it in here.
  blogUrl: process.env.BLOG_URL || 'https://shoesinthebag.blogspot.com',
};

export const nameStory = {
  short:
    'Lovie is one of the names for grandmother. I started my businesses and began writing books when I was already a grandma, so this is the Lovie Project.',
};

export const companies = [
  {
    name: 'Chicago Active Seniors',
    url: 'https://www.chicagoactiveseniors.com/',
    domain: 'chicagoactiveseniors.com',
    kind: 'Directory',
    pitch:
      'A free directory of things to do for active adults 50+ across Chicagoland, from park district programs to day trips.',
    stat: '382 things to do and growing',
    accent: '#1b7a7b',
  },
  {
    name: 'SaleRoar',
    url: 'https://saleroar.com/',
    domain: 'saleroar.com',
    kind: 'Weekly newsletter',
    pitch:
      "Oak Park's best grocery deals in one short, free email every Wednesday. We read the weekly ads so neighbors don't have to.",
    stat: '200 subscribers',
    accent: '#c26a1b',
  },
  {
    name: 'Silver Young Models',
    url: 'https://www.silveryoungmodels.com/',
    domain: 'silveryoungmodels.com',
    kind: 'Modeling community',
    pitch:
      'Silver hair, young spirit. Models 50+ share their style, get discovered by fashion brands, and get paid to model from home.',
    stat: 'Now welcoming founding members',
    accent: '#6b4c9a',
  },
  {
    name: 'Chicago Care for Seniors',
    url: 'https://www.chicagocareforseniors.com/',
    domain: 'chicagocareforseniors.com',
    kind: 'Directory',
    pitch:
      'A free, honestly vetted directory of assisted living, memory care and supportive living communities across Chicago and the collar counties.',
    stat: 'Always free for families',
    accent: '#8B1A4A',
  },
];

export const books = [
  {
    title: 'Mr. Roach',
    subtitle: 'An Enchanting Journey of Imagination and Values',
    note: 'Adapted from the classic by Korney Chukovsky',
    blurb:
      'A picture book with 35 animals and birds, an alphabet challenge and coloring pages, about courage, kindness and standing up to bullies.',
    url: 'https://www.amazon.com/dp/B0CJXMBX5P',
    color: '#8B1A4A',
  },
  {
    title: 'Telephone and Other Tales',
    subtitle: 'Translated from Korney Chukovsky',
    note: 'Classic Russian verse for children, in English',
    blurb: 'Beloved Chukovsky tales, translated for a new generation of readers.',
    url: 'https://www.amazon.com/dp/B0F91X9VLT',
    color: '#1b7a7b',
  },
  {
    title: 'Cooking Without Recipes',
    subtitle: 'The Principles, Science, and Family Wisdom Behind Every Dish',
    note: 'A cookbook without measuring cups',
    blurb: 'Learn the why behind every dish, so you can cook from what you have and what you remember.',
    url: 'https://link.amazon/B0gaxmJ5r',
    color: '#c26a1b',
  },
];
