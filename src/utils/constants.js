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
  profileImage: '/assets/homeImage.jpg',
  aboutImage: '/assets/about.PNG',
};

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/denis-mwanzia',
  github: 'https://github.com/Denis-Mwanzia',
  twitter: '#',
  instagram: '#',
};

export const NAVIGATION_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'resume', label: 'Resume' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'FrontEnd' },
  { id: 'ai', label: 'AI & Machine Learning' },
  { id: 'fullstack', label: 'Fullstack' },
];

export const RESUME_TABS = [
  { id: 'education', label: 'Education', icon: 'FaGraduationCap' },
  { id: 'certifications', label: 'Certifications', icon: 'FaCertificate' },
  { id: 'skills', label: 'Personal Skills', icon: 'FaUserCog' },
  { id: 'experience', label: 'Experience', icon: 'FaBriefcase' },
];

export const EDUCATION_DATA = [
  {
    title: 'Bachelor of Science in Information Technology',
    subtitle: 'Kabarak University',
    date: '2017–2023',
    icon: 'FaGraduationCap',
  },
  {
    title: 'Software Development — Full-Stack (MERN)',
    subtitle: 'Power Learn Project Academy',
    date: '2025–Present',
    icon: 'FaGraduationCap',
  },
];

export const EXPERIENCE_DATA = [
  {
    title: 'Network Technician',
    subtitle: 'Tabasamu Fiber Networks Limited',
    date: '2023-2023',
    icon: 'FaBriefcase',
  },
  {
    title: 'Freelancer Web Developer & Networking Consultancy',
    subtitle: 'Self-Employed',
    date: '2023-Present',
    icon: 'FaBriefcase',
  },
];

export const CERTIFICATIONS_DATA = [
  {
    title: 'SQL Training Certificate',
    subtitle: 'Learnomate Technologies Pvt Ltd',
    date: '2024',
    icon: 'FaCertificate',
    credentialId: 'SQL-2024-001',
    issuer: 'Learnomate Technologies',
    skills: ['SQL', 'Database Management', 'Data Analysis'],
    pdfUrl: '/assets/certificates/sql-certificate.pdf',
    description:
      'Comprehensive SQL training covering database design, query optimization, and data analysis techniques.',
  },
  {
    title: 'Cybersecurity and Emerging Technologies Awareness Training',
    subtitle: 'ICT Authority Smart Academy',
    date: '2024',
    icon: 'FaCertificate',
    credentialId: 'CYBER-2024-002',
    issuer: 'ICT Authority Kenya',
    skills: ['Cybersecurity', 'Network Security', 'Emerging Technologies'],
    pdfUrl: '/assets/certificates/cybersecurity-certificate.pdf',
    description:
      'Advanced training in cybersecurity fundamentals, threat assessment, and emerging technology security protocols.',
  },
  {
    title: 'AI Literacy Certified Course',
    subtitle: 'Otermans Institute',
    date: '2025',
    icon: 'FaCertificate',
    credentialId: 'OIAI25-ER35KX',
    issuer: 'Otermans Institute',
    skills: [
      'AI Literacy',
      'Artificial Intelligence',
      'Machine Learning',
      'AI Ethics',
    ],
    pdfUrl: '/assets/certificates/OIAI25-ER35KX.pdf',
    description:
      'Comprehensive AI literacy program covering artificial intelligence fundamentals, machine learning concepts, and AI ethics in modern technology.',
  },
  {
    title: 'Full-Stack Development — MERN Track',
    subtitle: 'Power Learn Project (PLP)',
    date: '2025',
    icon: 'FaCertificate',
    issuer: 'Power Learn Project Academy',
    skills: [
      'React',
      'Node.js',
      'MongoDB',
      'Express',
      'REST APIs',
      'DevOps Fundamentals',
    ],
    pdfUrl:
      '/assets/certificates/denis%20Full-Stack%20Development%20MERN%20Stack%20certificate.pdf',
    description:
      'Intensive full-stack engineering training focused on building production-grade MERN applications with modern tooling and best practices.',
  },
  {
    title: 'ICT Graduate Trainee Certification',
    subtitle: 'ICT Authority Smart Academy',
    date: '2024',
    icon: 'FaCertificate',
    issuer: 'ICT Authority Kenya',
    skills: [
      'ICT Infrastructure',
      'Networking',
      'Digital Transformation',
      'Professional Development',
    ],
    pdfUrl: '/assets/certificates/ICT%20Graduate.pdf',
    description:
      'Professional certification from the ICT Authority graduate program covering enterprise ICT infrastructure, support operations, and digital transformation initiatives.',
  },
  {
    title: 'Generative AI',
    subtitle: 'Unstacked Labs',
    date: '2025',
    icon: 'FaCertificate',
    issuer: 'Unstacked Labs',
    skills: [
      'Google Generative AI(Genkit, ADK and Vertex AI)',
      'Building with AI',
      'Practical AI Applications',
    ],
    pdfUrl: '/assets/certificates/unstacked-labs-bwai-certificate.pdf',
    description:
      'Certificate of completion for the Unstacked Labs BwAI (Building with AI) program, covering Google ADK, Genkit and Vertex AI.',
  },
  {
    title: 'Cloud Infrastructure and Services',
    subtitle: 'Cloud Infrastructure Training',
    date: '2025',
    icon: 'FaCertificate',
    issuer: 'Cloud Infrastructure Training',
    skills: ['Cloud Computing', 'Infrastructure', 'Cloud Services'],
    pdfUrl: '/assets/certificates/cloud-infrastructure-and-services.pdf',
    description:
      'Training in cloud infrastructure and services(AWS), covering deployment, management, and best practices for cloud-based solutions.',
  },
];

