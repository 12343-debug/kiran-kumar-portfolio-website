export const RESUME_URL =
  'https://drive.google.com/file/d/1Nrzc6qYDtjFmEpSJ6FvvjZlwOA0mGJxn/view?usp=sharing'
export const MAIL = '1kiran1234567990@gmail.com'
export const GMAIL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=' +
  MAIL +
  '&su=' +
  encodeURIComponent('Hiring inquiry')

export const profile = {
  name: 'Marri Kiran Kumar',
  short: 'MK',
  title: 'Computer Science Undergraduate | Software Developer',
  chip: 'Open to internships & entry-level roles',
  lead:
    'B.Tech Computer Science student graduating in 2027, with hands-on experience in frontend development, MERN stack projects, data structures and algorithms, and a working understanding of AI, ML, DL and RAG concepts. I build practical full-stack apps and creative 3D web experiences.',
  typed: [
    'practical software.',
    'full-stack MERN apps.',
    'secure REST APIs.',
    'efficient algorithms.',
    'AI-assisted creative web.',
  ],
  stats: [
    { n: 400, suffix: '+', label: 'coding problems solved' },
    { n: 3, suffix: '', label: 'shipped projects' },
    { n: null, value: '2027', label: 'graduation' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/12343-debug/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kiran-kumar-520065311/' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/amma143/' },
    { label: 'Email', href: GMAIL },
  ],
  phone: '+91 8309790683',
  phoneHref: 'tel:+918309790683',
  location: 'Andhra Pradesh, India',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  copy:
    "I'm a B.Tech Computer Science student at RGUKT (IIIT), Andhra Pradesh, graduating in 2027. I have a strong foundation in data structures, algorithms, complexity analysis and object-oriented design. I build full-stack web applications and also explore AI concepts — including what AI, ML, DL and RAG are and how they fit together — while shipping creative 3D web experiences with modern AI tools.",
  callout:
    'Software engineering internships and entry-level software development roles.',
  facts: [
    ['Education', 'B.Tech, Computer Science and Engineering'],
    ['Graduation', '2027'],
    ['Primary focus', 'Full-stack (MERN), DSA & AI concepts'],
    ['Coding practice', '400+ problems solved'],
    ['Projects', '3 shipped web experiences'],
    ['AI fluency', 'AI · ML · DL · RAG concepts'],
  ],
  pillars: [
    {
      title: 'Career direction',
      body: 'Software engineering internships and entry-level software development roles, with a focus on full-stack, backend, and AI-aware product work.',
    },
    {
      title: 'Technical interests',
      body: 'Full-stack web development, REST API design, authentication and security, DSA, cloud fundamentals, and conceptual understanding of AI, ML, deep learning and RAG.',
    },
    {
      title: 'Creative + AI tooling',
      body: 'I use ChatGPT, Google Flow, Z.ai and cloud hosting to generate assets, video frames and interactive 3D storytelling experiences for the web.',
    },
  ],
}

export const skills = [
  {
    title: 'Frontend',
    desc: 'Responsive, component-based interfaces.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap', 'Tailwind CSS', 'Vite'],
    wide: true,
  },
  {
    title: 'Backend',
    desc: 'APIs, authentication and access control.',
    tags: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'RBAC'],
    wide: true,
  },
  {
    title: 'Database',
    desc: 'Data modeling for relational and document stores.',
    tags: ['MongoDB', 'Mongoose', 'MySQL'],
  },
  {
    title: 'Programming',
    desc: 'Problem solving and algorithms.',
    tags: ['C++'],
  },
  {
    title: 'Tools',
    desc: 'Version control and API testing.',
    tags: ['Git', 'GitHub', 'VS Code', 'Postman', 'Linux'],
  },
  {
    title: 'Cloud',
    desc: 'AWS fundamentals and cloud service models.',
    tags: ['AWS EC2', 'VPC', 'IAM', 'SNS', 'IaaS / PaaS / SaaS'],
    wide: true,
  },
  {
    title: 'Enterprise Systems',
    desc: 'Foundations of business software.',
    tags: ['ERP Fundamentals', 'SAP Fundamentals'],
    wide: true,
  },
  {
    title: 'AI concepts',
    desc: 'Solid conceptual understanding of what each layer means and how they connect — not production ML research.',
    tags: ['AI fundamentals', 'Machine Learning', 'Deep Learning', 'RAG concepts'],
    wide: true,
  },
  {
    title: 'AI creative tools',
    desc: 'Prompted media and 3D web storytelling workflows.',
    tags: ['ChatGPT', 'Google Flow', 'Z.ai', 'AI image gen', 'AI video frames'],
    wide: true,
  },
]

