import { InterestItem, JournalNote, NavItem, PhilosophyPrinciple } from './types';

export const PERSONAL_IDENTITY = {
  wordmark: 'IFEANYICHUKWU TC',
  heroLabel: 'PERSONAL IDENTITY · 2026',
  tagline: 'A Life of Purpose. A Vision Beyond Limits.',
  heroIntro:
    "I'm an individual driven by curiosity, ambition, and a desire to explore new possibilities. I believe in continuous learning, independent thinking, and creating a meaningful future.",
  contactEmail: 'Support@ifylab.xyz',
  contactPhone: '+2347079052105',
  portraitPath: '/assets/aistudio/file_000000006bf08210ae20903613bf71d0_24f6c016.png',
  portraitAlt: 'Portrait of Ifeanyichukwu TC in a tailored black suit',
  visionPortraitPath: '/assets/aistudio/ify_601ae236.jpeg',
};

export const SOCIAL_LINKS = [
  {
    id: 'github' as const,
    label: 'GitHub',
    href: 'https://github.com/ifeanyichukwuTC',
  },
  {
    id: 'x' as const,
    label: 'X',
    href: 'https://x.com/ifeanyichukwuTC',
  },
  {
    id: 'facebook' as const,
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61597128003540',
  },
  {
    id: 'discord' as const,
    label: 'Discord',
    href: 'https://discord.gg/SD6e6kQX',
  },
  {
    id: 'whatsapp' as const,
    label: 'WhatsApp',
    href: 'https://wa.me/2347079052105',
  },
];

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'interests', label: 'Interests' },
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'contact', label: 'Contact' },
];

export const FOOTER_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_SECTION = {
  number: '01',
  label: 'GET TO KNOW ME',
  heading: 'Beyond the Name.',
  intro:
    'From Agbor, Delta State, Nigeria — shaped by curiosity, personal discipline, faith, and a commitment to meaningful growth.',
  paragraphs: [
    'My name is Ifeanyichukwu TC, and I am from Agbor, Delta State, Nigeria.',
    'I am an ambitious individual driven by curiosity, personal growth, and a passion for exploring new possibilities. I have a strong interest in technology, artificial intelligence, innovation, creativity, and entrepreneurship.',
    'I believe in continuous learning, independent thinking, and the importance of developing a meaningful purpose in life.',
    'My journey is one of growth, discovery, faith, and ambition. I value humility, persistence, and the courage to pursue ideas beyond conventional boundaries.',
    'Above all, I believe in putting God first, staying true to my values, and continuously becoming a better version of myself.',
  ],
};

export const JOURNEY_SECTION = {
  number: '02',
  label: 'THE JOURNEY',
  heading: 'Every Chapter Shapes Who We Become.',
  lead:
    'Growth does not happen in a single moment. It unfolds quietly through curiosity, perseverance, honest self-reflection, and the steady refinement of character.',
  chapters: [
    {
      title: 'Personal Development & Continuous Learning',
      body: 'Curiosity has always been my starting point. Reading widely, observing closely, and remaining willing to learn keeps the mind sharp and open to perspectives beyond comfort.',
    },
    {
      title: 'Ambition, Patience & Perseverance',
      body: 'True ambition does not rush. It pairs clear intention with patience—recognizing that meaningful standards, wisdom, and capability take time to mature.',
    },
    {
      title: 'Lessons Through Experience & Challenges',
      body: 'Challenges clarify what truly matters. Difficult seasons test conviction, sharpen judgment, and build a quiet resilience that cannot be learned from theory alone.',
    },
    {
      title: 'Discovering Purpose & Determination',
      body: 'Purpose gives direction to effort. Choosing substance over noise and staying committed to steady progress transforms ordinary days into a deliberate path forward.',
    },
  ],
};

export const INTERESTS_SECTION = {
  number: '03',
  label: 'WHAT INTERESTS ME',
  heading: 'An Open Mind. Endless Possibilities.',
  items: [
    {
      index: '01',
      title: 'ARTIFICIAL INTELLIGENCE',
      description: 'Exploring how intelligent systems are reshaping human potential.',
    },
    {
      index: '02',
      title: 'TECHNOLOGY & INNOVATION',
      description: 'Understanding emerging tools and ideas shaping tomorrow.',
    },
    {
      index: '03',
      title: 'ENTREPRENEURSHIP',
      description: 'The discipline of vision, problem-solving, and creating lasting value.',
    },
    {
      index: '04',
      title: 'CREATIVITY & DESIGN',
      description: 'An appreciation for elegance, beauty, visual thinking, and originality.',
    },
    {
      index: '05',
      title: 'PERSONAL DEVELOPMENT',
      description: 'Self-mastery, discipline, mindset, and intellectual growth.',
    },
    {
      index: '06',
      title: 'FUTURE POSSIBILITIES',
      description: 'Imagining where the world is heading and how individuals can contribute.',
    },
  ] as InterestItem[],
};

export const PHILOSOPHY_SECTION = {
  number: '04',
  label: 'WHAT GUIDES ME',
  heading: 'Principles I Live By.',
  principles: [
    {
      title: 'GOD FIRST.',
      description: 'Faith, gratitude, and clarity of spirit remain the true foundation of my life.',
    },
    {
      title: 'PURPOSE OVER POPULARITY.',
      description: 'Build a life of real meaning rather than chasing passing attention.',
    },
    {
      title: 'PROGRESS OVER PERFECTION.',
      description: 'Lasting growth is forged through consistency, experience, and daily refinement.',
    },
    {
      title: 'THINK INDEPENDENTLY.',
      description: 'Observe carefully, question thoughtfully, and form convictions rooted in understanding.',
    },
    {
      title: 'STAY HUMBLE.',
      description: 'Carry confidence with grace, remaining grounded regardless of how far you advance.',
    },
    {
      title: 'NEVER STOP LEARNING.',
      description: 'Every season offers new wisdom for those humble enough to remain students of life.',
    },
  ] as PhilosophyPrinciple[],
};

export const VISION_SECTION = {
  number: '05',
  label: 'LOOKING AHEAD',
  headingPrefix: 'Still',
  headingEmphasis: 'Becoming.',
  statement:
    'I believe the future belongs to those who remain curious, disciplined, and open to growth. My journey continues to unfold, and I intend to meet every chapter with purpose, courage, faith, and an open mind.',
};

export const NOTES_SECTION = {
  number: '06',
  label: 'THOUGHTS & REFLECTIONS',
  heading: 'Things Worth Thinking About.',
  emptyTitle: 'Quiet Reflections Ahead',
  emptyMessage:
    'Thoughtful essays, personal observations, and perspectives on technology, discipline, creativity, and life will appear here when published.',
  notes: [] as JournalNote[],
};

export const CONTACT_SECTION = {
  number: '07',
  label: 'GET IN TOUCH',
  heading: "Let's Connect.",
  supporting:
    "Whether you'd like to share an idea, start a thoughtful conversation, or simply say hello, I'd be glad to hear from you.",
};
