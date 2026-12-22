export const PROFILE = {
  brandPrefix: 'S',
  brandRest: 'UBRAT.',
  fullName: 'SUBRAT SAHU',
  shortName: 'SUBRAT',
  handle: '@subratsahu3',
  eyebrow: 'AI SYSTEMS ARCHITECT • PYPI MAINTAINER • @SUBRATSAHU3',
  role: 'AI SYSTEMS ENGINEER / OPEN-SOURCE & FULL-STACK BUILDER',
  tagline: 'Building scientific toolkits, multi-agent runtimes, and high-contrast interactive software.',
  location: 'Baliapal, Odisha, India',
  education: 'Fakir Mohan (FM) University, Baleswar',
  email: 'subratsahu195@gmail.com',
  github: 'https://github.com/subratsahu3',
  linkedin: 'https://www.linkedin.com/in/subratsahu3',
  devto: 'https://dev.to/subratsahu3',
  pypi: 'https://pypi.org/project/speclab-spectrum-analyzer/',
  orcid: 'https://orcid.org/0009-0003-4409-1389',
  zenodo: 'https://doi.org/10.5281/zenodo.25093272',
  resumeUrl: 'https://subratsahu3.github.io/Subrat_Sahu_Resume.pdf',
  livePortfolio: 'https://subratsahu3.github.io/',
  instagram: 'https://instagram.com/',
  instagramHandle: 'Instagram · DM Open',
  freelanceLabel: 'Available for Freelance',
  freelanceSub: 'Remote AI · Web · Python Projects',
  availability: 'Open To Freelance & Remote Roles',
  portraitCaption: 'Subrat Sahu · @subratsahu3',
};

export const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const STATS = [
  { value: 50, suffix: '+', label: 'Projects & Experiments Built' },
  { value: 10, suffix: '+', label: 'Neural Systems Lab Engines' },
  { value: 15, suffix: '+', label: 'Core Technologies & APIs' },
];