export const experience = {
  introTitle: 'Building real product features with the development team.',
  introBody:
    'Hands-on work across admin tooling and website redesign — collaborating inside an existing codebase and delivery workflow.',
  company: 'EZWay',
  role: 'Software Developer — Development Team',
  bullets: [
    'Developed Team Profile Management functionality in the EZWay Admin Panel.',
    'Worked on team profile management within the administration interface.',
    'Contributed to the redesign of the EZWay website.',
    'Contributed to UI and user experience improvements for the website.',
  ],
}

export const projects = [
  {
    id: 'noctis',
    name: 'Noctis AI Visual — 3D Card Experience',
    slug: 'noctis-ai-visual',
    blurb:
      'A 3D card website that tells a car story through AI-generated imagery, Google Flow video frames, and a dismantle sequence that reveals 3D parts.',
    points: [
      'AI images generated with ChatGPT',
      'Videos and frames created with Google Flow',
      'Car dismantle sequence to showcase 3D parts',
      'Built with ChatGPT, cloud, Google Flow and Z.ai',
    ],
    tags: ['3D Web', 'ChatGPT', 'Google Flow', 'Z.ai', 'Netlify'],
    links: [{ label: 'Live demo', href: 'https://noctisaivisual.netlify.app/' }],
    detail: {
      stackLabel: '3D · AI CREATIVE WEB',
      overview:
        'Noctis AI Visual is an interactive 3D card website. AI-generated images (ChatGPT), video sequences from Google Flow, and frame-based storytelling are combined so a car can dismantle on screen and reveal its 3D parts.',
      problem:
        'Product and brand stories need more than static images — viewers should feel depth, motion and mechanical detail in the browser.',
      solution:
        'An AI-assisted creative pipeline: generate visuals with ChatGPT, produce video/frame sequences with Google Flow, refine with Z.ai, then assemble a 3D card experience hosted on the cloud (Netlify).',
      features: [
        'Interactive 3D card presentation',
        'AI-generated imagery via ChatGPT',
        'Video and frame sequences from Google Flow',
        'Car dismantle flow that exposes 3D parts',
        'Cloud deployment on Netlify',
        'Tooling mix: ChatGPT, Google Flow, Z.ai and cloud hosting',
      ],
      stack: ['3D Web UI', 'ChatGPT', 'Google Flow', 'Z.ai', 'AI image generation', 'AI video frames', 'Netlify'],
      challenges:
        'Turning AI-generated stills and video frames into a coherent dismantle narrative that still feels like a polished 3D product experience.',
      learned:
        'How to chain generative AI tools into a practical web deliverable, and how RAG/AI/ML/DL concepts map to real creative and product workflows.',
    },
  },
  {
    id: 'quickgpt',
    name: 'QuickGPT — AI Chat Application',
    slug: 'quickgpt',
    blurb:
      'A full-stack AI chat product with text and image generation, user accounts and paid usage credits.',
    points: [
      'JWT authentication and user accounts',
      'Groq text generation, ImageKit image generation',
      'Credit system with payment integration',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    links: [
      { label: 'GitHub', href: 'https://github.com/12343-debug/QuickGPT' },
      { label: 'Live demo', href: 'https://quick-gpt-woad.vercel.app/' },
    ],
    detail: {
      stackLabel: 'FULL-STACK MERN',
      overview:
        'A full-stack MERN application that combines AI text generation (Groq API) with prompt-based image generation (ImageKit API), backed by user accounts, a credit-based usage system and payment gateway integration.',
      problem:
        'An AI chat product needs more than a model call: users need accounts, a way to track usage, and a way to pay for it.',
      solution:
        'A MERN application with JWT-based authentication, a credit system that meters usage, and Stripe payment and webhook handling, exposed through 12 REST API endpoints.',
      features: [
        'JWT-based authentication with user registration and login',
        'AI text generation using the Groq API',
        'Prompt-based image generation using the ImageKit API',
        'Chat management and credit plans',
        'Payment gateway integration with Stripe webhooks',
        '12 RESTful API endpoints, live deployment on Vercel',
      ],
      stack: [
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'JWT',
        'REST APIs',
        'Groq API',
        'ImageKit',
        'Stripe',
      ],
      challenges:
        'Keeping authentication, credit balances and payment events consistent across several services, and wiring two external AI APIs behind one set of REST endpoints.',
      learned:
        'Designing REST APIs for authentication, payments and AI generation; handling payment webhooks; and structuring a multi-tier MERN application end to end.',
    },
  },
  {
    id: 'booking',
    name: 'Smart Service Booking System',
    slug: 'smart-booking',
    blurb:
      'A multi-tier booking platform that prevents slot conflicts and supports the full booking lifecycle.',
    points: [
      'Book by date, slot and location',
      'Conflict prevention under concurrent requests',
      'JWT authentication with role-based access',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/12343-debug/Fullstack-Smart-service-booking-system',
      },
    ],
    detail: {
      stackLabel: 'FULL-STACK MERN',
      overview:
        'A multi-tiered booking platform where users browse services and book by date, slot and location, with an admin side for managing the booking workflow.',
      problem:
        'A booking system has to stop two users from taking the same slot, even when requests arrive at the same time.',
      solution:
        'Backend validation logic that prevents booking conflicts and keeps data consistent across concurrent requests, plus a full booking lifecycle and role-based access.',
      features: [
        'Browse services and book by date, slot and location',
        'Conflict prevention across concurrent requests',
        'Booking lifecycle: create, update, cancel and reschedule',
        'Admin workflows',
        'JWT authentication, authorization middleware and RBAC',
        '10+ REST APIs',
      ],
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Axios'],
      challenges:
        'Guaranteeing data integrity for slot bookings under concurrent requests, and keeping the cancel and reschedule flows consistent with availability.',
      learned:
        'Backend validation and data-integrity design, secure multi-tier access with JWT and RBAC, and organizing a larger REST API surface.',
    },
  },
]

