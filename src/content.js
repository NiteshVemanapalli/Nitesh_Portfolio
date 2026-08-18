/**
 * ============================================================================
 *  SINGLE SOURCE OF TRUTH FOR EVERYTHING ON THE SITE
 *  Edit this file to update the portfolio. No component changes needed.
 *  Anything marked TODO still needs a real value from you.
 * ============================================================================
 */

export const profile = {
  name: 'Nitesh Kumar Vemanapalli',
  shortName: 'Nitesh kumar',
  initials: 'NV',
  role: 'Software Engineer',
  tagline: 'Software Engineer - production AI, GenAI systems, ML systems and Implementation Engineer',
  intro:
    "I've spent 5+ years building AI and data systems that have to survive audits, on-call rotations, and real traffic most recently a production GenAI customer-intelligence platform at American Express. I like the part of the work where a promising model becomes a service someone can actually depend on.",
  location: 'San Francisco, CA',
  availability: 'Open to Senior AI Software Engineering roles',
  email: 'nvemanapalli@gmail.com',
  phone: '+1 (314) 685-6124',
  links: {
    github: 'https://github.com/NiteshVemanapalli',
    linkedin: 'https://www.linkedin.com/in/vemanapallinittu/',
    resume: '/resume.pdf',
  },
};

// Rotating greeting in the hero.
export const greetings = [
  'Hello',
  'నమస్కారం',
  'नमस्ते',
  'Hola',
  'Bonjour',
  'こんにちは',
  'Olá',
  'Hallo',
];

// Headline numbers under the hero.
export const highlights = [
  { value: '5+', label: 'Years shipping production systems' },
  { value: '~60%', label: 'Fewer hallucinations vs. baseline LLM' },
  { value: '10k+', label: 'Documents processed per day' },
  { value: '<200ms', label: 'Inference latency at scale' },
];

// Short "what I'm good at" bullets.
export const strengths = [
  {
    title: 'GenAI & agentic systems',
    body: 'RAG pipelines end to end ingestion, chunking, embeddings, FAISS retrieval, reranking plus LangGraph planner/executor/verifier workflows with explicit evaluation checkpoints and human-in-the-loop gates.',
  },
  {
    title: 'Backend & distributed services',
    body: 'Python/FastAPI and gRPC services, Java Spring Boot, microservices on Docker and Kubernetes. Sub-200ms inference paths and the observability to prove they stay that way.',
  },
  {
    title: 'Evaluation you can defend',
    body: 'Backtests, A/B experiments, and regression suites built for compliance review. MLflow and W&B for repeatable runs, SHAP and drift detection for the questions that come after launch.',
  },
  {
    title: 'Data & MLOps',
    body: 'Kafka, Kinesis, Spark, and Airflow pipelines feeding models in production; Terraform and GitHub Actions to deliver them; OpenTelemetry and Prometheus so failures are legible.',
  },
];

export const projects = [
  {
    title: 'Compliance AI Copilot',
    blurb:
      'A retrieval copilot for policy and case review where every recommendation has to trace back to a source passage. Schema-validated structured outputs with citation-style grounding mean no ungrounded answer reaches a reviewer, and approval gates plus privacy-aware audit logging give each decision a named reviewer, a timestamp, and a replayable trail.',
    metrics: ['Citation-grounded outputs', 'Human-in-the-loop gates'],
    stack: ['Python', 'LangChain', 'FAISS', 'PostgreSQL', 'FastAPI'],
    year: '2025',
    links: [], // TODO: add { label: 'Code', href: 'https://github.com/...' } if public
    featured: true,
  },
  {
    title: 'Resume Tailoring Automation',
    blurb:
      'A 26-node orchestration workflow that turns a resume plus a job description into an ATS-optimized document - DOCX ingestion, HTML-to-PDF rendering, and LLM extraction paired with deterministic keyword-coverage scoring against a 70% threshold. A retry loop regenerates until it clears the bar; a truthfulness validator blocks any claim the source resume does not support. Rebuilt from scratch as a standalone versioned Python service after the low-code platform buckled at scale.',
    metrics: ['70% keyword-coverage gate', 'Truthfulness validator'],
    stack: ['Python', 'LLM APIs', 'n8n → standalone service'],
    year: '2025',
    links: [], // TODO
    featured: true,
  },
  {
    title: 'Bioinformatics RAG Platform',
    blurb:
      'A retrieval platform built for researchers at SLU, covering ingestion through evaluation, that cut hallucinations roughly 60% against a baseline LLM. A LangGraph planner/executor-verifier workflow handles complex analytical queries and brought manual intervention under 2% while keeping evaluation checkpoints explicit.',
    metrics: ['~60% fewer hallucinations', '<2% manual intervention'],
    stack: ['Python', 'LangGraph', 'FAISS', 'Embeddings'],
    year: '2025',
    links: [],
    featured: true,
  },
  {
    title: 'VS Code AI Copilot for Pipeline Errors',
    blurb:
      'An editor extension that translates pipeline logs and API errors into plain-English fixes, alongside an API-usage assistant for NCBI and Ensembl integrations — built with faculty to turn stated needs into tooling people actually opened.',
    metrics: [],
    stack: ['Python', 'LLM APIs', 'VS Code API'],
    year: '2024',
    links: [],
    featured: false,
  },
];

