/**
 * Site-wide settings and homepage copy.
 * Edit text here; no component needs to change.
 */

export const site = {
  name: 'Souvik Roy',
  title: 'Souvik Roy · AI Engineer and Educator',
  description:
    'AI engineer and educator. I build AI agents and data systems inside banks, and teach engineers and business teams to use AI in their own work.',
  url: 'https://sroy.in',
  email: 'aiwithroy@gmail.com',
  /** Path inside /public. Replace the PDF to update the résumé. */
  resume: '/souvik-roy-resume.pdf',
  /** Social preview image, inside /public. */
  socialImage: '/souvik-roy.jpg',

  links: {
    github: 'https://github.com/souvikr',
    linkedin: 'https://www.linkedin.com/in/souvikroy5',
    youtube: 'https://www.youtube.com/@aiwroy',
    instagram: 'https://instagram.com/souvikroy5',
    calendar: 'https://cal.com/souvik',
  },

  /** Top navigation. "Writing" is added automatically once a post exists. */
  nav: [
    { label: 'Work', href: '/projects/' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Teaching', href: '/teaching/' },
    { label: 'Contact', href: '/#contact' },
  ],
} as const;

export const hero = {
  eyebrow: 'AI Engineer · Educator',
  /** `em` is set in italic accent type. */
  headline: [
    { text: 'I build AI in production, and ' },
    { text: 'teach', em: true },
    { text: ' people about it.' },
  ],
  lede:
    'Six years building agents and data systems alongside the teams that depend on them, first embedded in Morgan Stanley’s transaction reporting team, now at Standard Chartered. Outside the bank I run AI workshops for engineers and business professionals.',
  now: [
    'Lead Developer, Risk Technology at Standard Chartered',
    'Turing Frontier Fellow, AI in Finance and Software Engineering',
    'Freelance AI consultant and trainer',
  ],
};

/** The four headline numbers under the hero. */
export const stats = [
  { value: '25', label: 'engineers use my agentic toolkit every day' },
  { value: '2 → 5', label: 'tickets shipped per developer, per sprint' },
  { value: '6,000', label: 'professionals taught in live AI workshops' },
  { value: '500+', label: 'regulatory reporting breaks resolved a month' },
];

/** The two halves of the practice. */
export const modes = [
  {
    key: 'build',
    title: 'Build',
    summary:
      'Agents, MCP servers and data pipelines that hold up in a regulated environment, shipped with the people who will run them.',
    points: [
      'Agentic SDLC: requirement to design, code, tests and tracking',
      'Claude Skills, custom agents and Python MCP servers',
      'LLM evals, structured outputs and confidence routing',
      'Reference-data and regulatory pipelines in Python, SQL and Airflow',
    ],
    cta: { label: 'See the work', href: '/projects/' },
  },
  {
    key: 'teach',
    title: 'Teach',
    summary:
      'Workshops and team sessions built around hands-on practice, for engineers and for people who have never written code.',
    points: [
      'Two-day AI workshops for business professionals',
      'Agentic coding sessions for dev, QA and BA teams',
      'AI set-up, hiring and training for small teams',
      'Open, hands-on courses anyone can run on a laptop',
    ],
    cta: { label: 'See the teaching', href: '/teaching/' },
  },
];

export const audience = {
  heading: 'Writing about AI for a wider room',
  body:
    'I write about AI agents, engineering practice and how the work is changing on LinkedIn, where about 11,000 people follow along. The most-read post passed one million impressions.',
  stats: [
    { value: '~11k', label: 'followers on LinkedIn' },
    { value: '1M+', label: 'impressions on the most-read post' },
  ],
};

/** Life outside work. */
export const beyond = [
  {
    title: 'Trekking',
    body:
      'Seven long treks to peaks and passes between 12,900 and 14,200 ft, including Sandakphu, Hampta Pass and Kuari Pass.',
  },
  {
    title: 'Music',
    body:
      'Self-taught on ukulele, bronze at the Inter-IIT Cultural Meet. Taught ukulele and guitar online to 29 students across India, Hong Kong, the USA and Europe.',
  },
  {
    title: 'Table tennis',
    body: 'Played at the KVS National Sports Meet.',
  },
];
