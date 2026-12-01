export type ContactLink = {
  label: string;
  href: string;
  value: string;
};

export type SkillGroup = {
  heading: string;
  items: string[];
};

export const siteMetadata = {
  name: 'Shreyasi Nath',
  initials: 'SN',
  role: 'Data Science · ML Engineering',
  tagline: ['Data Science · ML Engineering', 'RAG · Knowledge Graphs · XAI'],
  location: 'California',
  email: 'shreyasi.88nath@gmail.com',
  githubUrl: 'https://github.com/Shreyasi08',
  linkedinUrl: 'https://www.linkedin.com/in/shreyasi-nath-a17728147',
  // Drop a public-safe resume at public/resume.pdf and set this to '/resume.pdf' to show the Resume button.
  resumeUrl: '',
  // Drop a photo at public/avatar.jpg and set this to '/avatar.jpg' to replace the initials badge.
  avatarUrl: '/avatar.jpg',
};

export const aboutParagraphs = [
  'I am an M.S. Data Science student at UC San Diego building retrieval-augmented generation systems, knowledge-graph pipelines, and explainable ML. Before grad school I spent three years at Deloitte shipping predictive models, MLOps pipelines, and SQL tooling used across teams.',
  'My work sits where research meets production: evaluating RAG pipelines for groundedness, grounding LLM answers in graph-structured knowledge, and making model behavior interpretable enough to trust. I am a published researcher (ICGCPA-2024, Springer) and an AWS Certified Developer – Associate.',
];

export const skillGroups: SkillGroup[] = [
  {
    heading: 'AI / ML',
    items: ['RAG', 'LLM fine-tuning', 'NLP', 'GNNs', 'XGBoost', 'PyTorch', 'TensorFlow', 'Hugging Face'],
  },
  {
    heading: 'LLM Tooling',
    items: ['LangChain', 'LlamaIndex', 'RAGAS', 'LangSmith', 'Weaviate', 'vLLM', 'TensorRT'],
  },
  {
    heading: 'Data',
    items: ['Python', 'SQL', 'PostgreSQL', 'Neo4j', 'dbt', 'Spark', 'Pandas', 'Scikit-learn'],
  },
  {
    heading: 'Platforms',
    items: ['AWS', 'Docker', 'Databricks', 'Go', 'gRPC', 'Power BI', 'Java', 'R', 'TypeScript'],
  },
];

export const contactLinks: ContactLink[] = [
  {
    label: 'Email',
    href: `mailto:${siteMetadata.email}`,
    value: siteMetadata.email,
  },
  {
    label: 'GitHub',
    href: siteMetadata.githubUrl,
    value: 'github.com/Shreyasi08',
  },
  {
    label: 'LinkedIn',
    href: siteMetadata.linkedinUrl,
    value: 'linkedin.com/in/shreyasi-nath-a17728147',
  },
];

export const availabilityNote =
  'Open to full-time roles in data science, ML engineering, and AI research — especially work on RAG systems, LLM evaluation, knowledge graphs, and interpretable ML.';

export const credentials = [
  {
    label: 'Publication',
    title: 'Interpretable Drug Interaction Forecasting — ICGCPA-2024 (Springer)',
    href: 'https://doi.org/10.1007/978-981-97-9132-3_5',
  },
  {
    label: 'Certification',
    title: 'AWS Certified Developer – Associate',
  },
];
