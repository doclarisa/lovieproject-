// Words shown on the blog pages. Edit freely: layouts read everything from here.

export const blogCopy = {
  travel: {
    eyebrow: 'Travel',
    title: 'Notes from the road',
    lead: 'Places I have seen, people I have met, and what I learned along the way.',
    metaTitle: 'Travel',
    metaDescription: 'Travel stories by Lovie: places, people and what I learned along the way.',
    contentsTitle: 'Contents by country',
    switchLabel: 'Читать по-русски',
    empty: 'New travel stories are coming soon.',
  },
  'travel-ru': {
    eyebrow: 'Путешествия',
    title: 'Записки в дороге',
    lead: 'Места, которые я увидела, люди, которых встретила, и то, чему научилась в пути.',
    metaTitle: 'Путешествия',
    metaDescription: 'Рассказы о путешествиях от Lovie: места, люди и уроки дороги.',
    contentsTitle: 'Содержание по странам',
    switchLabel: 'Read in English',
    empty: 'Скоро здесь появятся новые рассказы.',
  },
  stories: {
    eyebrow: 'Life Stories',
    title: 'It is never too late to begin',
    lead: 'Stories from a life that started a second time: businesses, books, family and the lessons in between.',
    metaTitle: 'Life Stories',
    metaDescription: 'Life stories from Lovie, a grandmother who started her businesses and began writing later in life.',
    contentsTitle: 'Contents by theme',
    switchLabel: null,
    empty: 'New stories are coming soon.',
  },
};

export const ui = {
  en: {
    latest: 'Latest posts',
    allTopics: 'Topics',
    readMore: 'Read the story →',
    minRead: (m) => `${m} min read`,
    backTo: (name) => `← All ${name.toLowerCase()} posts`,
    taggedTitle: (label) => `Posts about ${label}`,
    tagged: 'Tagged',
    sample: 'Sample post for review. It is hidden on the live site.',
    morePosts: 'More stories',
  },
  ru: {
    latest: 'Новые записи',
    allTopics: 'Темы',
    readMore: 'Читать →',
    minRead: (m) => `${m} мин. чтения`,
    backTo: () => '← Все записи о путешествиях',
    taggedTitle: (label) => `Записи: ${label}`,
    tagged: 'Метки',
    sample: 'Пример записи для просмотра. На сайте он скрыт.',
    morePosts: 'Ещё записи',
  },
};

// Life Stories: the box at the end of every story.
export const author = {
  name: 'Larisa, “Lovie”',
  bio: 'I started my businesses and began writing books when I was already a grandmother. Here I share what that second beginning has taught me.',
  link: { href: '/about', label: 'More about me' },
};

// Default call to action under each story. A story can set its own `cta` in its front matter.
export const defaultCta = {
  text: 'If this story spoke to you, my books carry the same spirit: it is never too late to begin.',
  label: 'Explore the books',
  url: '/books',
};

export const newsletter = {
  // The signup box under every Life Story points to the SaleRoar newsletter.
  // Set NEXT_PUBLIC_NEWSLETTER_URL in Vercel to send it somewhere else.
  url: process.env.NEXT_PUBLIC_NEWSLETTER_URL || 'https://saleroar.com/',
  title: 'Join 267 neighbors on SaleRoar',
  text: "My free Wednesday email with Oak Park's best grocery deals from Jewel, Pete's and Aldi. One short email, no spam, unsubscribe any time.",
  button: 'Subscribe free',
};