export const SKILLS_DATA = [
  {
    title: 'Front-End Developer',
    icon: 'FaLaptopCode',
    skills: [
      { name: 'HTML', level: 'Advanced' },
      { name: 'CSS', level: 'Advanced' },
      { name: 'Tailwind CSS', level: 'Intermediate' },
      { name: 'JavaScript', level: 'Intermediate' },
      { name: 'React', level: 'Basic' },
      { name: 'Bootstrap', level: 'Intermediate' },
    ],
  },
  {
    title: 'Back-End Developer',
    icon: 'FaServer',
    skills: [
      { name: 'Django', level: 'Intermediate' },
      { name: 'Node.js', level: 'Basic' },
      { name: 'Express.js', level: 'Basic' },
      { name: 'MySQL', level: 'Intermediate' },
      { name: 'MongoDB', level: 'Basic' },
      { name: 'Restful APIs', level: 'Intermediate' },
    ],
  },
  {
    title: 'Networking & IT Specialist',
    icon: 'FaNetworkWired',
    skills: [
      { name: 'Network Installation & Troubleshooting' },
      { name: 'MikroTik Configuration (Routing, Firewall, VPN)' },
      { name: 'FTTH Installation & Splicing' },
      { name: 'Linux & Windows Server Administration' },
    ],
  },
  {
    title: 'Tools & Technologies',
    icon: 'FaTools',
    skills: [
      { name: 'Git & GitHub' },
      { name: 'Docker & Virtualization' },
      { name: 'Bash & PowerShell Scripting' },
      { name: 'Cloud Computing (AWS)' },
    ],
  },
];

export const PROJECTS_DATA = [
  {
    id: 'ai1',
    title: 'Sentiment Analysis Of Customer Reviews',
    category: 'ai',
    description:
      'This was part of my University Final Year Project where I trained AI models using both Naive Bayes and Support Vector Machine algorithms. The models achieved impressive accuracy rates of 89% and 94% respectively, demonstrating effective sentiment classification capabilities.',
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
    description:
      'A comprehensive e-commerce platform developed as part of my Final Year Project. This system was designed to integrate seamlessly with the sentiment analysis model, providing a complete solution for online retail with intelligent customer feedback processing.',
    image: '/assets/ecommerce.jpg',
    github: 'https://github.com/Denis-Mwanzia/Mwananchi_Estore.git',
    live: null,
    date: 'October 2023',
    technologies: ['Django', 'Python', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
  },
  {
    id: 'fullstack1',
    title: 'Tuko Maji',
    category: 'fullstack',
    description:
      'Tuko Maji is a community-driven platform that empowers citizens to report water-related issues, enables verifiers to validate them, and equips technicians with tools to resolve them.',
    image: '/assets/tukomaji.png',
    github:
      'https://github.com/PLP-MERN-Stack-Development/week-8-capstone_-Denis-Mwanzia.git',
    live: 'https://tukomaji-app.onrender.com/',
    date: 'July 2023',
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
    id: 'frontend2',
    title: 'Portfolio Website',
    category: 'frontend',
    description:
      'A modern, responsive portfolio website showcasing creative work with smooth animations, interactive elements, and optimized performance. Built with vanilla HTML, CSS, and JavaScript, demonstrating mastery of fundamental web technologies.',
    image: '/assets/uiUx.jpg',
    github: 'https://github.com/Denis-Mwanzia/PLP-Portfolio-Hackathon.git',
    live: 'https://denismwanzia.netlify.app/',
    date: 'January 2025',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  },
  {
    id: 'fullstack3',
    title: 'Kitui Reforest AI',
    category: 'fullstack',
    description:
      'A comprehensive environmental restoration platform for Kitui County featuring AI-powered species recommendations, GIS mapping with NDVI analysis, real-time weather integration, and community engagement tools. Built for the Land ReGen Hackathon 2025 with advanced climate intelligence and collaborative project tracking.',
    image: '/assets/kitui_AI.png',
    github: 'https://github.com/Denis-Mwanzia/LandReGenHackathon2025.git',
    live: 'https://kitui-reforest-ai.onrender.com/',
    date: 'October 2025',
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'Leaflet Maps',
      'AI Integration',
      'OpenWeather API',
      'PostgreSQL',
    ],
  },
];

export const FEATURED_PROJECT_ID = 'fullstack3';

export const ABOUT_SECTIONS = {
  whoIAm: {
    title: 'Who I Am',
    content:
      "I am a dedicated Full-Stack Web Developer & IT Specialist based in Kenya, with a Bachelor's degree in Information Technology from Kabarak University. My journey into web development began with a passion for solving real-world challenges through technology.",
  },
  whatIDo: {
    title: 'What I Do',
    content:
      'I started my career building dynamic full-stack web applications with Django, where I mastered HTML, CSS, Tailwind, JavaScript, and jQuery to craft user-centric experiences. Now, I am specializing in the MERN stack through a software engineering scholarship at Power Learn Project Academy. I focus on scalable web architectures, modern frameworks, and industry best practices.',
  },
};
