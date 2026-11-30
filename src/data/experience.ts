/**
 * Work history, newest first. The page shows entries in this order.
 * `end: null` means the role is current.
 */

export interface Role {
  org: string;
  /** One short phrase describing the organisation. */
  orgNote?: string;
  /** Client, when the work was done on behalf of another company. */
  client?: string;
  role: string;
  location: string;
  /** YYYY-MM */
  start: string;
  /** YYYY-MM, or null for a current role. */
  end: string | null;
  summary: string;
  highlights: string[];
  stack?: string[];
}

export const experience: Role[] = [
  {
    org: 'Standard Chartered',
    orgNote: 'International bank, headquartered in London',
    role: 'Lead Developer, Risk Technology',
    location: 'Bangalore, India',
    start: '2024-11',
    end: null,
    summary:
      'AI engineering for the platform that distributes market and reference data across the bank, alongside the pipelines and releases that keep it running.',
    highlights: [
      'Introduced AI into the team’s repo and took it to daily use by all 25 engineers, moving from manual work to RAG and then to an agentic Claude Skills toolkit.',
      'Built 4 custom agents, 10 Claude Skills and Python MCP servers that teach Claude the bank’s proprietary platform. Output rose from 2 to 5 tickets per developer per sprint and design turnaround fell 3×.',
      'Chained agents from a Confluence requirement to design, code, tests and Azure DevOps tracking. 100+ tickets became draft designs and change requests, 80%+ accepted after light edits.',
      'Cut pull-request review from 2 days to under an hour with a review agent on the Azure DevOps MCP server.',
      'Train developers, QA and business analysts in 4 sessions a month.',
      'Built pipelines for 8M+ bond-rating records feeding 3 downstream systems, and moved 200+ Control-M jobs into 120 Airflow DAGs at a 99% uptime SLA.',
      'Ship 20+ major production releases a year as L3 owner and mentor an L1/L2 support team of 8.',
    ],
    stack: ['Claude', 'Claude Skills', 'MCP', 'Python', 'Airflow', 'Asset Control', 'Azure DevOps'],
  },
  {
    org: 'Independent',
    orgNote: 'AI set-up, training and open-source builds',
    role: 'Freelance AI Consultant and Trainer',
    location: 'Remote',
    start: '2025-06',
    end: null,
    summary:
      'Helping startups and business professionals put AI to work, and publishing the experiments as open source.',
    highlights: [
      'Taught AI tools to 3 monthly cohorts of 2,000 business professionals each in a two-day workshop for The Economic Times with Cutting Edge School, streamed live from the Times of India office in Noida.',
      'Helped steora.ai hire its first 2 AI interns and 1 full-time engineer, and trained its staff on AI use cases for legal services delivered to clients in Canada and Europe.',
      'Built and open-sourced a bond reference-data agent on LangGraph and FastMCP, a benchmark harness for a structured decision model, and an offline LoRA fine-tuning course.',
    ],
    stack: ['LangGraph', 'FastMCP', 'OpenRouter', 'MLX', 'FastAPI'],
  },
  {
    org: 'eClerx',
    orgNote: 'Data services for global banks',
    client: 'Morgan Stanley',
    role: 'Process Manager',
    location: 'Mumbai, India',
    start: '2020-09',
    end: '2024-11',
    summary:
      'Four years as one of six consultants embedded in Morgan Stanley’s roughly 20-person Transaction Reporting team in London and Glasgow, working inside the client’s systems and hours.',
    highlights: [
      'Resolved 500+ reporting breaks a month across 7 regimes (MiFID II, EMIR, SFTR, CFTC, SEC, HKMA, BOI) by leading Python automation that joined trade and derivatives reports with GLEIF LEI data.',
      'Cut manual regulatory testing effort by 95%, saving 150+ engineering hours a month, by automating cyclical and diagnostic testing in Python and Alteryx.',
      'Built 100+ automated data-quality rules for real-time checks on an internal SQL-based rule engine.',
      'Built 6+ executive Power BI dashboards the Executive Director used to brief Managing Directors.',
      'Put 4 major testing scripts into production by turning Jupyter notebooks into version-controlled Python, and coached 2 engineers on Python and version control.',
    ],
    stack: ['Python', 'SQL', 'Alteryx', 'Power BI', 'GLEIF'],
  },
  {
    org: 'IIT Gandhinagar',
    orgNote: 'Sustainability Lab',
    role: 'Graduate Researcher and Teaching Assistant',
    location: 'Gandhinagar, India',
    start: '2018-08',
    end: '2020-08',
    summary:
      'Machine-learning research on estimating air quality from satellite and weather data, plus Python labs for BTech students.',
    highlights: [
      'Raised PM2.5 estimation from r = 0.008 to r = 0.75 by adding weather data to satellite data and using random forests. Published at ACM CODS-COMAD 2020.',
      'Built what we believe was the first public dataset for satellite-based air-quality estimation in India: 45 stations, 6 cities, 2016 to 2019.',
      'Built a live air-quality dashboard for 5 campus sensors, calibrated low-cost sensors and taught Python labs as Teaching Assistant.',
    ],
    stack: ['Python', 'scikit-learn', 'Flask', 'Leaflet.js'],
  },
  {
    org: 'VECC Kolkata',
    orgNote: 'Department of Atomic Energy, Government of India',
    role: 'Summer Research Intern',
    location: 'Kolkata, India',
    start: '2017-05',
    end: '2017-07',
    summary: 'Deep learning for network security.',
    highlights: [
      'Benchmarked 3 CNNs (ResNet, VGG16, GoogLeNet) to separate botnet from normal traffic by turning raw packet captures into 2D images.',
    ],
    stack: ['Python', 'Keras', 'TensorFlow', 'OpenCV'],
  },
];

