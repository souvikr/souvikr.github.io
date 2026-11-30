/**
 * Everything on the Teaching page and the teaching block on the homepage.
 */

export const teaching = {
  headline: [
    { text: 'Teaching people to do ' },
    { text: 'real work', em: true },
    { text: ' with AI.' },
  ],
  lede:
    'I have been teaching since 2018: Python labs at IIT Gandhinagar, then music, and now AI, to engineering teams inside a bank and to rooms of two thousand business professionals at a time.',

  stats: [
    { value: '6,000', label: 'professionals in live AI workshops, across 3 cohorts' },
    { value: '4', label: 'sessions a month for engineers, QA and analysts at work' },
    { value: '8', label: 'hands-on labs in my open fine-tuning course' },
    { value: '2018', label: 'the year I started teaching' },
  ],
};

export interface Format {
  title: string;
  format: string;
  audience: string;
  body: string;
  topics?: string[];
  proof: string;
  link?: { label: string; href: string };
}

/** Workshops and sessions on offer. Order here is the order on the page. */
export const formats: Format[] = [
  {
    title: 'AI tools for business professionals',
    format: 'Two-day live workshop',
    audience: 'Managers, founders and non-technical teams',
    body:
      'A practical, two-day introduction to the AI tools worth using at work today, for people who do not write code.',
    proof:
      'Run for The Economic Times with Cutting Edge School: 3 monthly cohorts of 2,000 professionals each, streamed live from the Times of India office in Noida.',
  },
  {
    title: 'Agentic coding for engineering teams',
    format: 'Recurring team sessions',
    audience: 'Developers, QA engineers and business analysts',
    body:
      'How to move a team from autocomplete to agents that carry a ticket from requirement to reviewed pull request, inside the repo and tools the team already uses.',
    topics: [
      'Claude Code and Claude Skills',
      'MCP servers',
      'Sub-agents and context engineering',
      'GitHub Copilot agent mode',
    ],
    proof:
      'Run 4 times a month at Standard Chartered, where all 25 engineers on the team now use the toolkit daily.',
  },
  {
    title: 'AI for a services business',
    format: 'Set-up and team training',
    audience: 'Small teams adopting AI for the first time',
    body:
      'Finding the use cases that pay back, setting up the tooling, training the people who will use it and helping hire the ones who will build it.',
    topics: ['AI use cases for legal services', 'Staff training', 'Hiring AI engineers'],
    proof:
      'For steora.ai, a legal services firm with clients in Canada and Europe: trained staff on AI use cases and helped hire its first 2 AI interns and 1 full-time engineer.',
  },
  {
    title: 'Fine-tuning on a laptop',
    format: 'Open, self-paced course',
    audience: 'Engineers who want to understand fine-tuning by doing it',
    body:
      'LoRA fine-tuning, fully offline, on an 8 GB MacBook Air. A tiny model keeps every experiment to minutes, so the four hours go on understanding rather than waiting.',
    topics: ['MLX', 'LoRA and QLoRA', 'Quantisation', 'LoRA from scratch', 'Building a dataset'],
    proof:
      'Eight labs, about four hours. The model goes from 0% to about 70% exact match after three minutes of training.',
    link: { label: 'mlx-flight-lab on GitHub', href: 'https://github.com/souvikr/mlx-flight-lab' },
  },
];

/** What the sessions have in common, each tied to something verifiable. */
export const principles = [
  {
    title: 'In the tools people already use',
    body:
      'Team sessions happen in the team’s own repo, tickets and review flow, so nothing has to be translated back to real work afterwards.',
  },
  {
    title: 'Small enough to run, tested enough to trust',
    body:
      'Every command in my open course was run exactly as written, on an 8 GB MacBook Air, with networking blocked.',
  },
  {
    title: 'Mixed rooms on purpose',
    body:
      'Developers, QA and analysts learn in the same sessions, because an agentic workflow runs across all three roles.',
  },
];

/** Teaching history, newest first. */
export const teachingTimeline = [
  {
    years: '2025 – now',
    title: 'AI workshops and team training',
    detail: 'The Economic Times with Cutting Edge School; steora.ai.',
  },
  {
    years: '2024 – now',
    title: 'Agentic coding sessions at Standard Chartered',
    detail: 'Four a month for developers, QA and business analysts.',
  },
  {
    years: '2020 – 2024',
    title: 'Python and version-control coaching',
    detail: 'For engineers on the transaction reporting team at Morgan Stanley.',
  },
  {
    years: '2020 – 2023',
    title: 'Ukulele and guitar, online',
    detail: '29 students in India, Hong Kong, the USA and Europe.',
  },
  {
    years: '2018 – 2020',
    title: 'Teaching Assistant, IIT Gandhinagar',
    detail: 'Python labs for BTech students.',
  },
];
