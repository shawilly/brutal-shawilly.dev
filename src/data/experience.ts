// Wrap key results in **double asterisks** to render them bold.
const PAST_ROLES: {
  company: string
  location: string
  role: string
  description?: string
  startDate: string
  endDate: string
  accomplishments: string[]
  technologies?: string[]
}[] = [
  {
    company: 'Full Stack Energy (formerly ResourceKraft)',
    location: 'Remote, Ireland',
    role: 'Senior Software Engineer (Team Lead)',
    description:
      'Leading engineering on an enterprise IoT energy platform that monitors and optimizes commercial geothermal plants, plus an EV charging product. I own the architecture, the delivery, and production ops, and work directly with the client on what gets built and when.',
    startDate: 'April 2024',
    endDate: 'Present',
    technologies: [
      'TypeScript',
      'Go',
      'Python',
      'Next.js',
      'React Native (Expo)',
      'Fastify',
      'InfluxDB',
      'MongoDB',
      'MQTT / Sparkplug B',
      'Redpanda',
      'Mosquitto',
      'Nginx',
      'Grafana',
      'Docker',
      'AWS',
      'Claude API',
    ],
    accomplishments: [
      'Lead a small team that owns a **multi-tenant IoT energy platform** end to end, from on-site edge devices to the cloud: ~20 Go services and a Next.js/Fastify web app across 3 AWS environments',
      'Re-architected ingestion onto a **log-first, event-driven Redpanda backbone** using a **medallion (bronze/silver/gold) architecture**, feeding per-client InfluxDB, with alerts and issues moving to independent consumers; an S3 raw archive and a completeness check **confirm every message is stored or explicitly rejected**',
      'Built data-quality controls to **mark bad readings and detect anomalies** (out-of-range values, stale sensors, compressor short-cycling), so operators can trust the performance numbers',
      'Run a stable real-time analytics pipeline that computes **hundreds of derived metrics through a dependency DAG** with no write collisions, scheduled jobs, and failure alerting, and can **replay and correct history on demand**, which carried a full InfluxDB v2 to v3 migration and production history rebuild',
      'Co-developed the **core ground-loop forecasting algorithm** with the science and engineering teams, designing the hybrid temperature queries and forecasting loop and leading research on long- and short-term forecasting inputs',
      'Shipped an **LLM deal assistant inside HubSpot** (FastAPI, Claude API) that turns meeting transcripts and emails into quote-backed CRM updates; bounded, tool-free model calls and rep approval on every change keep it **predictable and auditable**',
      'Delivered the **cross-platform mobile app (iOS and Android)** with Expo for the EV charging product',
    ],
  },
  {
    company: 'BioRender',
    location: 'Remote, Ireland',
    role: 'Software Developer (Contract)',
    startDate: 'November 2023',
    endDate: 'June 2024',
    technologies: ['TypeScript', 'Node.js', 'Fastify', 'GCP', 'AWS', 'Redis'],
    accomplishments: [
      'Delivered **40+ internal tools and features** across the full lifecycle (AWS, GCP, Fastify, MongoDB, Redis, Docker) for a platform used by 4M+ scientists',
      'Automated key ticket drivers with business-specific microservices on GCP, built on custom and third-party RESTful APIs',
      'Migrated the help center from Intercom to Zendesk with a TypeScript toolkit that fuzzy-matched article titles into 301 redirects, **preserving existing links and SEO**',
    ],
  },
  {
    company: 'BioRender',
    location: 'Ottawa, Canada',
    role: 'Full-Stack Software Developer',
    startDate: 'June 2022',
    endDate: 'November 2023',
    technologies: ['TypeScript', 'React', 'Node.js', 'MongoDB', 'Stripe API'],
    accomplishments: [
      'Shipped **2 major features** as an engineer on the enterprise team, expanding the customer base',
      'Developed CRUD internal tooling so cross-functional teams could **safely manage mutable user data and enterprise accounts**',
      'Worked with the enterprise teams to launch event vouchers for marketing and supported the customer-facing admin portals (React, Node.js, Stripe API)',
    ],
  },
  {
    company: 'BioRender',
    location: 'Sligo, Ireland',
    role: 'Customer Support Operations Engineer (Contract)',
    startDate: 'January 2021',
    endDate: 'June 2022',
    technologies: ['Node.js', 'Heroku', 'AWS EC2', 'Intercom', 'Zendesk', 'HubSpot'],
    accomplishments: [
      'Designed and shipped, solo, a custom Intercom quoting bot (Node.js on Heroku, later AWS EC2) integrating Zendesk and HubSpot, **opening the team to >$1M per year in quote requests** and 3x more customers',
      'Led support-automation apps, **automating >75% of tickets** and cutting response time by 33%',
      'Saved **100+ working hours per week** and contributed to $50k+ in annual savings, while holding >95% customer satisfaction',
    ],
  },
  {
    company: 'Open Source & Freelance',
    location: 'Remote',
    role: 'Software Engineer',
    description:
      'Contributing to open-source projects and building solutions for small businesses. Creating developer tools and maintaining personal projects.',
    startDate: 'January 2021',
    endDate: 'Present',
    technologies: ['TypeScript', 'React', 'Vim Script', 'Lua', 'Node.js'],
    accomplishments: [
      'Created react-simple-devicons - React library for SVG developer icons',
      'Published multiple Neovim colorschemes (ponokai, kogarashi.nvim, treescape.nvim, fallout.nvim) with combined 10+ GitHub stars',
      'Built shell-quest - pirate-themed CLI learning game for kids using Go and Bubble Tea TUI',
      'Supported small businesses with cost-effective web solutions',
    ],
  },
  {
    company: 'Innovapost',
    location: 'Ottawa, Canada',
    role: 'Technical Support Analyst',
    description:
      'Technical support and automation for a large enterprise client in the Ottawa area, including scripted tooling for team workflows and night-shift French-language support.',
    startDate: 'May 2013',
    endDate: 'June 2015',
    technologies: ['JavaScript', 'MySQL'],
    accomplishments: [
      'Wrote JavaScript and MySQL scripts to automate team workflows and handle data',
      'Primary French-speaking agent on night shifts for a large client base',
      'Ran outage mapping and issue trend studies, and reported findings to management',
    ],
  },
]

export default PAST_ROLES
