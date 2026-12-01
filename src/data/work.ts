export type WorkEntry = {
  company: string;
  role: string;
  dates: string;
  location: string;
  summary: string;
  bullets: string[];
  skills: string[];
  links?: Array<{
    label: string;
    url: string;
  }>;
};

export const workEntries: WorkEntry[] = [
  {
    company: 'UC San Diego',
    role: 'Research Assistant',
    dates: 'Jan 2026 – Present',
    location: 'San Diego, CA',
    summary:
      'Multimodal physiological signal analysis for meditation-state classification using deep convolutional models.',
    bullets: [
      'Building multimodal deep learning pipelines over physiological signals to classify meditation states.',
      'Training and evaluating CNN and ResNet-18 architectures on multimodal physiological inputs.',
    ],
    skills: ['PyTorch', 'CNNs', 'ResNet-18', 'Python'],
  },
  {
    company: 'CIVIC',
    role: 'AI/ML Intern',
    dates: 'Aug 2025 – Oct 2025',
    location: 'Remote',
    summary:
      'Built and evaluated a production RAG pipeline, adding automated evaluation and tracing to raise answer groundedness.',
    bullets: [
      'Built a production RAG pipeline deployed with Docker and Weaviate, improving groundedness by 31%.',
      'Built RAG evaluation workflows with RAGAS to measure and improve groundedness, relevance, and retrieval quality.',
      'Integrated LangSmith tracing and automated evaluation scripts, increasing evaluation throughput and reducing manual testing.',
    ],
    skills: ['RAG', 'RAGAS', 'LangSmith', 'LangChain', 'Weaviate', 'Docker', 'Python'],
  },
  {
    company: 'UC San Diego',
    role: 'Research Assistant, NLP',
    dates: 'Jun 2025 – Sep 2025',
    location: 'San Diego, CA',
    summary:
      'Ran large-scale document-level relation extraction experiments with transformer encoders.',
    bullets: [
      'Ran large-scale document-level relation extraction experiments using the DREEAM model with RoBERTa.',
      'Improved reproducibility and evaluation consistency across supervised NLP tasks.',
    ],
    skills: ['NLP', 'PyTorch', 'Hugging Face', 'RoBERTa', 'DREEAM'],
  },
  {
    company: 'Deloitte',
    role: 'Data Analyst',
    dates: 'Jul 2021 – Jun 2024',
    location: 'Hyderabad, India',
    summary:
      'Shipped predictive models, MLOps pipelines, and SQL tooling for healthcare analytics, with work adopted across multiple teams.',
    bullets: [
      'Improved cancer-stage prediction accuracy by 18% by building XGBoost models tuned with GridSearchCV.',
      'Cut model deployment time by 85% (3 weeks to 3 days) by building end-to-end ML pipelines with the MLOps team.',
      'Supported a 22% improvement in data-driven decisions using exploratory analysis and hypothesis matrices.',
      'Sped up SQL queries by 65% and created stored procedures adopted by 6+ teams.',
    ],
    skills: ['XGBoost', 'Python', 'SQL', 'PostgreSQL', 'Scikit-learn', 'Pandas'],
  },
  {
    company: 'SAIL',
    role: 'Data Intern',
    dates: 'Dec 2019 – Jan 2020',
    location: 'Durgapur, India',
    summary:
      'Co-built a hybrid neural network and XGBoost model for blast-furnace parameter prediction.',
    bullets: [
      'Co-built a hybrid neural network and XGBoost model for blast-furnace parameters, saving an estimated $200K annually.',
      'Reached R² = 0.99, MAE = 0.86, and RMSE = 0.92, outperforming CFD-based approaches.',
    ],
    skills: ['XGBoost', 'TensorFlow', 'Python'],
  },
];
