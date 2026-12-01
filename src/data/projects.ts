export type ProjectCategory =
  | 'AI / LLM Systems'
  | 'Machine Learning'
  | 'Research / Publication'
  | 'Data Engineering'
  | 'Graph Databases'
  | 'Distributed Systems'
  | 'Experimentation / Causal Inference';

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
    slug: 'voice-inference-lab',
    title: 'Voice Inference Lab',
    repoUrl: gh('Shreyasi08/voice-inference-lab'),
    shortDescription:
      'GPU inference lab for real-time voice AI: ONNX/TensorRT, vLLM serving, dynamic batching, and a streaming STT → LLM → TTS agent, all measured at p50/p95/p99.',
    projectSummary:
      'A hands-on GPU inference project for voice AI that benchmarks every stage — speech encoder, LLM serving, batching, and the full voice agent — by tail latency, because tail latency is what users feel in real-time voice.',
    problem:
      'Real-time voice agents chain speech-to-text, an LLM, and text-to-speech, so slow cold starts, poor batching, or GPU contention at any stage pushes time-to-first-audio past what feels conversational.',
    approach:
      'Exported the Whisper encoder to ONNX and compared PyTorch, ONNX Runtime, and TensorRT; load-tested vLLM serving Qwen2.5-1.5B; built an asyncio dynamic batcher under Poisson load; built a WebSocket voice agent (Whisper → vLLM → Kokoro TTS) with clause-level chunking; and profiled GPU traces with PyTorch Profiler and Nsight Systems. All runs were measured on an NVIDIA T4.',
    impact:
      'Turned voice-AI latency tuning into measured, reproducible results, with each optimization backed by saved result tables and a Colab notebook.',
    bullets: [
      'Cut Whisper encoder latency 4.8× (999 → 208 ms) with TensorRT tuning, and cold start from 152 s to 1.7 s with an engine cache.',
      'Found the vLLM capacity knee between 16 and 32 concurrent requests — about 16 voice calls per T4 at TTFT p99 < 200 ms.',
      'Halved voice-agent time to first audio (p50 1.32 → 0.68 s) using first-clause chunking, GPU TTS, and LLM warmup.',
      'Measured a 2× TTS slowdown from GPU contention with the LLM (Kokoro p50 141 → 287 ms).',
    ],
    tech: ['Python', 'PyTorch', 'ONNX Runtime', 'TensorRT', 'vLLM', 'Whisper', 'Docker'],
    category: 'AI / LLM Systems',
    featured: true,
    links: [
      { label: 'Results', url: gh('Shreyasi08/voice-inference-lab/blob/main/RESULTS.md') },
      { label: 'Colab Notebook', url: gh('Shreyasi08/voice-inference-lab/blob/main/notebooks/colab_t4_runs.ipynb') },
    ],
    relatedSlugs: ['graph-rag-knowledge-graphs', 'tritontube'],
  },
  {
    slug: 'tritontube',
    title: 'TritonTube — Distributed Video Hosting',
    repoUrl: gh('Shreyasi08/TritonTube'),
    shortDescription:
      'Fault-tolerant video platform in Go with gRPC storage nodes, consistent hashing, MPEG-DASH streaming, and Raft-backed metadata via etcd.',
    projectSummary:
      'A distributed, scalable video hosting platform that stores and streams videos across independent storage nodes, rebalances data as the cluster changes, and keeps metadata available through node failures.',
    problem:
      'A single-server video host cannot scale storage or survive failures, and naive sharding moves too much data when nodes join or leave.',
    approach:
      'Built a Go web server and independent gRPC storage nodes, placed files on a SHA-256 consistent-hash ring with virtual nodes, transcoded uploads to 360p/720p MPEG-DASH with FFmpeg, and backed metadata with SQLite or a three-member etcd cluster using Raft. An admin CLI adds and removes nodes and migrates affected files with checksum verification.',
    impact:
      'Delivered a cluster that scales up and down without losing data and keeps serving metadata through a leader failure, verified by unit, integration, race, and end-to-end tests in CI.',
    bullets: [
      'Distributed video segments across storage nodes with SHA-256 consistent hashing, verifying placement of 15/15 files.',
      'Migrated only affected files on node addition and removal, with SHA-256 checksums and playback verified after migration.',
      'Kept metadata operations running through an etcd leader failure using Raft consensus, and failed safely on quorum loss.',
      'Built adaptive MPEG-DASH streaming (360p/720p with audio) using FFmpeg and dash.js.',
    ],
    tech: ['Go', 'gRPC', 'Protocol Buffers', 'etcd', 'SQLite', 'FFmpeg', 'Docker'],
    category: 'Distributed Systems',
    featured: true,
    links: [{ label: 'Design Doc', url: gh('Shreyasi08/TritonTube/blob/main/DESIGN.md') }],
    relatedSlugs: ['voice-inference-lab', 'netflix-content-analytics'],
  },
  {
    slug: 'adlift-causal-ads',
    title: 'adlift — Causal Impact of AI Video Ads',
    repoUrl: gh('Shreyasi08/adlift-causal-ads'),
    shortDescription:
      'Experimentation and causal-inference project measuring AI-generated video ad creatives with A/B tests, uplift modeling, and geo-rollout analysis. In progress.',
    projectSummary:
      'An end-to-end measurement story for a fictional ad platform deciding whether to launch AI-generated video creatives: experiment design, A/B testing, uplift modeling, and non-randomized causal inference, with every estimator validated against simulated ground truth.',
    problem:
      'Launch decisions for ad products need trustworthy effect estimates, but real platform data has no ground truth to check whether an estimator is actually right.',
    approach:
      'Simulates viewer, advertiser, and geo-rollout data with known treatment effects, then applies A/B testing, novelty and fatigue analysis, uplift and heterogeneous-effect models (EconML, CausalML, scikit-uplift), and DiD, synthetic control, and CausalImpact — plus the public Criteo Uplift dataset as a real-data case study. The platform and product are fictional; no Google or YouTube data is used.',
    impact:
      'Designed so every method is scored against ground truth before it informs a launch decision memo. (In progress: project setup complete.)',
    bullets: [
      'Designing a simulator with known ground truth so A/B, uplift, and causal estimators can be validated before use.',
      'Planning uplift modeling on simulated data and the real Criteo Uplift dataset with Qini and AUUC evaluation.',
      'Planning geo-rollout analysis with difference-in-differences, synthetic control, and CausalImpact.',
    ],
    tech: ['Python', 'EconML', 'CausalML', 'scikit-uplift', 'LightGBM', 'statsmodels'],
    category: 'Experimentation / Causal Inference',
    featured: false,
    links: [{ label: 'PRD', url: gh('Shreyasi08/adlift-causal-ads/blob/main/PRD.md') }],
    relatedSlugs: ['netflix-content-analytics'],
  },
  {
    slug: 'lakebase-ai-support-app',
    title: 'Lakebase-Powered AI Support App',
    repoUrl: gh('Shreyasi08/ticketing-app'),
    shortDescription:
      'Support-ticketing web app deployed as a Databricks App, storing live ticket state in Lakebase (Databricks-managed Postgres).',
    projectSummary:
      'A ticketing application deployed on Databricks Apps that uses Lakebase for row-level, transactional application state rather than batch analytics tables.',
    problem:
      'Support tickets need fast individual inserts and updates, which analytics tables optimized for large batch queries handle poorly.',
    approach:
      'Built a Python web app with HTML templates and a SQL schema, deployed it as a Databricks App, and connected it to Lakebase through an OAuth service role configured in app.yaml.',
    impact:
      'Deployed a working app backed by an operational Postgres store inside the Databricks platform.',
    bullets: [
      'Built and deployed a support-ticketing app on Databricks Apps backed by Lakebase.',
      'Configured OAuth service-role access between the Databricks App and Lakebase.',
    ],
    tech: ['Python', 'Databricks', 'Lakebase', 'PostgreSQL', 'SQL'],
    category: 'Data Engineering',
    featured: false,
    links: [],
    relatedSlugs: ['lakebase-api-sync-app'],
  },
  {
    slug: 'lakebase-api-sync-app',
    title: 'API → Lakebase Sync App',
    repoUrl: gh('Shreyasi08/databricks-lakebase-app-day-1'),
    shortDescription:
      'Databricks App that syncs a large paginated API dataset into Lakebase in batches and serves it through a small Flask API.',
    projectSummary:
      'A Databricks App that pulls a large paginated dataset from the Massive API, writes it into Lakebase in batches, and exposes endpoints to trigger syncs and read records.',
    problem:
      'Pulling large paginated API datasets into an operational database needs batching, secure secret handling, and a simple way to trigger and inspect syncs.',
    approach:
      'Wrote a paginated API client as a generator, batch-loaded records into Lakebase with psycopg2 and SQLAlchemy, stored credentials in Databricks secret scopes, and exposed /healthz, /records, and /sync endpoints with Flask.',
    impact:
      'Provides a repeatable pattern for syncing external API data into Databricks-managed Postgres without hard-coded secrets.',
    bullets: [
      'Built batched sync of a paginated API dataset into Lakebase using psycopg2 and SQLAlchemy.',
      'Kept API keys and database URLs out of code using Databricks secret scopes.',
      'Exposed health, read, and sync endpoints through a Flask API deployed as a Databricks App.',
    ],
    tech: ['Python', 'Flask', 'Databricks', 'Lakebase', 'PostgreSQL', 'SQLAlchemy'],
    category: 'Data Engineering',
    featured: false,
    links: [],
    relatedSlugs: ['lakebase-ai-support-app', 'netflix-content-analytics'],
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