export const PROJECTS = [
  {
    id: '01',
    title: 'SpecLab Spectrum Analyzer',
    category: 'PyPI · Science',
    subtitle: 'IR & Raman Spectroscopy Toolkit',
    description:
      'MIT-licensed Python spectroscopy analysis toolkit published on PyPI featuring AsLS fluorescence baseline subtraction, Savitzky-Golay smoothing, peak detection, and Streamlit / PySide6 interactive GUIs.',
    tags: ['Python', 'NumPy', 'SciPy', 'PyPI'],
    variant: 'wave',
    url: 'https://pypi.org/project/speclab-spectrum-analyzer/',
  },
  {
    id: '02',
    title: 'AgentOps Platform',
    category: 'AI Orchestration',
    subtitle: 'Multi-Agent DAG Runtime',
    description:
      'Distributed multi-agent DAG orchestration runtime with complexity routing, reverse-topological rollback, asynchronous trace logging, and deterministic Human-in-the-Loop (HITL) safety gates.',
    tags: ['Python', 'TypeScript', 'FastAPI', 'Agents'],
    variant: 'nodes',
    url: 'https://github.com/subratsahu3/agentops-platform',
  },
  {
    id: '03',
    title: 'ISOMORPH',
    category: 'Neuro-Symbolic AI',
    subtitle: 'Causal Dynamic Hypergraph',
    description:
      'Neuro-symbolic Causal Dynamic Hypergraph engine designed to uncover cross-domain mathematical analogies and structural patterns across complex scientific systems.',
    tags: ['TypeScript', 'Python', 'Graphs', 'AI'],
    variant: 'prism',
    url: 'https://github.com/subratsahu3/isomorph',
  },
  {
    id: '04',
    title: 'Frontier Science Preprint',
    category: 'Research · DOI',
    subtitle: 'Zenodo DOI: 10.5281/zenodo.25093272',
    description:
      '2026 research preprint introducing nine verified zero-backend TypeScript simulation engines benchmarked within strict 60 Hz frame budgets, archived permanently on Zenodo.',
    tags: ['TypeScript', 'Simulation', 'Benchmarks', 'DOI'],
    variant: 'diamond',
    url: 'https://doi.org/10.5281/zenodo.25093272',
  },
  {
    id: '05',
    title: '10 Neural Systems Lab',
    category: 'Systems Engineering',
    subtitle: 'ContextMux · AdaptivePID · NanoHNSW',
    description:
      'Interactive showcase spanning 10 low-level engineering engines including ContextMux, AdaptivePID, NanoHNSW, DeltaCRDT, DeterministicChaos, CoalesceMux, CompactMMR, EphemeralRing, HeapSentinel & SchemaDrift.',
    tags: ['TypeScript', 'CRDT', 'HNSW', 'PID'],
    variant: 'grid',
    url: 'https://subratsahu3.github.io/systems/',
  },
  {
    id: '06',
    title: 'TraceForge AI',
    category: 'AI Reliability',
    subtitle: 'Agent Trace & Eval Suite',
    description:
      'Observability and evaluation workbench for inspecting multi-agent execution traces, detecting regressions, and validating deterministic replay across complex prompts.',
    tags: ['Python', 'TypeScript', 'Tracing', 'Evals'],
    variant: 'bars',
    url: 'https://subratsahu3.github.io/traceforge-ai/',
  },
  {
    id: '07',
    title: 'Sheroe AI / SHEROE-BBX',
    category: 'Security & AI',
    subtitle: 'Autonomous Triage Suite',
    description:
      'Autonomous content analysis and vulnerability triage suite engineered for rapid security review, signal extraction, and structured reporting workflows.',
    tags: ['Python', 'Security', 'AI', 'Automation'],
    variant: 'shield',
    url: 'https://subratsahu3.github.io/shiroe/',
  },
  {
    id: '08',
    title: 'Phantasm-Mesh',
    category: 'Cyber Deception',
    subtitle: 'P2P Defense & Sync Mesh',
    description:
      'Programmable cyber-deception defense mesh and peer-to-peer routing protocol built with Python and C++ for resilient state reconciliation.',
    tags: ['Python', 'C++', 'P2P', 'Security'],
    variant: 'slash',
    url: 'https://github.com/subratsahu3/phantasm-mesh',
  },
  {
    id: '09',
    title: 'PayPal Order Engine',
    category: 'FinTech Backend',
    subtitle: 'Resilient Order Orchestration',
    description:
      'Production-inspired payment and order lifecycle engine emphasizing idempotency, transactional safety, webhook verification, and clean state transitions.',
    tags: ['TypeScript', 'Node.js', 'APIs', 'Payments'],
    variant: 'grid',
    url: 'https://subratsahu3.github.io/paypal-order-engine/',
  },
  {
    id: '10',
    title: 'FriendlyAIBot',
    category: 'AI Assistant',
    subtitle: 'Multi-Provider LLM Bot',
    description:
      'Asynchronous multi-provider AI assistant orchestrating Google Gemini, Groq Llama 3.3, and OpenAI models with low-latency streaming fallback.',
    tags: ['Python', 'Gemini', 'Groq', 'OpenAI'],
    variant: 'nodes',
    url: 'https://github.com/subratsahu3',
  },
  {
    id: '11',
    title: 'Sci-Prism & PyMOL Mobile',
    category: 'Scientific Tools',
    subtitle: 'Interactive Science Apps',
    description:
      'Modern scientific visualization and molecular exploration tools bringing desktop-grade analysis workflows to lightweight web and mobile interfaces.',
    tags: ['Python', 'WebGL', 'Science', 'Mobile'],
    variant: 'prism',
    url: 'https://github.com/subratsahu3',
  },
  {
    id: '12',
    title: 'Kyoka Suigetsu Portfolio',
    category: 'Creative Development',
    subtitle: 'Aizen × Ichigo Edition',
    description:
      'This dark-glass portfolio uniting royal violet illusion motifs with fiery crimson-orange energy shaders, mirror-shatter preloader, and dual-reiatsu ambient canvas.',
    tags: ['React', 'Tailwind', 'Canvas', 'Motion'],
    variant: 'eclipse',
    url: 'https://github.com/subratsahu3',
  },
];

