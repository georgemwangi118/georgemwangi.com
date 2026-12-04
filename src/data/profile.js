// All the site's content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "George Murigi Mwangi",
  shortName: "George Mwangi",
  role: "Full-Stack Software Engineer",
  tagline:
    "I build secure, scalable web and mobile products for banking and financial services — from customer-facing apps to the APIs and integrations behind them.",
  email: "geomwans@gmail.com",
  socials: {
    github: "https://github.com/georgemwangi118",
    linkedin: "https://www.linkedin.com/in/george-mwangi-47057215b/",
    x: "https://x.com/georges_code",
  },
};

export const about = [
  "I'm a full-stack software engineer with 6+ years of experience designing, building and maintaining secure, scalable web and mobile applications — most recently in banking and financial services.",
  "Today I build Banking-as-a-Service APIs for partner integrations, customer-facing Internet and Mobile Banking apps, and the third-party integrations — payments, digital onboarding and identity verification — that tie them together.",
  "I work across the whole software development life cycle, from requirements through deployment and production support, and I care about clean code, code reviews and products that make complex processes simple for people.",
];

export const stats = [
  { value: "6+", label: "Years building software" },
  { value: "4", label: "Engineering roles" },
  { value: "BaaS", label: "APIs for fintech partners" },
  { value: "iOS + Android", label: "Apps live on the App Store & Google Play" },
];

export const experience = [
  {
    role: "Software Developer",
    company: "Choice Microfinance Bank",
    period: "Oct 2023 — Present",
    points: [
      "Design, develop and maintain Banking-as-a-Service (BaaS) APIs that support partner integrations.",
      "Build customer-facing Internet Banking and Mobile Banking applications with React and React Native.",
      "Published the Mobile Banking app on the Apple App Store.",
      "Develop and maintain the corporate banking website.",
      "Integrate third-party services, including payment platforms and digital onboarding solutions.",
      "Own work across the SDLC, from requirements gathering through deployment and production support.",
      "Troubleshoot production issues across frontend and backend systems, keeping downtime to a minimum.",
      "Run code reviews and maintain coding standards across development teams.",
    ],
    tech: ["TypeScript", "React", "React Native", "Expo", "Vue", "Java", "Spring Boot", "AWS"],
  },
  {
    role: "Full-Stack Developer",
    company: "Safetek Systems",
    period: "Jan 2023 — Sep 2023",
    points: [
      "Built a transport management platform for PSV Saccos.",
      "Developed Passenger, Queue Management and Conductor mobile apps and published them on the Google Play Store.",
      "Built scalable backend APIs with Java Spring Boot and Node.js, and designed the relational databases behind them.",
      "Deployed backend services to cloud infrastructure.",
      "Took part in recruitment, mentoring and technical code reviews, and worked closely with UI/UX designers.",
    ],
    tech: ["Spring Boot", "Node.js", "PostgreSQL", "MySQL", "Docker", "AWS", "Firebase", "React Native", "Laravel"],
  },
  {
    role: "Software Engineering Apprentice",
    company: "Microsoft Leap",
    period: "May 2023 — Jul 2023",
    points: [
      "Completed Microsoft's intensive software engineering apprenticeship programme.",
      "Learned Azure cloud fundamentals and strengthened algorithms and data structures.",
      "Sharpened software design, collaboration and problem-solving skills.",
    ],
    tech: ["Azure", "Algorithms", "Data Structures", "System Design"],
  },
  {
    role: "Software Developer",
    company: "Convenience Design",
    period: "Aug 2021 — Dec 2022",
    points: [
      "Developed RESTful APIs powering CRM applications.",
      "Designed relational database schemas and optimised SQL queries.",
      "Built responsive frontend interfaces with React.",
      "Integrated third-party APIs and cloud services, and supported production deployments.",
    ],
    tech: ["PHP", "Laravel", "Lumen", "Node.js", "MySQL", "PostgreSQL", "React", "AWS"],
  },
];

export const work = [
  {
    title: "Banking-as-a-Service APIs",
    text: "APIs that let fintech partners integrate with the bank's services, designed and maintained with a focus on security, reliability and smooth partner integration.",
    tag: "Backend & APIs",
    featured: true,
  },
  {
    title: "Mobile Banking App",
    text: "A customer-facing mobile banking app built with React Native and Expo, published on the Apple App Store.",
    tag: "Digital banking",
  },
  {
    title: "Internet Banking Platform",
    text: "A secure, customer-facing web banking experience built in React.",
    tag: "Digital banking",
  },
  {
    title: "Identity & Onboarding",
    text: "Digital onboarding and KYC through the Smile Identity and Hakisha integrations.",
    tag: "Integrations",
  },
  {
    title: "Loan Automation Platform",
    text: "Digital workflows that automate lending processes.",
    tag: "Lending",
  },
  {
    title: "Transport Management",
    text: "Passenger, queue and conductor apps plus the backend for PSV Saccos.",
    tag: "Mobility",
  },
  {
    title: "Multi-Church Management",
    text: "A platform for managing the operations of multiple churches from one system.",
    tag: "SaaS",
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Java", "Python"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Vue", "Tailwind CSS", "Material UI", "Bootstrap", "HTML5", "CSS3"],
  },
  { group: "Mobile", items: ["React Native", "Expo", "App Store & Google Play publishing"] },
  {
    group: "Backend",
    items: ["Node.js", "NestJS", "Express.js", "Spring Boot", "Laravel", "Lumen"],
  },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  { group: "Cloud & Tools", items: ["AWS", "Docker", "Firebase", "Git", "Jira", "Trello"] },
  {
    group: "Practices",
    items: ["REST API design", "Auth & security", "Third-party integrations", "CI/CD", "Agile / Scrum", "Code review"],
  },
];

export const projects = [
  {
    name: "Real Estate",
    image: "/images/estate.png",
    desc: "Property listings app built with Next.js and Chakra UI, using live data from RapidAPI.",
    tech: ["Next.js", "Chakra UI", "RapidAPI"],
    github: "https://github.com/georgemwangi118/Real-estate-app",
    demo: "https://gm-real-estate.netlify.app/",
  },
  {
    name: "Admin Dashboard",
    image: "/images/dash.png",
    desc: "A responsive admin dashboard with charts and data tables, built with React, Material UI and Chart.js.",
    tech: ["React", "Material UI", "Chart.js"],
    github: "https://github.com/georgemwangi118/material-ui-dashboard",
    demo: "https://material-ui-dash.netlify.app/",
  },
  {
    name: "Bank Landing Page",
    image: "/images/bank.png",
    desc: "A modern, responsive landing page for a digital bank, built with React, Tailwind CSS and Vite.",
    tech: ["React", "Tailwind", "Vite"],
    github: "https://github.com/georgemwangi118/Bank-landingpage-ui",
    demo: "https://bank-landingpage-ui.netlify.app/",
  },
  {
    name: "Music Player",
    image: "/images/music.png",
    desc: "A music discovery and streaming UI built with React and Material UI, powered by RapidAPI.",
    tech: ["React", "Material UI", "RapidAPI"],
    github: "https://github.com/georgemwangi118/Music_App",
    demo: "https://afro-pop.netlify.app/",
  },
  {
    name: "Video Streaming App",
    image: "/images/youtube.png",
    desc: "A video browsing and playback app built with React and Material UI, using the YouTube API via RapidAPI.",
    tech: ["React", "Material UI", "RapidAPI"],
    github: "https://github.com/georgemwangi118/youtube-clone",
    demo: "https://youtube-clone-with-api.netlify.app/",
  },
];

export const education = {
  degree: "BSc Computer Science",
  school: "Rongo University",
};
