export const site = {
  name: "Bhupesh Sharma",
  role: "Full Stack Engineer",
  stackLine: "Next.js · Node.js · PostgreSQL · React Native · AWS",
  location: "Gangtok, Sikkim",
  availability: "Open to remote",
  email: "Techbhupesh@gmail.com",
  phone: "+91 97338 14168",
  phoneHref: "tel:+919733814168",
  resumeHref: "/BhupeSharma.pdf",
  links: {
    linkedin: "https://linkedin.com/in/bhupesh-sharma",
    github: "https://github.com/Bhupesh2sharma",
    website: "https://bhupesharma.dev",
  },
  photos: {
    portrait: "/photos/portrait.webp",
  },
} as const;

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export const about = {
  kicker: "A short note",
  paragraphs: [
    "I have spent the last year and a half shipping production software on a four-person EdTech team, and three years running a small studio out of Gangtok. The through-line is the same: take a product from the schema to a release, then keep it running.",
    "Most of my work sits in Next.js, Node.js, and PostgreSQL, with React Native and AWS when the job needs it. I am used to small teams, async communication, and owning a feature without someone else picking up the messy middle.",
  ],
};

export const experience = [
  {
    company: "SpacedRevision",
    kind: "EdTech startup",
    role: "Full Stack Engineer",
    period: "Apr 2025 — Present",
    location: "Remote",
    bullets: [
      "Build and maintain the core learning platform with a team of four, across backend services and user-facing features.",
      "Designed REST APIs in Node.js and Express on MySQL for course delivery, progress tracking, and admin workflows, with JWT auth and role-based access for students, instructors, and admins.",
      "Rebuilt the course catalogue and marketing site in Next.js with server-side rendering, which improved load times and search visibility.",
      "Shipped the React Native app to production, including offline-tolerant state and a design system shared with the web app.",
      "Added Redis caching on the busiest read endpoints and cut average response time on those routes by about a third.",
      "Moved releases onto Docker on AWS EC2 with Jenkins CI/CD, replacing a manual process, and wired in third-party AI APIs for content generation and study plans.",
    ],
  },
  {
    company: "Waglogy",
    kind: "Web development studio",
    role: "Founder & Lead Developer",
    period: "2022 — Present",
    location: "Gangtok, Sikkim",
    bullets: [
      "Founded and run a small studio. Delivered 10+ client projects across e-commerce, hospitality, and local services.",
      "Owned the full cycle: requirements, architecture, MERN/PERN implementation, deployment, and post-launch support.",
      "Managed production infrastructure on AWS and VPS, and handled scoping, estimation, and delivery to fixed deadlines without supervision.",
    ],
  },
  {
    company: "Bytesberry Technologies",
    kind: "Internship",
    role: "Full Stack Developer Intern",
    period: "Feb 2025 — Apr 2025",
    location: "",
    bullets: [
      "Built a headless CMS on the PERN stack, including the content-modelling layer and multi-platform delivery APIs.",
      "Designed role-based access for multi-tenant editing, and tightened PostgreSQL queries to improve response times.",
    ],
  },
  {
    company: "National Informatics Centre",
    kind: "Internship",
    role: "Full Stack Developer Intern",
    period: "Dec 2023 — Jan 2024",
    location: "",
    bullets: [
      "Contributed to the Land Revenue Management System, a government records digitisation project.",
      "Developed backend APIs and implemented authentication and data handling for sensitive citizen records.",
    ],
  },
] as const;

// To add a project, copy the template comment at the bottom of this array.
// For a screenshot, drop the file at public/photos/projects/<name>.jpg and set `image`.
export const projects = [
  {
    name: "Rhoddo",
    tagline: "Event discovery and ticketing",
    description:
      "An event booking platform for Sikkim. React Native app on Google Play, with a Node.js and PostgreSQL API for listings, tiered tickets, and QR entry passes. I built the data model, the API, the mobile client, and the organiser portal, then took the app through Play Store review and release.",
    stack: ["React Native", "Node.js", "PostgreSQL"],
    image: "/photos/projects/rhoddo.webp",
    links: [
      { label: "rhoddo.com", href: "https://rhoddo.com" },
    ],
  },
  {
    name: "Himato",
    tagline: "AI-assisted travel planning",
    description:
      "A trip planning and booking platform for Sikkim tourism. Next.js and Node.js, with itinerary search, a payment gateway, and an operator dashboard. Includes a recommendation layer that builds trip suggestions from preferences and trip length.",
    stack: ["Next.js", "Node.js"],
    image: "/photos/projects/himato.webp",
    links: [
      { label: "himato.in", href: "https://himato.in" },
    ],
  },
  {
    name: "SpacedRevision",
    tagline: "Spaced-repetition learning platform",
    description:
      "The EdTech platform I build at work: a learning tool that uses spaced repetition to improve retention and exam performance. Next.js web app and a React Native mobile app on a shared design system, backed by Node.js and MySQL with Redis caching, JWT auth, role-based access for students and instructors, and third-party AI APIs for content and study plans.",
    stack: ["Next.js", "React Native", "Node.js", "MySQL", "Redis", "AWS"],
    image: "/photos/projects/spacedrevision.webp",
    links: [
      { label: "spacedrevision.com", href: "https://www.spacedrevision.com" },
    ],
  },
  {
    name: "Maple Leaf Tours & Travels",
    tagline: "Tour operator website and booking",
    description:
      "A website for a Gangtok-based tour operator running curated Sikkim travel packages. Presents destinations and itineraries across the eastern Himalayas with an online booking flow and enquiry handling. Built and delivered end to end through the studio.",
    stack: ["Next.js", "Node.js"],
    image: "/photos/projects/mapleleaf.webp",
    links: [
      {
        label: "mapleleaftourstravels.com",
        href: "https://www.mapleleaftourstravels.com",
      },
    ],
  },
  // Add a new project by copying this shape:
  // {
  //   name: "",
  //   tagline: "",
  //   description: "",
  //   stack: ["", ""],
  //   image: "", // "/photos/projects/<name>.jpg" — leave "" to show a placeholder
  //   links: [{ label: "", href: "" }],
  // },
] as const;

export const skills = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "PHP", "Dart", "C/C++"],
  },
  {
    label: "Frontend",
    items: ["Next.js (SSR/SSG)", "React", "React Native", "Tailwind CSS"],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Express",
      "REST APIs",
      "JWT auth",
      "Role-based access control",
    ],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    label: "Cloud & DevOps",
    items: ["AWS (EC2, S3)", "Docker", "Jenkins CI/CD", "Nginx", "Linux"],
  },
  {
    label: "Other",
    items: ["Git", "Postman", "Figma", "Agile/Scrum", "AI API integration"],
  },
] as const;

export const education = {
  degree: "B.Tech, Computer Science & Engineering",
  school: "Sikkim Institute of Science and Technology",
  place: "Sikkim University",
  year: "Graduated 2025",
} as const;
