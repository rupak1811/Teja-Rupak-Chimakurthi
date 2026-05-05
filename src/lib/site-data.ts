export const profile = {
  name: "Teja Rupak Chimakurthi",
  shortName: "Teja Rupak",
  role: "Full Stack Developer | AI Engineer | Cloud Enthusiast",
  typingLine: "Full Stack Developer | AI Engineer | Cloud Builder",
  location: "Eluru, Andhra Pradesh, India",
  email: "rupakchimakurthi1811@gmail.com",
  phone: "+91-9398098589",
  objective:
    "Passionate about full-stack software development, AI-powered solutions, and cloud-native engineering. I build scalable, intelligent, and user-centric applications that drive real-world impact across web and mobile ecosystems.",
  resumePath: "/resume.pdf",
  imagePath: "/profile.png",
  social: {
    github: "https://github.com/rupak1811",
    linkedin: "https://www.linkedin.com/in/teja-rupak-ch-30aa8127b/",
    email: "mailto:rupakchimakurthi1811@gmail.com",
  },
} as const;

export const skillGroups = [
  {
    label: "Programming",
    items: ["Java", "JavaScript", "C"],
  },
  {
    label: "Web",
    items: ["Node.js", "Express.js", "TypeScript", "React", "Clerk"],
  },
  {
    label: "Mobile",
    items: ["React Native", "Flutter", "Expo"],
  },
  {
    label: "Cloud & Tools",
    items: [
      "GCP",
      "MySQL",
      "MongoDB",
      "Vercel",
      "Render",
      "Postman",
      "GitHub",
      "Android Studio",
    ],
  },
] as const;

export const experiences = [
  {
    id: "hydrozn",
    title: "GCP Developer",
    company: "Hydrozn",
    period: "Nov 2025 – Present",
    points: [
      "Built scalable full-stack applications",
      "Designed REST APIs",
      "Deployed on GCP with CI/CD",
      "Optimized performance and reliability",
    ],
  },
  {
    id: "90heal",
    title: "Software Developer Intern",
    company: "90Heal",
    period: "Apr 2025 – Oct 2025",
    points: [
      "Led a team of 6 developers",
      "Built a cross-platform Flutter app",
      "Managed Firebase backend",
    ],
  },
  {
    id: "blackbucks",
    title: "Full Stack Developer Intern",
    company: "Black Bucks Pvt Ltd",
    period: "May 2025 – July 2025",
    points: [
      "Built a MERN freelance platform",
      "Developed an analytics dashboard",
      "Designed scalable backend APIs",
    ],
  },
] as const;