export const experience = [
  {
    org: 'American Express',
    role: 'AI Software Engineer II',
    period: 'Dec 2025 -Present',
    location: 'San Francisco, CA',
    points: [
      'Architected and deployed a production GenAI customer-intelligence platform on AWS Bedrock and Claude with RAG and multi-agent orchestration, improving personalized recommendation accuracy by 7%.',
      'Built Python/FastAPI and gRPC services for real-time agent execution, retrieval, and enterprise-system integration; containerized with Docker and deployed on AWS EKS.',
      'Engineered Kinesis, Lambda, and S3 pipelines for transaction and merchant data, reducing downstream data variation by 13%.',
      'Designed backtests, A/B experiments, and regression evaluations for compliance-reviewed AI systems, improving risk-adjusted decision consistency by 16%.',
      'Instrumented distributed services with OpenTelemetry and Prometheus, partnering with product, risk, and compliance to set production guardrails.',
    ],
  },
  {
    org: 'Saint Louis University',
    role: 'AI Software Developer - LLM & Bioinformatics',
    period: 'Jan 2025 - Dec 2025',
    location: 'St. Louis, MO',
    points: [
      'Built a RAG platform spanning ingestion, chunking, embeddings, FAISS indexing, retrieval, and evaluation, cutting hallucinations ~60% versus a baseline LLM.',
      'Engineered a LangGraph planner/executor-verifier workflow for complex analytical queries, reducing manual intervention to under 2%.',
      'Converted recurring researcher workflows into reusable API-integrated services, working directly with non-technical users.',
    ],
  },
  {
    org: 'Saint Louis University',
    role: 'Graduate Teaching Assistant - Deep Learning & HCI',
    period: 'Aug 2024 - Dec 2024',
    location: 'St. Louis, MO',
    points: [
      'Built an AI-powered VS Code copilot translating pipeline logs and API errors into plain-English fixes, plus an API-usage assistant for NCBI and Ensembl integrations.',
    ],
  },
  {
    org: 'Accenture',
    role: 'Senior Software Engineer',
    period: 'Jul 2022 - Jan 2024',
    location: 'India',
    points: [
      'Delivered a production document-intelligence platform for enterprise KYC/AML clients processing 10,000+ documents per day, cutting manual review by ~70%.',
      'Built FastAPI/Kafka microservices on Docker and Kubernetes at sub-200ms inference latency, supporting live production debugging across distributed AI services.',
      'Created OCR, entity extraction, and cross-document validation workflows reaching ~95% field-extraction accuracy and 90% fraud-validation precision.',
      'Ran 50+ MLflow experiments with repeatable evaluation, versioning, and release controls, accelerating model release cycles 3x.',
    ],
  },
  {
    org: 'Accenture',
    role: 'Associate Software Engineer',
    period: 'Jan 2021 - Jul 2022',
    location: 'India',
    points: [
      'Built Java Spring Boot microservices and REST APIs for a production hospital patient-management platform handling 5,000+ records, across the full SDLC.',
    ],
  },
];

// Leave empty to hide the Research section.
export const publications = [];

export const education = [
  {
    school: 'Saint Louis University',
    degree: 'M.S., Artificial Intelligence (Computer Science)',
    period: 'Jan 2024 - Dec 2025',
    detail: 'St. Louis, MO',
  },
];

