import {
  Database, Cpu, Code2, Home, User, Briefcase, FolderGit2, Brain, Award, Mail, BookOpen,
} from 'lucide-react';
import profilePhoto from './assets/photo.jpg';

// All portfolio content lives here so it can be updated without touching layout code.

export const personalInfo = {
  name: 'Remy Dukundane',
  initials: 'RD',
  email: 'dukundaneremy2001@gmail.com',
  phone: '+250 789 615 560',
  phoneHref: 'tel:+250789615560',
  location: 'Kigali, Rwanda',
  linkedin: 'https://www.linkedin.com/in/dukundane-remy-083157240/',
  github: 'https://github.com/remy000',
  // To use a newer CV, put the PDF in the public/ folder and change this path.
  cv: '/Remy_Dukundane_CV_DataScientist.pdf',
  photo: profilePhoto,
  titles: ['Data Scientist', 'Data Analyst', 'Data Engineer', 'Software Engineer', 'Machine Learning Engineer'],
  summary:
    'Data Scientist, Machine Learning and Software Engineer with experience in predictive modelling, ETL/ELT pipelines, database design and LLM applications. I build reliable, scalable software and turn data into insights that solve complex real-world problems.',
};

// Each item is one tab; only the active tab's section is shown.
export const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'publications', label: 'Publications', icon: BookOpen },
  { id: 'skills', label: 'Skills', icon: Brain },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export const expertise = [
  {
    title: 'Data Science & Analytics',
    icon: Database,
    description:
      'Real data is usually messy. I clean it, analyse it and turn what I find into clear reports and visuals that people can use to make decisions. I also build machine learning models, both supervised and unsupervised, and use deep learning when the problem calls for it.',
    tags: ['Data Cleaning', 'Analysis', 'Reporting', 'Visualization', 'Supervised & Unsupervised ML'],
  },
  {
    title: 'Machine Learning & AI',
    icon: Cpu,
    description:
      'I build and train deep learning models for images, text and speech. I also build LLM applications and chatbots, connect them to the right data, and deploy them so people can actually use them.',
    tags: ['Deep Learning', 'LLMs', 'Chatbots', 'RAG', 'Model Deployment'],
  },
  {
    title: 'Software & Data Engineering',
    icon: Code2,
    description:
      'I develop software applications and APIs, then test and deploy them. On the data side, I build ETL/ELT pipelines that pull data from different sources, clean it and load it where it is needed.',
    tags: ['Web Applications', 'APIs', 'Deployment', 'ETL / ELT Pipelines', 'Databases'],
  },
];