export const projects = [
  {
    id: "90heal-ai-coach",
    title: "90Heal – AI Coaching Application",
    tech: ["Flutter", "Dart", "Python", "GCP", "Firebase", "REST APIs"],
    description:
      "AI-powered career guidance and mental wellness coaching app built as a scalable cross-platform product.",
    bullets: [
      "Built a full-scale cross-platform Flutter application for AI-driven coaching",
      "Engineered an AI Interview Coach by fine-tuning an LLM for mock interviews and real-time feedback",
      "Deployed backend AI services on GCP and integrated with Flutter via REST APIs",
      "Designed scalable architecture for real-time data processing and user interaction",
    ],
    featured: true,
    category: "AI + Cloud + Mobile",
    section: "featured",
    liveUrl: null as string | null,
    repoUrl: null as string | null,
  },
  {
    id: "screen-ai",
    title: "AI Screen Recording Tool",
    tech: ["MERN", "WebRTC", "Socket.io", "FFmpeg"],
    description:
      "Real-time recording with a low-latency streaming pipeline and multi-tab capture.",
    bullets: [
      "Real-time recording system",
      "Low-latency streaming pipeline",
      "Multi-tab recording",
    ],
    featured: true,
    category: "Full Stack + Real-time",
    section: "featured",
    liveUrl: null as string | null,
    repoUrl: null as string | null,
  },
  {
    id: "book-reviews",
    title: "Book Review Platform",
    tech: ["MERN", "JWT", "Tailwind"],
    description:
      "Full-featured reviews with auth, discovery, and polished CRUD flows.",
    bullets: [
      "Authentication system",
      "Search, filter, and sorting",
      "CRUD review system",
    ],
    featured: true,
    category: "Full Stack Web",
    section: "featured",
    liveUrl: null as string | null,
    repoUrl: null as string | null,
  },
  {
    id: "medication-reminder",
    title: "Medication Adherence & Reminder System",
    tech: ["Java", "Kotlin", "Room DB", "Android Notifications"],
    description:
      "Android-first medication manager with reminders, adherence tracking, and caretaker-friendly sharing flows.",
    bullets: [
      "Medication tracking and dose adherence timelines",
      "Push notifications for reminders and missed schedules",
      "Offline-first persistence with Room Database",
      "Caretaker sharing feature for collaborative monitoring",
    ],
    featured: false,
    category: "Mobile Healthcare",
    section: "mobile",
    liveUrl: null as string | null,
    repoUrl: null as string | null,
  },
  {
    id: "job-application-portal",
    title: "Job Application Portal",
    tech: ["React Native", "Expo", "Firebase"],
    description:
      "Mobile job portal with instant role updates, profile workflows, and resume management.",
    bullets: [
      "Resume upload and profile workflow",
      "Firebase authentication and secure account flows",
      "Real-time job update feed and status visibility",
    ],
    featured: false,
    category: "Mobile Career Tech",
    section: "mobile",
    liveUrl: null as string | null,
    repoUrl: null as string | null,
  },
  {
    id: "project-management-app",
    title: "Project Management App",
    tech: ["React Native", "Expo", "Firebase", "Redux"],
    description:
      "Task planning mobile workspace with real-time sync and structured state management.",
    bullets: [
      "Task planning, assignment, and tracking workflows",
      "Real-time updates for team collaboration",
      "Redux-based state management for complex UI flows",
    ],
    featured: false,
    category: "Mobile Productivity",
    section: "mobile",
    liveUrl: null as string | null,
    repoUrl: null as string | null,
  },
  {
    id: "cat-fact-api",
    title: "Cat Fact API App",
    tech: ["Flutter", "REST API", "Dio"],
    description:
      "Lightweight API app focused on resilient fetch logic, clean loading states, and responsive presentation.",
    bullets: [
      "REST API integration with Dio",
      "Loading indicators and polished async states",
      "Robust error handling and retry-friendly UX",
      "Responsive layout for multiple screen sizes",
    ],
    featured: false,
    category: "API + UI Mini App",
    section: "web-api",
    liveUrl: null as string | null,
    repoUrl: null as string | null,
  },
] as const;

export const education = {
  degree: "B.Tech – Computer Science & Design",
  school: "SRKR Engineering College",
  period: "2022 – 2026",
  cgpa: "7.96",
} as const;

export const achievements = [
  {
    title: "HackeroverFlow2k24",
    detail: "Hackathon — Consolation Winner",
    icon: "trophy" as const,
  },
  {
    title: "Generative AI",
    detail: "Microsoft + LinkedIn Certification",
    icon: "sparkles" as const,
  },
  {
    title: "MERN Stack",
    detail: "Certified MERN Stack Developer",
    icon: "badge" as const,
  },
] as const;

export const techStackFloat = [
  { name: "React", abbr: "Rc" },
  { name: "TypeScript", abbr: "TS" },
  { name: "Node.js", abbr: "Nd" },
  { name: "GCP", abbr: "Gc" },
  { name: "MongoDB", abbr: "Mg" },
  { name: "Flutter", abbr: "Ft" },
  { name: "WebRTC", abbr: "Wb" },
  { name: "Express", abbr: "Ex" },
  { name: "Firebase", abbr: "Fb" },
  { name: "MySQL", abbr: "My" },
  { name: "Docker", abbr: "Dk" },
  { name: "Git", abbr: "Gt" },
] as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#achievements", label: "Awards" },
  { href: "#contact", label: "Contact" },
] as const;
