// Portfolio data and constants

/** Single canonical base URL for SEO, Open Graph, and JSON-LD. Set via VITE_SITE_URL or fallback. */
export const SITE_BASE_URL =
  (typeof import.meta !== 'undefined' &&
    import.meta.env?.VITE_SITE_URL?.replace?.(/\/$/, '')) ||
  'https://denismwanzia.netlify.app';

export const PERSONAL_INFO = {
  name: 'Denis Mwanzia',
  title: 'Full-Stack Developer & IT Specialist',
  email: 'denismunyoki5657@gmail.com',
  phone: '+254110433220',
  location: 'Nairobi, Kenya',
  resumeUrl: '/assets/resume.pdf',
  aboutImage: '/assets/about.PNG',
};

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/denis-mwanzia',
  github: 'https://github.com/Denis-Mwanzia',
};

export const PROJECTS_DATA = [
  {
    id: 'fullstack3',
    title: 'Kitui Reforest AI',
    category: 'fullstack',
    featured: true,
    lede: 'Species recommendations and a live map for restoring Kitui County.',
    description:
      'Built for the Land ReGen Hackathon 2025. Communities in Kitui get an AI tree recommender, a GIS map with NDVI, live weather and a place to record plantings, so restoration is planned from evidence rather than guesswork.',
    result: 'AI tree recommendations · live restoration map',
    role: 'Full-stack engineer',
    challenge:
      'Smallholder planting decisions are often made without a clear view of soil, vegetation, rainfall and available local species.',
    approach:
      'I built a React and TypeScript interface around a live Leaflet map, NDVI context, weather data, planting records and Supabase-backed restoration workflows.',
    highlights: [
      'AI-assisted species recommendations',
      'GIS map and planting records',
      'Live weather and restoration context',
      'Supabase data and PostgreSQL storage',
    ],
    cover: 'shot',
    image: '/assets/kitui_AI.png',
    github: 'https://github.com/Denis-Mwanzia/LandReGenHackathon2025.git',
    live: 'https://kitui-reforest-ai.onrender.com/',
    date: 'October 2025',
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'Leaflet',
      'PostgreSQL',
    ],
  },
  {
    id: 'fullstack1',
    title: 'Tuko Maji',
    category: 'fullstack',
    lede: 'Residents report a water fault. A verifier checks it. A technician closes it.',
    description:
      'Power Learn Project MERN capstone. Three roles share one queue: residents file a water issue, verifiers confirm it and technicians track the repair through to resolved. The dashboard, map and report flow are the product.',
    result: 'Three roles · issue-to-repair tracking',
    role: 'Full-stack engineer',
    challenge:
      'Water faults are difficult to report, verify, assign and track with disconnected communication channels.',
    approach:
      'I developed a role-based MERN workflow for residents, verifiers and technicians, with issue reporting, verification, assignment and resolution states.',
    highlights: [
      'Three separate user workflows',
      'Issue reporting and verification',
      'Repair status tracking',
      'Responsive React dashboard',
    ],
    cover: 'shot',
    image: '/assets/tukomaji.png',
    github:
      'https://github.com/PLP-MERN-Stack-Development/week-8-capstone_-Denis-Mwanzia.git',
    live: 'https://tukomaji-app.onrender.com/',
    date: 'July 2025',
    technologies: [
      'MongoDB',
      'Express.js',
      'React',
      'Node.js',
      'TypeScript',
      'Tailwind CSS',
    ],
  },
  {
    id: 'ai1',
    title: 'Sentiment Analysis of Customer Reviews',
    category: 'ai',
    lede: 'Two models on the same reviews. The SVM won, at 94% accuracy.',
    description:
      'Kabarak final-year project. I trained Naive Bayes and a Support Vector Machine on customer reviews. Naive Bayes reached 89%. The SVM reached 94%, and that model scores feedback for the Mwananchi store.',
    result: '94% SVM accuracy · 89% Naive Bayes',
    role: 'Machine learning researcher',
    challenge:
      'Written customer feedback was difficult to review consistently and could not reliably inform store decisions.',
    approach:
      'I prepared and encoded customer review text, compared Naive Bayes and SVM classifiers and selected the stronger SVM model for the store workflow.',
    highlights: [
      'Text preprocessing and feature extraction',
      'SVM and Naive Bayes comparison',
      '94% selected-model accuracy',
      'Classifier integrated with the final-year project',
    ],
    cover: 'stat',
    stat: '94%',
    statLabel: 'SVM accuracy on customer reviews',
    image: '/assets/aiSentiment.jpg',
    github:
      'https://github.com/Denis-Mwanzia/Mwananchi_Estore/tree/main/Sentiment_analysis_and_Recomender_system',
    live: null,
    date: 'October 2023',
    technologies: ['Python', 'Machine Learning', 'Naive Bayes', 'SVM', 'NLTK'],
  },
  {
    id: 'fullstack2',
    title: 'Mwananchi E-store',
    category: 'fullstack',
    lede: 'The shop that consumes the sentiment model from the same final-year project.',
    description:
      'Django and MySQL store built alongside the review classifier. Orders go through the shop, and review text is handed to the model so feedback is scored instead of left unread.',
    result: 'Django shop · review sentiment integration',
    role: 'Full-stack developer',
    challenge:
      'The e-store needed a complete Django shopping flow connected to the project’s customer-review intelligence.',
    approach:
      'I built the product, order, customer and review flows in Django and MySQL, then connected the review workflow to the sentiment model.',
    highlights: [
      'Django application architecture',
      'MySQL-backed catalog and orders',
      'Sentiment-aware review workflow',
      'Integrated final-year project',
    ],
    cover: 'stat',
    stat: 'Store',
    statLabel: 'Django shop wired to the classifier',
    image: '/assets/ecommerce.jpg',
    github: 'https://github.com/Denis-Mwanzia/Mwananchi_Estore.git',
    live: null,
    date: 'October 2023',
    technologies: ['Django', 'Python', 'JavaScript', 'MySQL'],
  },
  {
    id: 'frontend2',
    title: 'This portfolio',
    category: 'frontend',
    lede: 'The site you are on. React, Vite and a layout that leads with the work.',
    description:
      'Personal site for the Power Learn Project portfolio hackathon. React 18, Vite and Styled Components, with case-study project cards, a theme toggle and a contact form.',
    result: 'Live portfolio · case studies and contact form',
    role: 'Designer and front-end engineer',
    challenge:
      'The portfolio needed to communicate a mixed full-stack, AI and networking background without feeling like a generic template.',
    approach:
      'I designed and built a focused React site around selected outcomes, accessible interactions, responsive layouts and a clear contact path.',
    highlights: [
      'React 18 and Vite architecture',
      'Responsive, theme-aware interface',
      'Accessible dialogs and navigation',
      'Netlify production deployment',
    ],
    cover: 'stat',
    stat: 'React',
    statLabel: 'Vite, Styled Components and Netlify',
    image: '/assets/project.png',
    github: 'https://github.com/Denis-Mwanzia/PLP-Portfolio-Hackathon.git',
    live: 'https://denismwanzia.netlify.app/',
    date: '2025',
    technologies: ['React', 'Vite', 'Styled Components', 'Framer Motion'],
  },
];
