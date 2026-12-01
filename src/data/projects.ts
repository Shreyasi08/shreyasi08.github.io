export type ProjectCategory =
  | 'AI / LLM Systems'
  | 'Machine Learning'
  | 'Research / Publication'
  | 'Data Engineering'
  | 'Graph Databases';

export type ProjectLink = {
  label: string;
  url: string;
};

export type Project = {
  slug: string;
  title: string;
  repoUrl?: string;
  team?: boolean;
  shortDescription: string;
  projectSummary: string;
  problem: string;
  approach: string;
  impact: string;
  bullets: string[];
  tech: string[];
  category: ProjectCategory;
  featured: boolean;
  links: ProjectLink[];
  relatedSlugs: string[];
};

const gh = (path: string) => `https://github.com/${path}`;

const projects: Project[] = [
  {
    slug: 'graph-rag-knowledge-graphs',
    title: 'Graph-RAG with Knowledge Graphs',
    shortDescription:
      'Knowledge-graph-powered research assistant that grounds LLM answers in Neo4j with hybrid retrieval, multi-query expansion, and reranking.',
    projectSummary:
      'A semantic search assistant for research papers that combines a Neo4j knowledge graph with vector retrieval so LLM answers stay tied to verifiable facts.',
    problem:
      'Plain vector RAG over research papers often retrieves loosely related chunks, which lets the LLM fill gaps with plausible but unsupported claims.',
    approach:
      'Modeled papers and entities as a knowledge graph in Neo4j, then combined graph traversal with semantic search, multi-query expansion, and a Jina/BGE reranker before generation, orchestrated with LangChain and LlamaIndex.',
    impact:
      'Answers became measurably more grounded and faster to return, making the assistant more trustworthy for literature exploration.',
    bullets: [
      'Reduced hallucinations by about 40% and improved factual grounding by 30% by grounding generation in a Neo4j knowledge graph with hybrid retrieval.',
      'Improved answer accuracy by 20–35% using multi-query expansion and a Jina/BGE reranker.',
      'Made queries 35% faster through semantic search over graph-structured context.',
    ],
    tech: ['Python', 'LangChain', 'LlamaIndex', 'Neo4j', 'PyTorch', 'RAG'],
    category: 'AI / LLM Systems',
    featured: true,
    links: [],
    relatedSlugs: ['supply-chain-graph-analytics', 'drug-interaction-forecasting'],
  },
  {
    slug: 'drug-interaction-forecasting',
    title: 'Interpretable Drug Interaction Forecasting',
    shortDescription:
      'Graph neural network with explainable AI for drug–drug interaction prediction. Published at ICGCPA-2024 (Springer).',
    projectSummary:
      'A peer-reviewed GNN and XAI framework that predicts drug–drug interactions and explains which structure drives each prediction.',
    problem:
      'Drug–drug interactions are hard to anticipate, and black-box predictions are difficult for clinicians and researchers to trust.',
    approach:
      'Represented drugs and their relationships as a graph, trained a graph neural network to predict interactions, and layered explainability methods on top to surface the features behind each prediction.',
    impact:
      'Published at ICGCPA-2024 (Springer), showing that interaction forecasting can be both accurate and interpretable.',
    bullets: [
      'Reached 0.82 accuracy on drug–drug interaction prediction with a graph neural network.',
      'Added explainable-AI analysis so predictions can be traced to the graph features that drive them.',
      'Published the work at ICGCPA-2024 (Springer).',
    ],
    tech: ['Python', 'TensorFlow', 'GNNs', 'XAI', 'AWS', 'Power BI'],
    category: 'Research / Publication',
    featured: true,
    links: [{ label: 'Paper (DOI)', url: 'https://doi.org/10.1007/978-981-97-9132-3_5' }],
    relatedSlugs: ['graph-rag-knowledge-graphs', 'elderly-health-monitoring'],
  },
  {
    slug: 'elderly-health-monitoring',
    title: 'Elderly Health Monitoring & Anomaly Detection',
    repoUrl: gh('Shreyasi08/elderly-health-monitoring'),
    shortDescription:
      'Ubiquitous-computing system that detects falls and abnormal vital signs from wearable sensor data, with a caregiver dashboard.',
    projectSummary:
      'An ML-driven monitoring system for elderly people living independently, combining fall detection from motion data with physiological anomaly detection and an interpretable caregiver interface.',
    problem:
      'Falls and health anomalies in elderly people often go unnoticed, and most monitoring systems are reactive and rule-based while sensor streams are noisy and vary from person to person.',
    approach:
      'Engineered motion features (acceleration magnitude, energy, range) from the MobiFall dataset and physiological features (heart rate, glucose, SpO₂, time of day) from a Kaggle elder-care dataset; trained a Random Forest fall detector with subject-aware splits plus anomaly models including Isolation Forest, LSTM autoencoders, and statistical thresholding.',
    impact:
      'Showed that motion safety and vital-sign monitoring can be combined in one interpretable, deployable pipeline that caregivers can act on.',
    bullets: [
      'Detected abnormal vital-sign patterns with 90%+ recall using Isolation Forest, LSTM autoencoders, and statistical thresholding.',
      'Built a fall-detection model with subject-level train/test splits to avoid leakage across individuals.',
      'Designed a caregiver dashboard showing health trends, alert classes, fall status, and model confidence.',
    ],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'LSTM', 'Matplotlib'],
    category: 'Machine Learning',
    featured: true,
    links: [
      { label: 'Report', url: gh('Shreyasi08/elderly-health-monitoring/blob/main/Report.pdf') },
      { label: 'Demo', url: gh('Shreyasi08/elderly-health-monitoring/blob/main/Demo.mp4') },
    ],
    relatedSlugs: ['drug-interaction-forecasting', 'netflix-content-analytics'],
  },
  {
    slug: 'netflix-content-analytics',
    title: 'Netflix Content Analytics Platform',
    repoUrl: gh('Shreyasi08/Netflix_content_analytics'),
    shortDescription:
      'Analytics-engineering ELT platform that turns the MovieLens 25M dataset into a tested dbt star schema on PostgreSQL.',
    projectSummary:
      'A production-style analytics engineering project that ingests, transforms, validates, and models 32M+ records into an analytics-ready dimensional warehouse.',
    problem:
      'Raw ratings and content data is not analysis-ready; it needs reliable ingestion, layered transformations, and data quality guarantees before teams can trust dashboards built on it.',
    approach:
      'Built a Python ETL into a PostgreSQL raw layer, then layered dbt staging, intermediate, and Kimball star-schema models with automated not-null, unique, relationship, and accepted-values tests; orchestration and containerization are set up with Airflow and Docker.',
    impact:
      'Delivers an analytics-ready warehouse with automated quality checks, following the practices modern data teams use. (In progress.)',
    bullets: [
      'Built an ELT pipeline processing 32M+ MovieLens records into PostgreSQL using Python.',
      'Modeled a Kimball star schema with layered dbt staging, intermediate, and mart models.',
      'Automated data quality with dbt not-null, unique, relationship, and accepted-values tests.',
    ],
    tech: ['Python', 'PostgreSQL', 'dbt', 'SQL', 'Airflow', 'Docker'],
    category: 'Data Engineering',
    featured: true,
    links: [],
    relatedSlugs: ['supply-chain-graph-analytics', 'elderly-health-monitoring'],
  },
  {
    slug: 'supply-chain-graph-analytics',
    title: 'Graph DB for Supply Chain Analytics',
    repoUrl: gh('bhaavyanaharas/DSC202_SupplyChainAnalysis'),
    team: true,
    shortDescription:
      'Hybrid PostgreSQL + Neo4j analytics over FAOSTAT trade data to find supply chain bottlenecks and growth nodes, visualized in NeoDash.',
    projectSummary:
      'A team project integrating relational and graph databases to analyze inventory and food-trade relationships across the Americas.',
    problem:
      'Producer–retailer links and trade routes are relationship-heavy, which makes bottlenecks hard to see with relational queries alone.',
    approach:
      'Preprocessed FAOSTAT production, food balance, trade, and price data; designed PostgreSQL schemas; loaded a graph model of producers, retailers, transport paths, and trade into Neo4j; and queried it with Cypher, visualized in NeoDash.',
    impact:
      'Combined relational and graph analytics in one workflow, surfacing supply chain bottlenecks and growth nodes in interactive dashboards.',
    bullets: [
      'Built a graph model of producer–retailer links, transport paths, and food trade in Neo4j.',
      'Combined relational (PostgreSQL) and graph (Cypher) analytics to spot bottlenecks and growth nodes.',
      'Built NeoDash dashboards to explore trade relationships visually.',
    ],
    tech: ['Neo4j', 'PostgreSQL', 'Cypher', 'NeoDash', 'SQL'],
    category: 'Graph Databases',
    featured: false,
    links: [],
    relatedSlugs: ['graph-rag-knowledge-graphs', 'netflix-content-analytics'],
  },
  {
    slug: 'invisible-watermark-removal',
    title: 'Invisible Watermark Removal (NeurIPS 2024)',
    repoUrl: gh('jay6101/Invisible-Watermark-Removal'),
    team: true,
    shortDescription:
      'Team re-implementation of the first-place solution to the NeurIPS 2024 Invisible Watermark Removal Challenge.',
    projectSummary:
      'A team re-implementation of the winning NeurIPS 2024 approach for removing invisible image watermarks, covering both the Black Box and Beige Box tracks.',
    problem:
      'The official code for the winning solution was not public, so its methods could not be reproduced or studied directly.',
    approach:
      'Recreated the paper’s pipeline: clustering images by artifact pattern with a tailored removal technique per cluster (diffusion refiners, VAE with test-time optimization, shift attacks) for the Black Box track, and a fine-tuned VAE with color and contrast transfer for StegaStamp and Tree-Ring watermarks in the Beige Box track.',
    impact:
      'Produced a public, working implementation of a state-of-the-art watermark robustness method for further study.',
    bullets: [
      'Re-implemented cluster-specific watermark removal using diffusion refiners and VAE test-time optimization.',
      'Fine-tuned a VAE on watermarked/clean image pairs to remove StegaStamp watermarks.',
    ],
    tech: ['Python', 'PyTorch', 'Stable Diffusion', 'VAE'],
    category: 'Machine Learning',
    featured: false,
    links: [{ label: 'Paper', url: 'https://arxiv.org/abs/2508.21072' }],
    relatedSlugs: ['elderly-health-monitoring'],
  },
  {
    slug: 'safe-wildfire-intelligence',
    title: 'SAFE — Wildfire Intelligence Platform',
    repoUrl: gh('Ashindustry007/SAFE'),
    team: true,
    shortDescription:
      'Team-built wildfire platform for fire-spread prediction, regional risk assessment, and emergency response, with a multi-provider LLM assistant.',
    projectSummary:
      'A wildfire intelligence platform that pairs physics-based fire-spread simulation with real-time environmental data and an LLM assistant for emergency response.',
    problem:
      'Emergency responders need fast, reliable fire-behavior estimates and answers, even when individual AI providers are throttled.',
    approach:
      'Implemented the Rothermel surface fire spread model over 3D terrain with wind, fuel, moisture, and slope, and built a Node/Express intelligence server with LangChain that fails over across Groq, Gemini, OpenAI, and Mistral.',
    impact:
      'Delivers interactive fire-spread simulation and a resilient AI assistant in one platform.',
    bullets: [
      'Simulated fire spread with the Rothermel model, accounting for wind, fuel, moisture, and slope.',
      'Kept the AI assistant available with sequential failover across multiple LLM providers.',
    ],
    tech: ['React', 'TypeScript', 'LangChain', 'Node.js', 'Three.js'],
    category: 'AI / LLM Systems',
    featured: false,
    links: [],
    relatedSlugs: ['graph-rag-knowledge-graphs'],
  },
];

export const allProjects = projects;

export const featuredProjects = allProjects.filter((project) => project.featured);

export const projectsBySlug = Object.fromEntries(
  allProjects.map((project) => [project.slug, project]),
) as Record<string, Project>;

export const homeFeaturedProjects = [...featuredProjects];
