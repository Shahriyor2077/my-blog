// Personal information and resume data
export const personalInfo = {
  name: "Shahriyor Zaripov",
  title: "AI & Full-Stack Engineer",
  location: "Tashkent, Uzbekistan",
  phone: "+998 (91) 012 2077",
  email: "zaripovshahriyor91@gmail.com",
  avatar: "/sh.jpg",
  bio: "Full-stack engineer building AI-powered products, connected business platforms, and dependable backend systems. Based in Tashkent, working across interfaces, APIs, and data.",
  resume: "/shahriyor_zaripov_resume.pdf",
};

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/Shahriyor2077",
    icon: "Github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/shahriyor-zaripov-51b399346",
    icon: "Linkedin",
  },
  {
    name: "Telegram",
    url: "https://t.me/shahriyorjs",
    icon: "Send",
  },
];

export const skills = {
  softSkills: [
    {
      name: "Teamwork & Friendly Communication",
      description:
        "Strong collaborative skills with ability to work effectively in diverse teams",
    },
    {
      name: "Fast & Independent Learning",
      description:
        "Quick adaptation to new technologies and self-directed learning approach",
    },
    {
      name: "Creative Thinking",
      description:
        "Innovative problem-solving and creative approach to development challenges",
    },
    {
      name: "Patience",
      description:
        "Persistent and methodical approach to debugging and problem resolution",
    },
  ],
  technicalSkills: [
    {
      category: "Programming Languages",
      skills: [
        { name: "TypeScript" },
        { name: "JavaScript" },
        { name: "Python" },
        { name: "C" },
        { name: "C++" },
      ],
    },
    {
      category: "Frontend",
      skills: [
        { name: "HTML5" },
        { name: "CSS3" },
        { name: "React.js" },
        { name: "Next.js" },
        { name: "Tailwind CSS" },
        { name: "Ant Design" },
        { name: "Shadcn" },
        { name: "Material UI" },
        { name: "Bootstrap" },
        { name: "Zustand" },
        { name: "TanStack Query" },
        { name: "Redux" },
      ],
    },
    {
      category: "Backend & Databases",
      skills: [
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "Nest.js" },
        { name: "MongoDB" },
        { name: "MySQL" },
        { name: "PostgreSQL" },
      ],
    },
    {
      category: "Tools & Others",
      skills: [
        { name: "Git" },
        { name: "Github" },
        { name: "Gitlab" },
        { name: "Docker" },
        { name: "Swagger" },
        { name: "Postman" },
        { name: "CI/CD" },
        { name: "GraphQL" },
      ],
    },
  ],
};

export const workExperience = [
  {
    id: 1,
    position: "Web Developer",
    company: "WebGrade",
    location: "Tashkent, Uzbekistan",
    duration: "2025 - Present",
    type: "Full-time",
    description:
      "Developing modern web applications and maintaining existing projects using latest web technologies.",
    responsibilities: [
      "Building responsive web applications",
      "Collaborating with design and backend teams",
      "Implementing new features and bug fixes",
      "Code optimization and performance improvement",
      "Testing and quality assurance",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
      "PostgreSQL",
    ],
    highlights: [],
  },
];

export const education = [
  {
    id: 1,
    institution: "Najot Ta'lim",
    program: "Bootcamp Foundation",
    duration: "2024-2025",
    status: "Completed",
    description:
      "Foundation bootcamp program covering fundamentals of web development and programming basics",
    skills: [
      "Web Development Basics",
      "Programming Fundamentals",
      "HTML & CSS",
      "JavaScript Basics",
    ],
  },
  {
    id: 2,
    institution: "Najot Ta'lim",
    program: "Bootcamp Fullstack",
    duration: "2025-2025",
    status: "In Progress",
    description:
      "Intensive web development program focusing on full-stack development with modern technologies",
    skills: [
      "Full Stack Development",
      "Modern Web Technologies",
      "Project Management",
      "Team Collaboration",
    ],
  },
  {
    id: 3,
    institution: "Cambridge",
    program: "English Language Course",
    duration: "2025 - Present",
    status: "In Progress",
    description:
      "Advanced English language program with focus on professional communication and academic writing",
    skills: [
      "English Language",
      "Professional Communication",
      "Academic Writing",
      "Business English",
    ],
  },
];

export const certificates = [
  {
    id: 1,
    name: "Students Conference Certificate",
    issuer: "Najot Ta'lim",
    date: "2025",
    description:
      "Recognition for active participation and contribution in students conference",
  },
];

