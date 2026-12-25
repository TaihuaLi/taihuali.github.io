export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface PublicationItem {
  year: string;
  type: 'blog' | 'paper';
  title: string;
  authorsHtml: string;
  venue: string;
  url: string;
  linkLabel: string;
}

export interface EducationItem {
  credential: string;
  honors?: string;
  institution: string;
  detail?: string;
  certificateUrl?: string;
}

export const industryExperience: ExperienceItem[] = [
  {
    role: 'AI Outcome Customer Engineer',
    organization: 'Google Cloud',
    location: 'Chicago, IL',
    period: 'Jan 2026 – Present',
    bullets: [
      'Advise C-suite stakeholders on technical discovery, architectural blockers, and cloud-native AI strategy across enterprise transformations.',
      'Design and deliver end-to-end AI/ML and agentic solutions using Gemini Enterprise, Agent Platform, and BigQuery through production-oriented Proofs of Concept.',
      'Guide enterprise customers in productionizing agentic AI with AIOps best practices: scalable data pipelines, agent monitoring, and cost-optimized TPU/GPU infrastructure.',
    ],
  },
  {
    role: 'Solution Director, AI/ML',
    organization: 'Turnberry Solutions',
    location: 'Chicago, IL',
    period: 'Sep 2024 – Jan 2026',
    bullets: [
      'Jumpstarted and led the AI/ML consulting practice within the AI, Data & Insights division — defining scoping, solution delivery standards, and roadmap adoption.',
      'Advised Fortune 500 enterprises across healthcare, financial services, and insurance on AI/ML and GenAI adoption for business operations and research.',
      'Recruited data scientists and engineers delivering multi-cloud AI/ML solutions across AWS, GCP, Azure, and NVIDIA ecosystems.',
    ],
  },
  {
    role: 'Senior Manager, Modeling',
    organization: 'Discover Financial Services (DFS)',
    location: 'Riverwoods, IL',
    period: 'Apr 2023 – Sep 2024',
    bullets: [
      'Led a portfolio modeling team researching marketing optimization and long-horizon credit risk models across card products, rewards calendars, and balance transfers.',
      'Partnered with Product, Data, Technology, Finance, and Legal to translate causal modeling and mathematical optimization into measurable customer and portfolio outcomes.',
      'Directed model validation and examination alongside Model Risk Management, Compliance, and Internal Audit to uphold regulatory standards.',
    ],
  },
  {
    role: 'Senior Data Scientist (Team Lead) & Data Scientist',
    organization: 'Amazon Web Services (AWS)',
    location: 'Chicago, IL',
    period: 'Oct 2019 – Apr 2023',
    bullets: [
      'Led cross-functional teams of data scientists and engineers delivering end-to-end cloud AI/ML, data lakes, and MLOps architectures across sports, media, financial services, healthcare, and consulting.',
      'Architected flagship production launches (anonymized): real-time sports telematics analytics, large-scale streaming recommender systems, 340-camera stadium CV compliance, high-volume proxy NLP, clinical trial eCOA document AI, and enterprise cloud MLOps.',
      'Collaborated with AWS product and marketing teams to commercialize reusable solutions into Amazon SageMaker JumpStart, Amazon Personalize, and Amazon Rekognition PPE Detection.',
    ],
  },
  {
    role: 'Data Scientist II',
    organization: 'CCC Intelligent Solutions',
    location: 'Chicago, IL',
    period: 'Jun 2017 – Oct 2019',
    bullets: [
      'Built and commercialized Predictive Method of Inspection (FNOL total-loss prediction), reducing false positive rates from 18% to 10% across a product processing 12M+ auto claims annually.',
      'Improved real-time damaged-parts prediction for Smart Estimate (60% estimate-writing efficiency improvement) and vehicle landmark alignment for patented damage heatmap technology (US Patent #9,886,771).',
      'Architected an enterprise AWS data lake and automated ML training/deployment pipelines (Python, Spark, Airflow, Luigi, Kafka, Docker) wrangling 10TB+ monthly.',
    ],
  },
  {
    role: 'Lead Data Science Instructor (Part-Time)',
    organization: 'General Assembly',
    location: 'Chicago, IL',
    period: 'Apr 2019 – Jun 2019',
    bullets: [
      'Led the 3-month Data Science Bootcamp cohort covering end-to-end data science workflow, Python, statistics, linear algebra, machine learning, and NLP.',
    ],
  },
];

export const academiaExperience: ExperienceItem[] = [
  {
    role: 'Informatics Researcher',
    organization: 'Yale University School of Medicine',
    location: 'New Haven, CT',
    period: 'Mar 2017 – Sep 2018',
    bullets: [
      'Built clinical machine learning models for coronary microvascular dysfunction classification from electronic health records (EHR).',
      'Developed NLP and machine learning pipelines for suicide risk factor detection from social media data, resulting in three peer-reviewed IEEE publications.',
    ],
  },
  {
    role: 'Data Scientist & Graduate Assistant',
    organization: 'Digital Youth Network / DePaul University',
    location: 'Chicago, IL',
    period: 'Dec 2015 – Jun 2017',
    bullets: [
      'Designed and implemented a multi-stakeholder recommender system for STEM interest cultivation, increasing monthly online community engagement by 30%.',
      'Co-authored three peer-reviewed papers on youth learning analytics and served as a teaching assistant for Python Programming and Algebra.',
    ],
  },
];