export const education = [
  {
    degree: 'Master of Technology, Computer Science and Engineering',
    school: 'IIT Gandhinagar',
    years: '2018 – 2020',
  },
  {
    degree: 'Bachelor of Technology, Computer Science and Engineering',
    school: 'Jalpaiguri Government Engineering College',
    years: '2014 – 2018',
  },
];

export const recognition = [
  {
    title: 'Turing Frontier Fellow',
    detail:
      'Founding cohort of about 500, selected from 13,000 applicants in 35+ countries. AI in Finance and Software Engineering.',
    year: '2026',
  },
  {
    title: 'Published at ACM CODS-COMAD',
    detail: 'Estimation of PM2.5 using satellite and meteorological data.',
    year: '2020',
  },
  {
    title: 'Bronze, Inter-IIT Cultural Meet',
    detail: 'Music.',
    year: '2018',
  },
];

export const certifications = [
  { name: 'GitHub Copilot Certification', issuer: 'GitHub', year: '2025' },
  { name: 'AI Agents Course', issuer: 'Hugging Face', year: '2025' },
  { name: 'Introduction to Apache Airflow in Python', issuer: 'DataCamp', year: '2025' },
];

/** Toolkit, grouped. Add or remove freely. */
export const skills = [
  {
    group: 'AI engineering',
    items: [
      'Claude and Claude Code',
      'Claude Skills',
      'MCP servers (Python, FastMCP)',
      'Sub-agents and context engineering',
      'GitHub Copilot agent mode',
      'LangGraph',
      'LangChain',
      'LLM evals and structured outputs',
      'OpenRouter',
      'FastAPI',
    ],
  },
  {
    group: 'Data and platforms',
    items: [
      'Python',
      'SQL',
      'Bash',
      'Apache Airflow',
      'Control-M',
      'Alveo / Asset Control',
      'Oracle 19c',
      'PostgreSQL and pgvector',
      'Weaviate',
      'Elasticsearch',
      'Databricks and PySpark',
      'Power BI',
      'Azure DevOps CI/CD',
    ],
  },
  {
    group: 'Financial markets',
    items: [
      'Reference data: bonds, ratings, funds',
      'ISIN, CUSIP, LEI',
      'Bloomberg data',
      'GLEIF',
      'Transaction reporting: MiFID II, EMIR, SFTR',
    ],
  },
  {
    group: 'Working with people',
    items: [
      'Requirements workshops',
      'Stakeholder demos',
      'Prototype to production rollout',
      'Team training and enablement',
      'Embedded client work with UK teams',
    ],
  },
];