export const awards = [
  {
    id: 1,
    title: "Cambridge Grant Winner",
    description:
      "Won competitive grant from Cambridge for academic excellence and innovation",
    date: "2025",
    issuer: "Cambridge",
  },
  {
    id: 2,
    title: "Najot Ta'lim Grant Winner",
    description:
      "Received grant from Najot Ta'lim for outstanding performance and dedication",
    date: "2025",
    issuer: "Najot Ta'lim",
  },
];
// Projects
export const projects = [
  {
    id: 1,
    title: "OneRoom.uz",
    description:
      "All-in-one LMS and CRM platform for educational centers: attendance, payments, debt tracking, scheduling, leads and Telegram bot notifications in a single dashboard.",
    image: "/oneroom.webp",
    url: "https://oneroom.uz/",
    technologies: ["Next.js", "TypeScript", "Tailwind", "NestJS"],
  },
  {
    id: 2,
    title: "Parvozonline.uz",
    description:
      "Online learning platform for Parvoz Academy with courses, pricing plans, teachers, online tests and consultation requests in English, Math and IT.",
    image: "/parvozonline.webp",
    url: "https://parvozonline.uz/",
    technologies: ["React", "TypeScript", "Tailwind", "NestJS"],
  },
  {
    id: 3,
    title: "Zektifox.com",
    description:
      "AI sales platform for window & door distributors: 24/7 AI voice agent, lead qualification, calendar booking, CRM and automated follow-ups.",
    image: "/zektifox.webp",
    url: "https://zektifox.com/",
    technologies: ["Next.js", "TypeScript", "Tailwind", "AI"],
  },
  {
    id: 4,
    title: "Dokonect.uz",
    description:
      "Platform connecting store owners and distributors for seamless B2B product sourcing and distribution management.",
    image: "/dokonect.webp",
    url: "https://dokonect.uz/",
    technologies: ["React", "TypeScript", "Tailwind", "NestJS"],
  },
  {
    id: 5,
    title: "Otbozor.uz",
    description: "The only online platform for horse trading",
    image: "/otbozor.webp",
    url: "https://otbozor.uz/",
    technologies: ["NestJs", "Next.js", "Typescript"],
  },
  {
    id: 6,
    title: "Webgrade.uz",
    description: "Landing page for Webgrade IT company",
    image: "/webgrade.webp",
    url: "https://www.webgrade.uz/",
    liveStatus: "unavailable", // Link checked 2026-10-08; keep the project preview.
    technologies: ["React", "Typescript", "Tailwind", "Shadcn"],
  },
  {
    id: 7,
    title: "Ayoqsh web",
    description:
      "Platform for managing operators and moderators with role-based access control and real-time dashboard.",
    image: "/ayoqsh.webp",
    url: "https://www.nbsgazoil.uz/operator",
    technologies: ["React", "NestJS", "Prisma", "Radix"],
  },
  {
    id: 8,
    title: "Clinic site",
    description:
      "Comprehensive clinic management system with secure authentication and separate portals for doctors and administrators.",
    image: "/klinika.webp",
    url: "https://orfan.uz/auth/doctor/login",
    technologies: ["Express", "JavaScript", "MongoDB", "Handlebars"],
  },
  {
    id: 9,
    title: "Debt web",
    description:
      "Convenient web service for calculating and managing store debts. Track customer debts and maintain payment records efficiently.",
    image: "/debt.webp",
    url: "https://debt-market.vercel.app/login",
    liveStatus: "unavailable", // Link checked 2026-10-08; keep the project preview.
    technologies: ["React", "Shadcn", "Express", "Prisma"],
  },
  {
    id: 10,
    title: "Xorazmbeton.uz",
    description:
      "Corporate website for Xorazm Beton construction materials company with product catalog and company information.",
    image: "/xorazmbeton.webp",
    url: "https://xorazmbeton.uz/",
    liveStatus: "unavailable", // Link checked 2026-10-08; keep the project preview.
    technologies: ["React", "TypeScript", "Tailwind"],
  },
  {
    id: 11,
    title: "Smart Clinic",
    description:
      "Website for Smart Clinic presenting the clinic's services, specializations, and contact information.",
    image: "/smartclinic.webp",
    url: "https://smartclinic.uz/",
    liveStatus: "unavailable", // Link checked 2026-10-08; keep the project preview.
    technologies: ["React", "TypeScript", "Tailwind"],
  },
  {
    id: 12,
    title: "Milliy Jamoasi",
    description:
      "Landing page that redirects users to a Telegram bot for voting on OpenBudget public initiative projects.",
    image: "/milliyjamoasi.webp",
    url: "https://www.milliyjamoasi.uz/",
    liveStatus: "unavailable", // Link checked 2026-10-08; keep the project preview.
    technologies: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    id: 13,
    title: "Movie App",
    description:
      "Modern movie catalog application with search, filtering, and detailed information about each film.",
    image: "/movie.webp",
    url: "https://film-uz.vercel.app/",
    liveStatus: "unavailable", // Link checked 2026-10-08; keep the project preview.
    technologies: ["React", "TypeScript", "AntDesign", "Translator"],
  },
  {
    id: 14,
    title: "E-Commerce",
    description:
      "Full-featured e-commerce store with product catalog, shopping cart, and complete checkout process.",
    image: "/ecomerce.webp",
    url: "https://ecommerce-uz.vercel.app/",
    liveStatus: "unavailable", // Link checked 2026-10-08; keep the project preview.
    technologies: ["React", "Redux", "TypeScript", "Tailwind"],
  },
  {
    id: 15,
    title: "Food Landing",
    description:
      "Modern landing page for food delivery service with menu, service features, and call-to-action.",
    image: "/food.webp",
    url: "https://food-uz.vercel.app/",
    liveStatus: "unavailable", // Link checked 2026-10-08; keep the project preview.
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 16,
    title: "Interview questions",
    description:
      "Platform for interview preparation with curated professional questions and answers.",
    image: "/stackbek.webp",
    url: "https://stackbek.vercel.app/",
    technologies: ["Next", "React", "TypeScript", "Tailwind"],
  },
  {
    id: 17,
    title: "Mini marketplace",
    description:
      "Small marketplace built using ready-made API to demonstrate functionality and features.",
    image: "/marketplace.webp",
    url: "https://marketplace-uz.vercel.app/",
    liveStatus: "unavailable", // Link checked 2026-10-08; keep the project preview.
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 18,
    title: "Landing page",
    description:
      "Professional landing page for a Japanese company with service information and contact details.",
    image: "/langdingUravo.webp",
    url: "https://uravo-net.vercel.app/",
    liveStatus: "unavailable", // Link checked 2026-10-08; keep the project preview.
    technologies: ["HTML", "SCSS", "JavaScript"],
  },
];

