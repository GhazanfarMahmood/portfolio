/**
 * ─────────────────────────────────────────────────────────────
 *  All portfolio content lives here. Edit this file to make
 *  the site yours — no component changes needed.
 *  Anything marked TODO is a placeholder.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Ghazanfar Mahmood", // TODO
  shortName: "GM", // TODO: initials for the nav logo
  role: "Full Stack Developer",
  intro:
    "MERN Stack developer with 3+ years of experience building fast, scalable web applications with React, Next.js, Node.js and TypeScript, plus WordPress sites with Elementor, from pixel-perfect interfaces to the APIs and AI integrations behind them. Currently leading the front-end team at Stardomnow.",
  location: "Remote · Worldwide", // TODO
  email: "ghazanfarmahmood14@gmail.com", // TODO
  whatsapp: "+923085900270", // your number: country code + number, digits only
  whatsappMessage: "Hi Ghazanfar, I found your portfolio and would like to discuss a project.",
  resumeUrl: "/Ghazanfar_Mahmood_Resume.pdf", // TODO: link to a PDF in /public, e.g. "/resume.pdf"
  socials: {
    linkedin: "https://linkedin.com/in/ghazanfarmahmood", // TODO
    instagram: "https://www.instagram.com/theghazanfar.dev/", // TODO
    facebook: "https://www.facebook.com/profile.php?id=61596917136621", // TODO
    pinterest: "https://www.pinterest.com/ghazanfar_mahmood/", // TODO
  },
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  lead: "I build products end to end — and I care about how they feel.",
  paragraphs: [
    "I'm a Full Stack MERN developer with over three years of experience shipping modern web applications for startups, agencies and growing businesses. My sweet spot is the front end: clean architecture, scalable state management and interfaces that stay fast as products grow. I also build WordPress sites with Elementor that clients can easily manage themselves.",
    "On the back end I design REST APIs with Node.js and Express, model data in MongoDB, and integrate AI APIs and the third-party services real products depend on. As Front-End Team Lead at Stardomnow, I've set conventions, reviewed code and mentored developers so the whole team ships with confidence.",
  ],
  stats: [
    { value: "3+", label: "Years building for the web" },
    { value: "20+", label: "Projects delivered" }, // TODO: adjust
    { value: "Lead", label: "Front-end team at Stardomnow" },
  ],
  expertise: [
    "React.js & Next.js",
    "TypeScript & JavaScript",
    "Node.js & Express.js",
    "MongoDB",
    "REST API development & integration",
    "AI API integration",
    "Redux Toolkit & RTK Query",
    "WordPress & Elementor",
    "Responsive web design",
    "Front-end architecture",
    "Team collaboration & front-end leadership",
  ],
};

export type SkillGroup = {
  id: string;
  title: string;
  caption: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    caption: "Interfaces that are fast, accessible and a pleasure to use.",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    caption: "Reliable services and clean, documented APIs.",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    id: "database",
    title: "Database",
    caption: "Flexible data models built to scale.",
    skills: ["MongoDB"],
  },
  {
    id: "state",
    title: "State Management",
    caption: "Predictable state and smart server caching.",
    skills: ["Redux Toolkit", "RTK Query"],
  },
  {
    id: "tools",
    title: "Tools",
    caption: "The everyday toolkit behind every release.",
    skills: ["Git", "GitHub", "Postman", "VS Code", "MongoDB Compass"],
  },
  {
    id: "wordpress",
    title: "WordPress",
    caption: "Business sites and stores that clients can manage themselves.",
    // TODO: replace with the WordPress skills from your resume
    skills: ["WordPress", "Elementor", "WooCommerce", "Theme Customization", "Plugins", "ACF"],
  },
];

export type ProjectGroupId = "mern" | "react" | "wordpress" | "web";

/** The four tabs in the Projects section, in display order. */
export const projectGroups: { id: ProjectGroupId; label: string; blurb: string }[] = [
  { id: "mern", label: "MERN Stack", blurb: "Full-stack apps with MongoDB, Express, React and Node." },
  { id: "react", label: "React.js", blurb: "Rich front-end applications and dashboards." },
  { id: "wordpress", label: "WordPress", blurb: "Business sites and stores clients can manage themselves." },
  { id: "web", label: "HTML · CSS · JS", blurb: "Hand-coded, lightweight and fast static websites." },
];

export type PreviewKind = "ai tool" | "blog" | "booking" | "crypto data" | "marketing" | "corporate" | "website" | "shop" | "healthcare" | "landing" | "dashboard";