export const experience = [
  {
    role: 'Data Analyst',
    company: 'GanzAfrica',
    location: 'Rwanda',
    period: 'Jul 2026 – Present',
    current: true,
    points: [
      'Build and maintain baseline datasets and the SQL behind them, applying data governance and QA standards so every reported figure traces back to source.',
      'Develop ETL routines in SQL and Python (Pandas) that consolidate data from multiple institutional sources into analysis-ready tables, with completeness and referential-integrity checks.',
      'Design KPI frameworks, benchmarking methodologies and composite indices to measure performance over time.',
      'Build interactive dashboards with Python and Dash, integrated with GIS maps, refreshed on a defined reporting cycle, and present evidence briefs to programme and management stakeholders.',
    ],
    tags: ['SQL', 'Python', 'Pandas', 'Dash', 'GIS', 'Data Governance'],
  },
  {
    role: 'AI Engineer Intern',
    company: 'Mindora Health',
    location: 'Rwanda',
    period: 'Jun 2026 – Aug 2026',
    points: [
      'Designed and shipped a three-model "LLM Council" safety architecture: one model classifies risk, one generates the reply and one validates every response before delivery.',
      'Expanded crisis detection from 1 to 5 categories, with escalation to localized referral resources and automatic alerts to the patient\'s therapist.',
      'Diagnosed a silent retrieval gap in a RAG pipeline (Qdrant) with a category-level relevance evaluation, then tuned retrieval without regressing accuracy.',
      'Deployed a FastAPI backend to production on Railway with PostgreSQL, and built a JWT-based single sign-on integration for an external web app.',
      'Authored full API documentation and a partner integration guide, unblocking a mobile team and an external web-integration team.',
    ],
    tags: ['LLMs', 'RAG', 'Qdrant', 'FastAPI', 'PostgreSQL', 'JWT / SSO'],
  },
  {
    role: 'Data Scientist Consultant',
    company: 'ESRI Rwanda',
    location: 'Rwanda',
    period: 'Feb 2026 – Jun 2026',
    points: [
      'Assessed the economic impact of District Land Use Master Plans on property values, investment activity and land market behaviour across Rwandan cities.',
      'Analysed 100,000+ land transaction and building permit records from the LAIS and BPMIS production databases.',
      'Built a repeatable Python ETL workflow (Pandas, NumPy, Statsmodels) joining multi-source data on parcel IDs and administrative boundaries.',
      'Implemented econometric regression models controlling for district effects, inflation and time trends, and anomaly indicators to flag speculative behaviour.',
      'Produced policy-ready visualisations informing land governance aligned with Vision 2050 and NST2.',
    ],
    tags: ['Econometrics', 'Statsmodels', 'Spatial Analysis', 'ETL', 'Anomaly Detection'],
  },
  {
    role: 'Research Assistant',
    company: 'Carnegie Mellon University Africa',
    location: 'Kigali, Rwanda',
    period: 'Sep 2025 – Jun 2026',
    subtitle: 'Vision Transformers and Demographic Bias in Biometric Face Attack Detection',
    points: [
      'Developed a Vision Transformer face presentation attack detection system and evaluated demographic bias across African, East Asian and Caucasian groups.',
      'Implemented an ethnicity-aware preprocessing pipeline (CLAHE, gamma correction, quality filtering) to improve fairness.',
      'Built a full PyTorch training pipeline with subject-level splitting to prevent data leakage, fine-tuning and fairness benchmarking.',
      'Evaluated models with PAD security metrics (APCER, BPCER, ACER, EER) and reported fairness comparisons across groups.',
    ],
    tags: ['Vision Transformers', 'PyTorch', 'Fairness', 'Biometrics'],
  },
  {
    role: 'Machine Learning Engineer',
    company: 'GlobeDock Academy',
    location: 'Ethiopia',
    period: 'May 2025 – Aug 2025',
    points: [
      'Analysed and cleaned learner data with Pandas and NumPy, automating data preparation that was previously done by hand.',
      'Collaborated with the engineering team to build a personalised course recommendation system.',
      'Developed and deployed APIs serving the recommendation models, with automated tests for responses and data integrity.',
    ],
    tags: ['Recommender Systems', 'Pandas', 'APIs', 'Testing'],
  },
  {
    role: 'Software Engineer',
    company: 'Rwanda Revenue Authority',
    location: 'Kigali, Rwanda',
    period: 'Jan 2024 – Jun 2024',
    points: [
      'Developed backend APIs for the online EBM Application Portal used by taxpayers, reducing manual processing time.',
      'Optimised database schemas and SQL queries, improving query response times by over 20% through indexing, query rewriting and normalisation.',
      'Built a dashboard tracking EBM machine applications (SQL, Pandas), giving the business unit daily visibility on volumes and backlogs.',
      'Supported the data layer of a live enterprise application, troubleshooting incidents with frontend developers and business users.',
    ],
    tags: ['Backend APIs', 'SQL', 'Database Design', 'Pandas'],
  },
];