// Services
export const services = [
  {
    id: 1,
    title: "Web Applications",
    description:
      "Dashboards, CRMs, marketplaces and SaaS platforms with clean architecture, role-based access and real-time data.",
    points: [
      "React & Next.js",
      "Admin panels & dashboards",
      "Auth & role-based access",
    ],
    icon: "AppWindow",
  },
  {
    id: 2,
    title: "Landing Pages",
    description:
      "Fast, conversion-focused landing pages that look sharp on every screen and make a strong first impression.",
    points: [
      "Pixel-perfect & responsive",
      "SEO & performance",
      "Smooth, premium animations",
    ],
    icon: "Rocket",
  },
  {
    id: 3,
    title: "Backend & APIs",
    description:
      "Reliable REST and GraphQL APIs with NestJS or Express, solid databases and integrations like Telegram bots.",
    points: [
      "NestJS & Express",
      "PostgreSQL, MongoDB & Prisma",
      "Telegram bots & integrations",
    ],
    icon: "Server",
  },
];

// Work process
export const processSteps = [
  {
    id: 1,
    title: "Discover",
    description:
      "We talk through your goals, users and scope, and I turn them into a clear plan with timeline and cost.",
  },
  {
    id: 2,
    title: "Design",
    description:
      "Structure, user flows and UI direction — agreed with you before any production code is written.",
  },
  {
    id: 3,
    title: "Develop",
    description:
      "Iterative builds with regular demos, so you see real progress every few days, not only at the end.",
  },
  {
    id: 4,
    title: "Launch & Support",
    description:
      "Deployment, domain, analytics and SEO setup — plus support after launch so everything keeps running.",
  },
];

// SEO and Meta data
export const seoData = {
  title: "Shahriyor Zaripov — AI & Full-Stack Engineer",
  description:
    "Shahriyor Zaripov builds AI-powered products, full-stack applications, and dependable backend systems. Explore selected projects and engineering work from Tashkent, Uzbekistan.",
  keywords:
    "fullstack developer, react developer, next.js developer, web developer, frontend developer, backend developer, javascript, typescript, nodejs, tashkent developer",
  author: "ShahriyorZaripov",
  url: "https://shahriyorzaripov.uz/",
  image: "/og-image.jpg",
};
