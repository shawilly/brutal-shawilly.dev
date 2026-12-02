export const NAME = 'Shane Williams'
export const TITLE = 'Senior Software Engineer (Team Lead)'

export const CONTACT = {
  location: 'Ireland (Remote Worldwide)',
  email: 'shane@shawilly.dev',
  phone: '+353 83 362 6936',
  linkedin: 'https://linkedin.com/in/shanebarrywilliams',
  github: 'https://github.com/shawilly',
}

export const SUMMARY =
  'Senior Software Engineer and team lead with 7+ years building production systems. At Full Stack Energy I lead a small team that owns a multi-tenant IoT energy platform end to end, from edge devices to an event-driven Redpanda backbone, Go services, and Next.js apps. I run a stable real-time analytics pipeline that can replay and correct history on demand, co-developed the core ground-loop forecasting algorithm, and shipped an LLM CRM assistant and a cross-platform mobile app. At BioRender I single-handedly delivered an automated quoting chatbot that opened the team to >$1M per year in quote requests.'

export const SKILLS_SUMMARY: Record<string, string> = {
  'Languages & Frameworks':
    'TypeScript, JavaScript, Go, Python, React, Next.js, React Native (Expo), Node.js, Fastify, FastAPI',
  'Databases & Storage': 'PostgreSQL, MongoDB, MySQL, Redis, InfluxDB',
  'Cloud & DevOps': 'AWS (EC2, ECR, S3), GCP, Heroku, Docker, Nginx, Let\'s Encrypt, Turborepo, GitHub Actions',
  Specialized:
    'MQTT / Sparkplug B, Mosquitto, Telegraf, Redpanda, Time-series Data, Real-time Alerting, LLM Agents (Claude API), Zendesk, Intercom, HubSpot, Auth0, Keycloak, Grafana',
}

export const OPEN_SOURCE_PROJECTS: { name?: string; description: string }[] =
  [
    {
      name: 'react-simple-devicons',
      description:
        'React library providing SVG icons for developer tools and technologies',
    },
    {
      name: 'ponokai',
      description: 'Vim/Neovim color scheme with 10+ GitHub stars',
    },
    {
      name: 'shell-quest',
      description:
        'Pirate-themed kids CLI learning game in Go (Bubble Tea TUI, SQLite, sandboxed shell, 17 real commands)',
    },
    {
      name: 'kogarashi.nvim / treescape.nvim',
      description:
        'Original Neovim colorschemes with Treesitter, LSP, and lualine support',
    },
    {
      description:
        'Supported small businesses with cost-effective full-stack web solutions',
    },
  ]

export const EDUCATION: { school: string; details: string }[] = [
  {
    school: 'Atlantic Technological University',
    details: 'BSc (Honours) Medical Biotechnology',
  },
  {
    school: 'Algonquin College of Applied Arts and Technology',
    details: 'Advanced Diploma, Biotechnology',
  },
  {
    school: 'Algonquin College of Applied Arts and Technology',
    details: 'Computer Engineering Technology (coursework, 2012–2014)',
  },
]