export const skills = [
  {
    group: 'AI / GenAI',
    items: [
      'LLMs',
      'RAG',
      'LangChain',
      'LangGraph',
      'LlamaIndex',
      'AWS Bedrock (Claude)',
      'Hugging Face',
      'BERT',
      'LayoutLM',
      'FAISS',
      'Embeddings',
      'Reranking',
      'Tool calling',
      'Structured outputs',
    ],
  },
  {
    group: 'ML / Evaluation',
    items: [
      'PyTorch',
      'XGBoost',
      'A/B testing',
      'Backtesting',
      'MLflow',
      'Weights & Biases',
      'SageMaker Model Registry',
      'SHAP',
      'Drift detection',
    ],
  },
  {
    group: 'Software / APIs',
    items: [
      'Python',
      'Java',
      'TypeScript',
      'SQL',
      'FastAPI',
      'Spring Boot',
      'gRPC',
      'REST',
      'Microservices',
    ],
  },
  {
    group: 'Cloud / MLOps',
    items: [
      'AWS',
      'SageMaker',
      'EKS',
      'Lambda',
      'Kinesis',
      'S3',
      'Docker',
      'Kubernetes',
      'Terraform',
      'GitHub Actions',
      'OpenTelemetry',
      'Prometheus',
    ],
  },
  {
    group: 'Data',
    items: ['Kafka', 'Spark / PySpark', 'Airflow', 'PostgreSQL', 'Redis', 'ETL', 'Streaming'],
  },
];

// Chips shown under the chat input.
export const chatSuggestions = [
  'What have you built?',
  'What are you best at?',
  'Walk me through your AmEx work',
  'How do I reach you?',
];

/**
 * Offline answers. Used when no LLM endpoint is configured (e.g. a static
 * GitHub Pages deploy) and as a fallback if the API call fails.
 * Keys are matched as substrings against the lowercased question.
 */
export const fallbackAnswers = [
  {
    keys: ['built', 'project', 'portfolio piece', 'shipped', 'work on'],
    answer:
      'A compliance copilot with citation-grounded retrieval, a resume-tailoring service with a truthfulness validator, and a bioinformatics RAG platform that cut hallucinations ~60%. The Work section below has the details.',
  },
  {
    keys: ['best at', 'strength', 'good at', 'skill', 'stack', 'tech'],
    answer:
      'Production GenAI: RAG and agentic workflows, Python/FastAPI and gRPC services, AWS and Kubernetes delivery, and evaluation rigorous enough for compliance review.',
  },
  {
    keys: ['amex', 'american express', 'current', 'job now'],
    answer:
      'At American Express I architected a production GenAI customer-intelligence platform on AWS Bedrock and Claude — multi-agent orchestration, RAG, FastAPI and gRPC services on EKS, with backtests and A/B experiments built for compliance review.',
  },
  {
    keys: ['rag', 'retrieval', 'hallucination'],
    answer:
      'I build RAG end to end — ingestion, chunking, embeddings, FAISS indexing, retrieval, reranking, and evaluation. On the SLU platform that stack cut hallucinations roughly 60% against a baseline LLM.',
  },
  {
    keys: ['accenture', 'kyc', 'aml', 'document'],
    answer:
      'At Accenture I delivered a document-intelligence platform for KYC/AML clients handling 10,000+ documents a day, cutting manual review ~70% at ~95% field-extraction accuracy.',
  },
  {
    keys: ['contact', 'reach', 'email', 'hire', 'hiring', 'available', 'role', 'job'],
    answer: `Email is fastest: ${profile.email}. There's a LinkedIn link at the bottom of the page too.`,
  },
  {
    keys: ['resume', 'cv'],
    answer: "There's a resume link in the top bar and at the bottom of the page.",
  },
  {
    keys: ['education', 'school', 'degree', 'study', 'university', 'slu'],
    answer:
      'M.S. in Artificial Intelligence (Computer Science) from Saint Louis University, Jan 2024 to Dec 2025.',
  },
  {
    keys: ['hi ', 'hey', 'hello', 'who are you'],
    answer: `Hey — I'm ${profile.shortName}. Ask me about what I've built, how I think about production AI, or how to get in touch.`,
  },
];

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];
