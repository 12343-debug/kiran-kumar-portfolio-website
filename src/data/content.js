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
    'B.Tech Computer Science student graduating in 2027, with hands-on experience in frontend development, MERN stack projects, data structures and algorithms, and software development. I build practical, full-stack applications.',
  typed: [
    'practical software.',
    'full-stack MERN apps.',
    'secure REST APIs.',
    'efficient algorithms.',
  ],
  stats: [
    { n: 400, suffix: '+', label: 'coding problems solved' },
    { n: 2, suffix: '', label: 'full-stack projects' },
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
    "I'm a B.Tech Computer Science student at RGUKT (IIIT), Andhra Pradesh, graduating in 2027. I have a strong foundation in data structures, algorithms, complexity analysis and object-oriented design, and I apply it by building full-stack web applications.",
  callout:
    'Software engineering internships and entry-level software development roles.',
  facts: [
    ['Education', 'B.Tech, Computer Science and Engineering'],
    ['Graduation', '2027'],
    ['Primary focus', 'Full-stack (MERN) and DSA'],
    ['Coding practice', '400+ problems solved'],
    ['Projects', '2 full-stack applications'],
  ],
  pillars: [
    {
      title: 'Career direction',
      body: 'Software engineering internships and entry-level software development roles, with a focus on full-stack and backend development.',
    },
    {
      title: 'Technical interests',
      body: 'Full-stack web development, REST API design, authentication and security, data structures and algorithms, and cloud fundamentals.',
    },
    {
      title: 'Problem-solving',
      body: 'I break problems into smaller parts, reason about time and space complexity, and aim for clear, maintainable solutions.',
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
]
