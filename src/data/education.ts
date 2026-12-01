export type CourseworkTheme = {
  title: string;
  courses: string[];
};

export type EducationEntry = {
  institution: string;
  institutionLabel: string;
  credential: string;
  program: string;
  location: string;
  dates: string;
  summary: string;
  highlights: string[];
  courseworkByTheme: CourseworkTheme[];
  gpa?: string;
};

export const educationEntries: EducationEntry[] = [
  {
    institution: 'University of California, San Diego',
    institutionLabel: 'UC San Diego',
    credential: 'Master of Science',
    program: 'Data Science',
    location: 'San Diego, CA',
    dates: 'Sep 2024 – Mar 2026',
    summary:
      'Graduate training in machine learning systems, data management, and safety in generative AI, alongside research in NLP and multimodal deep learning.',
    highlights: [
      'Research assistant work in document-level relation extraction and multimodal physiological signal classification.',
      'Course projects spanning graph databases, ubiquitous computing, and analytics engineering.',
    ],
    courseworkByTheme: [
      {
        title: 'AI / ML',
        courses: ['ML Systems', 'Safety in Generative AI', 'Ubiquitous Computing'],
      },
      {
        title: 'Data Systems',
        courses: ['Data Management for Data Science'],
      },
      {
        title: 'Mathematics',
        courses: ['Linear Algebra', 'Probability'],
      },
    ],
  },
  {
    institution: 'Vellore Institute of Technology',
    institutionLabel: 'VIT',
    credential: 'B.Tech',
    program: 'Electronics & Telecommunication Engineering',
    location: 'Vellore, India',
    dates: 'Jul 2017 – Jun 2021',
    summary:
      'Engineering degree with a computing focus across data structures, NLP, probability, and data analytics.',
    highlights: [
      'Data internship at SAIL building hybrid neural network and XGBoost models for industrial process prediction.',
    ],
    courseworkByTheme: [
      {
        title: 'Computing',
        courses: ['Data Structures', 'Natural Language Processing', 'Data Analytics'],
      },
      {
        title: 'Mathematics',
        courses: ['Probability'],
      },
    ],
  },
];