export const projects = [
  {
    title: 'Mobile Money Fraud Detection',
    category: 'Machine Learning · Fintech',
    description:
      'End-to-end fraud detection on 6.36M PaySim transactions (0.13% fraud). Cost-sensitive XGBoost with engineered balance-reconciliation features, SHAP explainability and NetworkX fraud-ring analysis.',
    highlight: '99.70% recall · 99.82% precision',
    tags: ['XGBoost', 'SHAP', 'NetworkX', 'Scikit-learn'],
  },
  {
    title: 'Rwanda Health Facility Accessibility',
    category: 'Geospatial · Public Health',
    description:
      'Integrated 1,382 health facilities with WorldPop rasters across 30 districts, built a road-network walking-time model and a district vulnerability score, delivered as a Plotly dashboard and Folium map.',
    highlight: '14× gap in walking time across districts',
    tags: ['GeoPandas', 'Rasterio', 'NetworkX', 'Plotly', 'Folium'],
  },
  {
    title: 'AI Fitness & Nutrition Chatbot',
    category: 'LLM · RAG',
    description:
      'Assistant giving personalised health advice, combining Chroma DB document retrieval with GPT-4o-mini for contextual responses.',
    tags: ['RAG', 'LangChain', 'Chroma DB', 'FastAPI', 'React'],
  },
  {
    title: 'Construction Safety Object Detection',
    category: 'Computer Vision',
    description:
      'YOLO-based model detecting construction-site safety equipment (vests, helmets) and personnel from images.',
    tags: ['PyTorch', 'YOLO', 'Object Detection'],
  },
  {
    title: 'Facial Emotion Recognition',
    category: 'Computer Vision',
    description:
      'Recognizes emotions from facial images by fine-tuning ResNet and EfficientNet architectures.',
    tags: ['PyTorch', 'ResNet', 'EfficientNet'],
  },
  {
    title: 'Image Captioning Model',
    category: 'Deep Learning · Vision + Language',
    description:
      'Encoder–decoder model pairing a CNN encoder with an LSTM decoder to generate natural-language image captions.',
    tags: ['PyTorch', 'CNN', 'LSTM'],
  },
  {
    title: 'Potato Disease Classification',
    category: 'Computer Vision · Agriculture',
    description:
      'CNN image classifier built with TensorFlow that detects potato leaf diseases from leaf images.',
    tags: ['TensorFlow', 'CNN', 'Python'],
  },
  {
    title: 'Patient Management System',
    category: 'Full-Stack · Healthcare',
    description:
      'Secure patient records system for Adventist Dental Clinic with role-based access, indexing and query optimisation, and tests for database operations.',
    tags: ['Java', 'Spring Boot', 'React', 'SQL'],
  },
];

export const publications = [
  {
    title:
      'FWDNNet: Cross-Heterogeneous Encoder Fusion via Feature-Level TensorDot Operations for Land-Cover Mapping',
    venue: 'IEEE Transactions on Geoscience and Remote Sensing',
    details: 'vol. 64, 2026',
    authors: 'B. Mwubahimana, Y. Jianguo, D. Miao, et al., including R. Dukundane',
    doi: '10.1109/TGRS.2026.3652451',
    summary:
      'An AI model that turns high-resolution satellite and aerial imagery into land-cover maps by fusing an encoder strong on local detail with one strong on global context. Tested on Dubai, Nyagatare (Rwanda) and Oklahoma, it was more accurate and about 21% faster than standard approaches, and generalised to unseen regions.',
    contribution: 'Contributed to the methodology design and optimised the model code.',
  },
  {
    title:
      'TagParaFormer: Cross-Hybrid Attention Learning Framework for Topology-Aware Road Network Extraction From Remote Sensing Imagery',
    venue: 'IEEE Transactions on Geoscience and Remote Sensing',
    details: 'vol. 64, 2026',
    authors: 'B. Mwubahimana, D. Miao, Y. Jianguo, L. Ma, R. Dukundane, X. Huang, S. K. Roy, R. Wang',
    doi: '10.1109/TGRS.2026.3707401',
    summary:
      'A model that extracts road networks from satellite images while keeping them connected at junctions and through occlusions like trees and shadows. Across four international benchmarks it produced far fewer broken road segments than existing methods with a smaller, lighter model.',
    contribution: 'Contributed to the methodology design and optimised the model code.',
  },
  {
    title:
      'Fairness Under Distribution Shift in Face Presentation Attack Detection: A Cross-Dataset and Ablation-Based Analysis',
    venue: 'IEEE Access',
    details: 'vol. 14, 2026',
    authors: 'N. L. Ntung, F. Tuyisenge, R. Dukundane, E. Iduh, J. D. Ndibwile',
    doi: '10.1109/ACCESS.2026.3738476',
    summary:
      'Tests whether fairness results for face anti-spoofing systems hold across datasets and repeated training runs. Detection stayed stable, but the gap between best- and worst-served groups averaged about 31 percentage points and varied widely between runs, so fairness claims need multi-run, multi-dataset validation.',
    contribution:
      'Ran the machine learning experiments: wrote the training and evaluation code, trained models across datasets and repeated runs, and prepared the reported results.',
  },
];