export const publications: PublicationItem[] = [
  {
    year: '2022',
    type: 'blog',
    title: 'New features for Amazon SageMaker Pipelines and the Amazon SageMaker SDK',
    authorsHtml: 'Jerry Peng, Gayatri Ghanakota, <span class="author-me">Taihua Li</span>, Dewen Qi, and Rupinder Grewal',
    venue: 'AWS Machine Learning Blog',
    url: 'https://aws.amazon.com/blogs/machine-learning/new-features-for-amazon-sagemaker-pipelines-and-the-amazon-sagemaker-sdk/',
    linkLabel: 'AWS Blog',
  },
  {
    year: '2021',
    type: 'blog',
    title: 'Accelerating the deployment of PPE detection solution to comply with safety guidelines',
    authorsHtml: 'Pranati Sahu, Surya Dulla, Jin Fei, Han Man, Kareem Williams, <span class="author-me">Taihua Li</span>, and Rohit Rangnekar',
    venue: 'AWS Machine Learning Blog',
    url: 'https://aws.amazon.com/blogs/machine-learning/accelerating-the-deployment-of-ppe-detection-solution-to-comply-with-safety-guidelines/',
    linkLabel: 'AWS Blog',
  },
  {
    year: '2020',
    type: 'blog',
    title: 'Building a customized recommender system in Amazon SageMaker',
    authorsHtml: '<span class="author-me">Taihua Li</span>',
    venue: 'AWS Machine Learning Blog (also published in AWS China Blog)',
    url: 'https://aws.amazon.com/blogs/machine-learning/building-a-customized-recommender-system-in-amazon-sagemaker/',
    linkLabel: 'AWS Blog',
  },
  {
    year: '2019',
    type: 'paper',
    title: 'Using Machine Learning Algorithms to Detect Suicide Risk Factors on Twitter',
    authorsHtml: 'Samah Fodeh, <span class="author-me">Taihua Li</span>, Kevin Menczynski, Tedd Burgette, Andrew Harris, Georgeta Ilita, Satyan Rao, Jonathan Gemmell, and Daniela Raicu',
    venue: 'IEEE International Conference on Data Mining Workshops (ICDMW), pp. 941–948',
    url: 'https://ieeexplore.ieee.org/abstract/document/8955490',
    linkLabel: 'IEEE Xplore',
  },
  {
    year: '2019',
    type: 'paper',
    title: 'Classification of Patients with Coronary Microvascular Dysfunction',
    authorsHtml: 'Samah Fodeh, <span class="author-me">Taihua Li</span>, Haya Jarad, and Basmah Safdar',
    venue: 'IEEE/ACM Transactions on Computational Biology and Bioinformatics',
    url: 'https://ieeexplore.ieee.org/document/8704869',
    linkLabel: 'IEEE Xplore',
  },
  {
    year: '2018',
    type: 'paper',
    title: 'Identifying Patients with Coronary Microvascular Dysfunction using Machine Learning',
    authorsHtml: 'Samah Fodeh, <span class="author-me">Taihua Li</span>, Haya Jarad, and Basmah Safdar',
    venue: 'IEEE International Conference on Data Mining Workshops (ICDMW), pp. 715–721',
    url: 'https://ieeexplore.ieee.org/abstract/document/8637572',
    linkLabel: 'IEEE Xplore',
  },
  {
    year: '2017',
    type: 'paper',
    title: 'Revealing Interaction Patterns Among Youth in an Online Social Learning Network Using Markov Chain Principles',
    authorsHtml: 'Sarah Bishara, Jennifer Baltes, Taha Hamid, <span class="author-me">Taihua Li</span>, Denise C. Nacu, Caitlin K. Martin, Jonathan Gemmell, Chris MacArthur, Daniela Raicu, and Nichole Pinkard',
    venue: 'International Society of the Learning Sciences (ISLS)',
    url: 'https://repository.isls.org/handle/1/246',
    linkLabel: 'ISLS Repository',
  },
  {
    year: '2016',
    type: 'paper',
    title: 'Helping educators leverage youth interest in STEM out-of-school programs',
    authorsHtml: 'Denise C. Nacu, Caitlin K. Martin, Nichole Pinkard, Taha Hamid, <span class="author-me">Taihua Li</span>, Daniela Stan Raicu, and Jonathan Gemmell',
    venue: 'IEEE Research on Equity and Sustained Participation in Engineering, Computing, and Technology (RESPECT), p. 1',
    url: 'https://ieeexplore.ieee.org/abstract/document/7836178',
    linkLabel: 'IEEE Xplore',
  },
  {
    year: '2016',
    type: 'paper',
    title: 'Recommender system to support brokering of youth learning opportunities',
    authorsHtml: 'Taha Hamid, Denise C. Nacu, <span class="author-me">Taihua Li</span>, Jonathan Gemmell, Daniela Stan Raicu, Caitlin K. Martin, Michael Schutzenhofer, and Nichole Pinkard',
    venue: 'IEEE/WIC/ACM International Conference on Web Intelligence Workshops (WIW), pp. 64–65',
    url: 'https://ieeexplore.ieee.org/document/7814479',
    linkLabel: 'IEEE Xplore',
  },
];

export const education: EducationItem[] = [
  {
    credential: 'M.S. in Predictive Analytics',
    honors: 'With Honor · GPA 4.00 / 4.00',
    institution: 'DePaul University · Chicago, IL',
    detail: 'June 2017',
  },
  {
    credential: 'B.A. in Economics & B.A. in Business Management',
    honors: 'Magna Cum Laude',
    institution: 'Ripon College · Ripon, WI',
    detail: 'May 2015',
  },
  {
    credential: 'Credential of Readiness (CORe)',
    honors: 'Pass With Honors',
    institution: 'Harvard Business School Online',
    certificateUrl: '/docs/CORe.pdf',
  },
  {
    credential: 'Deep Learning Specialization',
    institution: 'DeepLearning.AI',
    certificateUrl: '/docs/deep_learning_specialization.pdf',
  },
];