export const ABOUT_TECH = [
  'Python',
  'TypeScript',
  'React',
  'FastAPI',
  'NumPy / SciPy',
  'Docker',
  'Three.js',
  'C++',
];

export const ABOUT_FOCUS = [
  'AI Systems & Agents',
  'Scientific Computing',
  'Full-Stack & Open Source',
];

export const ARCHIVE_GROUPS = [
  {
    title: 'Systems & Core Engines',
    items: ['adaptive-pid', 'coalesce-mux', 'compact-mmr', 'context-mux', 'delta-crdt', 'deterministic-chaos', 'ephemeral-ring', 'heap-sentinel', 'nano-hnsw', 'schema-drift'],
  },
  {
    title: 'Security & DevTools',
    items: ['ai-slop-lint', 'canary-pixels', 'chaos-agent-sentry', 'dns-oracle', 'env-contract-guard', 'git-seismograph', 'hexstrike-ai', 'lockfile-xray', 'merkle-ssh-audit', 'prompt-ci', 'regex-xray', 'shamir-deadman', 'sql-whatif-proxy'],
  },
  {
    title: 'Research, Science & Web',
    items: ['qmpemba-paper', 'gibbsswarm-paper', 'bio-reactor-smartspectra', 'chem-reactor-env', 'phosphor-synth', 'pymol-mobile', 'quantumflow', 'senku-ai', 'senku-hypergraph', 'synapse-cache', 'omnipulse-tui-android'],
  },
];

export const SERVICES = [
  {
    id: '01',
    title: 'AI Agents & Multi-Agent Automation',
    badge: 'Specialty',
    summary: 'Autonomous LLM workflows, DAG orchestration & tool integrations',
  },
  {
    id: '02',
    title: 'Full-Stack Web Apps & Dashboards',
    badge: null,
    summary: 'High-speed React, TypeScript & FastAPI production systems',
  },
  {
    id: '03',
    title: 'Python Toolkits, APIs & Scientific Software',
    badge: null,
    summary: 'Reproducible pipelines, PyPI packages & data analysis engines',
  },
  {
    id: '04',
    title: 'Security Audits & CLI / DevTool Utilities',
    badge: null,
    summary: 'Hardening reviews, automated linters & developer tooling',
  },
  {
    id: '05',
    title: 'Interactive Anime / 3D Portfolio Websites',
    badge: null,
    summary: 'Custom crystal glass UI, scroll choreography & edge deployment',
  },
];

export const TECHNICAL_SKILLS = [
  {
    title: 'AI Systems & Agents',
    stack: 'Gemini · Groq · OpenAI · DAGs',
    level: 'Advanced',
  },
  {
    title: 'Scientific Computing',
    stack: 'NumPy · SciPy · Pandas · SpecLab',
    level: 'Advanced',
  },
  {
    title: 'Full-Stack Engineering',
    stack: 'TypeScript · React · FastAPI',
    level: 'Advanced',
  },
  {
    title: 'Distributed Systems',
    stack: 'CRDTs · HNSW · Mesh Sync',
    level: 'Proficient',
  },
  {
    title: 'Security & Reliability',
    stack: 'Triage · Audits · Sandboxing',
    level: 'Proficient',
  },
  {
    title: 'Interactive 3D & Web',
    stack: 'Three.js · Canvas · WebAudio',
    level: 'Proficient',
  },
];

export const TECH_STACK = [
  { name: 'Python', short: 'Py', color: '#a855f7' },
  { name: 'TypeScript', short: 'TS', color: '#38bdf8' },
  { name: 'JavaScript', short: 'JS', color: '#facc15' },
  { name: 'React', short: 'Re', color: '#60a5fa' },
  { name: 'FastAPI', short: 'FA', color: '#10b981' },
  { name: 'C++', short: 'C+', color: '#818cf8' },
  { name: 'SciPy', short: 'SP', color: '#f97316' },
  { name: 'Docker', short: 'Dk', color: '#22d3ee' },
  { name: 'Three.js', short: '3D', color: '#dc2626' },
];