export const skills = {
  'Programming Languages': ['Python', 'Java', 'SQL', 'JavaScript', 'TypeScript', 'Bash'],
  'Databases & SQL': ['PostgreSQL', 'MySQL', 'SQL Server', 'Window Functions & CTEs', 'Query Tuning & Indexing', 'Schema Design'],
  'Data Engineering & ETL': ['ETL / ELT Pipelines', 'Pandas', 'Databricks', 'Data Warehousing', 'Star Schema', 'Data Quality'],
  'Machine Learning & Deep Learning': ['Scikit-learn', 'PyTorch', 'TensorFlow', 'XGBoost', 'SHAP', 'CNNs', 'RNNs / LSTMs', 'Transformers', 'GANs'],
  'Data Analysis & Visualisation': ['Econometrics', 'GeoPandas', 'Rasterio', 'GIS', 'Dash', 'Plotly', 'Matplotlib', 'Seaborn', 'Folium'],
  'LLM & AI Engineering': ['RAG', 'Qdrant', 'Chroma DB', 'LangChain', 'Groq', 'OpenAI APIs', 'Prompt Engineering', 'AI Guardrails'],
  'Cloud, Frameworks & Tools': ['AWS','Google Cloud', 'Docker', 'Railway', 'Git', 'FastAPI', 'Spring Boot', 'React', 'JUnit', 'Jupyter'],
};

export const education = [
  {
    degree: 'Master of Science in Information Technology',
    institution: 'Carnegie Mellon University Africa',
    period: 'Aug 2024 – May 2026',
    details: 'Specialization in Applied Machine Learning & Data Science',
  },
  {
    degree: 'Bachelor of Science in Information Technology',
    institution: 'Adventist University of Central Africa (AUCA)',
    period: 'May 2021 – Nov 2024',
    details: 'Specialization in Software Engineering',
  },
];

export const certificates = [
  {
    title: 'Deep Learning for Computer Vision',
    issuer: 'WorldQuant University',
    year: '2025',
    link: 'https://www.credly.com/badges/83071f9f-ad00-4523-a030-2cc92cf63eb8/public_url',
  },
  {
    title: 'Optimizing Machine Learning Models in Python',
    issuer: 'Dataquest',
    year: '2025',
    link: 'https://app.dataquest.io/view_cert/OMWVFQNTSY6O6GC367S1',
  },
  {
    title: 'Working with Data Sources Using SQL',
    issuer: 'Dataquest',
    year: '2025',
    link: 'https://app.dataquest.io/view_cert/HRVBOINLX2E9AS60GI4E',
  },
  {
    title: 'Data Analysis and Visualization',
    issuer: 'Dataquest',
    year: '2025',
    link: 'https://app.dataquest.io/view_cert/75N593CIUIRTQ2XMT556',
  },
  {
    title: 'Advanced Data Cleaning',
    issuer: 'Dataquest',
    year: '2025',
    link: 'https://app.dataquest.io/view_cert/XR67M827R49H4LRPZFBA',
  },
  {
    title: 'Deep Learning in TensorFlow',
    issuer: 'Dataquest',
    year: '2024',
    link: 'https://app.dataquest.io/view_cert/F59GVXGPBOCHMKOJEXCU',
  },
  {
    title: 'Introduction to Data Science',
    issuer: 'Cisco Networking Academy',
    year: '2024',
    link: 'https://www.credly.com/badges/033ab955-deaa-428f-8b63-edd035f79dc6',
  },
  {
    title: 'Applied Data Science',
    issuer: 'WorldQuant University',
    year: '2023',
    link: 'https://www.credly.com/badges/3b452aa6-e1a8-4e54-8af6-3a1a3cb07a64/linked_in_profile',
  },
];