export type Project = {
  /** Which tab the project appears under */
  group: ProjectGroupId;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  /** Optional public repo link — the "Source" button only shows when set */
  githubUrl?: string;
  /** Optional screenshot in /public, e.g. "/projects/blog.jpg". Falls back to a generated preview. */
  image?: string;
  /**
   * Optional FULL-PAGE screenshot (one tall image of the whole site), e.g.
   * "/projects/inkwell-full.jpg". The preview modal scrolls it top to bottom.
   * No video needed. Falls back to a generated mock page.
   */
  scrollShot?: string;
  /** Optional short muted screen recording (mp4/webm) — used instead of scrollShot when set. */
  video?: string;
  /** Which generated mock UI to show when there is no screenshot */
  preview: PreviewKind;
  /** Hue variation for the generated preview */
  accent: "lime" | "green" | "mint";
};

/**
 * TODO: replace these with your real projects. The first project in each
 * group is shown large; the rest appear as cards beneath it. Three per
 * group keeps the tabs the same height so the page doesn't jump.
 */
export const projects: Project[] = [
  // ── MERN Stack ──────────────────────────────────────────
  {
    group: "mern",
    title: "EchovaStudio — AI Creator Studio",
    category: "Full-stack · Creator studio",
    description:
      "An all-in-one AI studio for voice, images and video that runs locally on Mac, Windows and Linux, so scripts, recordings and media never leave the user's computer.",
    highlights: ["Voice generation, cloning, transcription & dubbing", "Text-to-image generation and editing", "Runs locally on your own computer"],
    stack: ["TypeScript", "Next.js", "Node.js", "Express.js", "MongoDB", "Redux Toolkit"],
    liveUrl: "https://www.echovastudio.com/",
    image : "/projects/echova-studio.webp",
    scrollShot : "/projects/echova-studio-full-screenshot.jpg",
    preview: "ai tool",
    accent: "lime",
  },
  {
    group: "mern",
    title: "Revision — Blogging & Content Platform",
    category: "Full-stack · Blogging platform",
    description:
      "A full-stack blogging platform with a custom admin panel for managing posts, categories and writer profiles, with secure login, cloud media storage, email services and built-in analytics.",
    highlights: ["Custom admin panel & content management", "JWT authentication & writer profiles", "Analytics dashboard with ApexCharts"],
    stack: ["Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Redux Toolkit", "Cloudinary", "Brevo"],
    liveUrl: "https://blog-p4b4-plum.vercel.app/",
    image : "/projects/revision.webp",
    scrollShot : "/projects/revision-full-screenshot.jpg",
    preview: "blog",
    accent: "green",
  },
  {
    group: "mern",
    title: "Sportr — Coach Booking Platform",
    category: "Booking · Sports & fitness",
    description:
      "A sports coaching platform where people can discover gym trainers and sports coaches, filter by category and book sessions, backed by a Node.js and MongoDB API.",
    highlights: ["Coach discovery with category filtering", "Dynamic trainer listings & booking flow", "Secure JWT authentication"],
    stack: ["React.js", "JavaScript", "Node.js", "Express.js", "MongoDB", "JWT"],
    liveUrl: "https://www.sportrapp.com/",
    image : "/projects/sporter.webp",
    scrollShot : "/projects/sporter-full-screenshot.jpg",
    preview: "booking",
    accent: "mint",
  },



  // ── React.js ────────────────────────────────────────────
  {
    group: "react",
    title: "Cryptoplace — Crypto Rate Tracker",
    category: "React · Real-time data",
    description:
      "A real-time cryptocurrency tracker that pulls live prices from the CoinGecko API, with prices in multiple currencies and interactive charts for each coin.",
    highlights: ["Live prices with real-time updates", "Multi-currency price switching", "Interactive price charts per coin"],
    stack: ["React.js", "JavaScript", "Context API", "React Router", "CoinGecko API", "Google Charts"],
    liveUrl: "https://crypto-currency-trading.vercel.app/",
    image : "/projects/cryptoplace.webp",
    scrollShot : "/projects/cryptoplace-full-screen.jpg",
    preview: "crypto data",
    accent: "green",
  },
  {
    group: "react",
    title: "Zeropark — Ad Platform Front End",
    category: "React · Ad-tech platform",
    description:
      "Built front-end features for Zeropark, a high-performance advertising platform that has driven 20M+ conversions and $15M+ in publisher payouts.",
    highlights: ["Feature development in a large React codebase", "State management with Redux Toolkit", "Responsive UI with Ant Design & Sass"],
    stack: ["React.js", "JavaScript", "Redux Toolkit", "React Router", "Ant Design", "Sass"],
    liveUrl: "https://zeropark.netlify.app/",
    image : "/projects/zeropark.webp",
    scrollShot : "/projects/zeropark-full-screenshot.jpg",
    preview: "marketing",
    accent: "lime",
  },
  {
    group: "react",
    title: "Stardom Now — Group Corporate Website",
    category: "React · Corporate website",
    description:
      "The corporate website for Stardom Now, a multi-industry group running 20+ brands across travel, property, outsourcing, digital services and packaging in six markets. It presents each division, service and brand in one clear, responsive experience.",
    highlights: ["Division and service pages for 8 business lines", "Brand showcase for 20+ group brands", "Responsive, typed component architecture"],
    stack: ["React.js", "TypeScript", "React Router", "Tailwind CSS", "Framer Motion", "Lucide Icons"],
    liveUrl: "https://stardomnow.com/",
    image: "/projects/stardomnow.webp",
    scrollShot: "/projects/stardomnow-full-screenshot.jpg",
    preview: "corporate",
    accent: "mint",
  },

  // ── WordPress ───────────────────────────────────────────
  {
    group: "wordpress",
    title: "PC Auto Body — Collision Repair Website",
    category: "WordPress · Local business",
    description:
      "A responsive WordPress website for a Santa Clara auto body and collision repair shop with 151+ Google reviews. Dedicated pages showcase each of its six services, from collision repair and auto painting to dent removal and vehicle restoration.",
    highlights: ["Dedicated pages for 6 repair services", "Built with WordPress & Elementor", "Mobile-friendly layout for local customers"],
    stack: ["WordPress", "PHP", "CSS"],
    liveUrl: "https://pcautobodyshop.com/",
    image: "/projects/pc-auto.webp",
    scrollShot: "/projects/pc-auto-full-screenshot.jpg",
    preview: "website",
    accent: "green",
  },
  {
    group: "wordpress",
    title: "South East Windows & Doors — Manufacturer Website",
    category: "WordPress · Home improvement",
    description:
      "A responsive WordPress website for a Buckinghamshire UPVC and aluminium windows and doors manufacturer with 40+ years in business. It showcases nine product lines, a filterable work gallery and a trade-customer section, all built to turn visitors into quote requests.",
    highlights: ["Product pages for 9 window & door ranges", "Filterable masonry work gallery", "Live Google reviews & location map"],
    stack: ["WordPress", "Breakdance", "Google Maps"],
    liveUrl: "https://staging.thebalancework.com/",
    image: "/projects/south-east.webp",
    scrollShot: "/projects/south-east-full-screenshot.jpg", // TODO: check this matches your file name
    preview: "shop",
    accent: "lime",
  },
  {
    group: "wordpress",
    title: "Clearview — Health & Wellness Group",
    category: "WordPress · Healthcare",
    description:
      "A responsive WordPress website for a Massachusetts mental health practice with two locations. It presents therapy, telehealth and medication management services, accepted insurances, patient reviews, a blog and an appointment request form, all designed to feel calm and trustworthy.",
    highlights: ["Service, insurance & FAQ sections for new patients", "Appointment request form with SMS consent", "Smooth GSAP animations & review sliders"],
     stack: ["WordPress", "Breakdance", "Rank Math SEO", "Google Analytics"],
    liveUrl: "https://clearviewma.com/",
    image: "/projects/clearview.webp",
    scrollShot: "/projects/clearview-full-screenshot.jpg",
    preview: "healthcare",
    accent: "mint",
  },

  // ── HTML · CSS · JS ─────────────────────────────────────
  {
    group: "web",
    title: "Zaitoon Travel — Premium Umrah Packages",
    category: "HTML · CSS · JS · Travel",
    description:
      "A premium Hajj and Umrah travel website for a UK agency trusted by 50K+ pilgrims. It presents dozens of 3-, 4- and 5-star packages by month and season, with pricing, hotel details, flight options and a custom-quote enquiry form, hand-built for speed on every device.",
    highlights: ["Package cards with pricing, hotels & departure airports", "Custom quote enquiry form with captcha", "FAQ accordion & testimonial slider in vanilla JS"],
    stack: ["HTML", "CSS", "JavaScript", "REST APIs"],
    liveUrl: "https://www.zaitoontravel.co.uk/",
    image: "/projects/zaitoon-travel.webp",
    scrollShot: "/projects/zaitoon-travel-full-screenshot.jpg", // TODO: check this matches your file name
    preview: "landing",
    accent: "lime",
  },
  {
    group: "web",
    title: "AlHaram Travel — Hajj & Umrah Packages",
    category: "HTML · CSS · JS · Travel",
    description: "A Hajj and Umrah travel website for a UK agency with 15+ years of experience and a 5.0/5 rating from 4,400+ Yell reviews. It presents 4- and 5-star packages, halal-friendly holiday add-ons, a personalised quote form and a detailed FAQ to guide first-time pilgrims.",
    highlights: ["Review badges from Trustpilot, Yell & SiteJabber", "Package cards grouped by hotel rating", "20+ question FAQ accordion & quote form"],
    stack: ["HTML", "CSS", "JavaScript", "REST APIs"],
    liveUrl: "https://www.alharamtravel.co.uk/",
    image: "/projects/alharam-travel.webp",
    scrollShot: "/projects/alharam-travel-full-screenshot.jpg",
    preview: "website",
    accent: "green",
  },
  {
    group: "web",
    title: "Custom Boxes Inc — Custom Packaging Website",
    category: "HTML · CSS · JS · E-commerce",
    description: "A packaging website for a US custom box manufacturer, guiding businesses from box style and material to printing, finishes and pricing. It features a detailed custom-quote form with size inputs and artwork upload, browsable packaging categories and a step-by-step ordering process.",
    highlights: ["Custom quote form with dimensions & artwork upload", "Browsable categories, box styles & materials", "Brand logo carousel & FAQ accordion"],
    stack: ["HTML", "CSS", "JavaScript", "REST APIs"],
    liveUrl: "https://www.customboxesinc.com/",
    image: "/projects/customboxesinc.webp",
    scrollShot: "/projects/customboxesinc-full-screenshot.jpg",
    preview: "dashboard",
    accent: "mint",
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: "Web Application Developer · Front-End Team Lead",
    company: "StardomNow",
    period: "Oct 2024 — Present",
    location: "Lahore, Pakistan · On-site",
    summary:
      "Leading the front-end team while building MERN Stack web applications end to end — responsive, scalable interfaces with React.js, Next.js and TypeScript, backed by REST APIs in Node.js and Express.",
    responsibilities: [
      "Lead the front-end team through planning, code reviews and shared coding standards",
      "Build responsive, scalable interfaces with React.js, Next.js and TypeScript",
      "Develop REST APIs with Node.js and Express.js, using MongoDB",
    ],
    achievements: [
      "Built EchovaStudio, an AI platform combining voice, image and video tools, including voice cloning, transcription and video dubbing via the ElevenLabs API",
      "Developed myChauffeur, a premium chauffeur booking platform with 8+ services across 7+ major cities and a responsive, animated UI",
    ],
    stack: ["React.js", "Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "ElevenLabs API"],
  },
  {
    role: "Frontend Developer",
    company: "XiramSoft",
    period: "Feb 2024 — Sep 2024",
    location: "Lahore, Pakistan · On-site",
    summary:
      "Built responsive React.js and JavaScript interfaces for client products, from a large-scale advertising platform to WordPress business websites.",
    responsibilities: [
      "Developed front-end features in React.js with Redux Toolkit and React Router",
      "Built responsive layouts with HTML, CSS, Sass and Ant Design",
      "Created WordPress websites with Elementor for business clients",
    ],
    achievements: [
      "Shipped front-end features for Zeropark, a high-performance advertising platform",
      "Built PC Auto Body, a responsive WordPress website for a Santa Clara auto body repair shop with 6 services",
    ],
    stack: ["React.js", "JavaScript", "Redux Toolkit", "React Router", "Ant Design", "Sass", "WordPress", "Elementor"],
  },
  {
    role: "React.js Intern",
    company: "Internee.pk",
    period: "Dec 2023 — Feb 2024",
    location: "Remote",
    summary:
      "Built React.js projects as part of a structured internship focused on components, state management and front-end best practices.",
    responsibilities: [
      "Built reusable React components and multi-page interfaces",
      "Worked with hooks, state management and API integration",
    ],
    achievements: ["Completed the internship and earned a certificate (Credential ID FR-212)"],
    stack: ["React.js", "JavaScript", "HTML", "CSS"],
  },
  {
    role: "Web Development Intern",
    company: "CodSoft",
    period: "Oct 2023 — Nov 2023",
    location: "Remote",
    summary:
      "Completed a web development internship building responsive websites with core front-end technologies.",
    responsibilities: [
      "Built responsive web pages with HTML, CSS and JavaScript",
      "Completed task-based projects following modern layout practices",
    ],
    achievements: ["Completed the internship and earned a certificate (Credential ID de5d966)"],
    stack: ["HTML", "CSS", "JavaScript"],
  },
];