export const education = [
  {
    title: 'B.Tech, Computer Science and Engineering',
    place: 'Rajiv Gandhi University of Knowledge Technologies (IIIT), Andhra Pradesh',
    focus:
      'Focus areas: data structures and algorithms, object-oriented design, full-stack web development',
    years: 'Expected graduation 2027 · 2023 – 2027',
  },
  {
    title: '12th Standard',
    place: 'Rajiv Gandhi University of Knowledge Technologies (IIIT), Andhra Pradesh',
    years: 'Passout 2021 – 2023',
  },
  {
    title: '10th Class',
    place: 'Intel High School',
    years: 'Passout 2021',
  },
]

export const achievements = {
  problems: 400,
  certs: [
    {
      title: 'Data Structures & Algorithms',
      org: 'TakeUForward (TUF)',
      href: 'https://static.takeuforward.org/certificates/certificate-81TN36hP.pdf',
    },
    {
      title: 'Object-Oriented Programming (OOPS)',
      org: 'TakeUForward (TUF)',
      href: 'https://drive.google.com/file/d/1lp8beuEgx1a-dk7Vr_eugQTLHHA6GXJ5/view?usp=drive_link',
    },
  ],
  leadership: [
    {
      title: 'Team Lead, Academic Software Project',
      body: 'Led a 5-member agile team: task delegation, sprint planning and module integration.',
    },
    {
      title: 'Technical Club Coordinator',
      body: 'Organized technical events and workshops, driving peer learning and participation.',
    },
    {
      title: 'Coding Practice',
      body: 'Regular problem solving on LeetCode and TakeUForward, with a focus on complexity analysis.',
    },
  ],
  profiles: [
    { label: 'LeetCode profile', href: 'https://leetcode.com/u/amma143/' },
    { label: 'TakeUForward profile', href: 'https://takeuforward.org/profile/kiran8309790683' },
  ],
}

export const marquee = [
  'MongoDB',
  'Express.js',
  'React.js',
  'Node.js',
  'C++',
  'JavaScript',
  'REST APIs',
  'JWT',
  'AWS',
  'Git',
  'SQL',
  'Three.js',
  'RAG',
  'Machine Learning',
  'Deep Learning',
  'ChatGPT',
  'Google Flow',
]
