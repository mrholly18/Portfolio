// ============================================================
//  PORTFOLIO CONTENT
//  Edit this file to update the website. No design changes needed.
//  Add projects, skills, experience, certifications, or achievements
//  and the matching sections update automatically.
// ============================================================

export const profile = {
  name: "Allan McCarl E. Cabase",
  shortName: "Allan Cabase",
  initials: "AC",
  title: "Computer Science Student & Front-End Developer",
  school: "Taguig City University",
  location: "Taguig City, Metro Manila, Philippines",
  email: "allancabase13@gmail.com",
  phone: "09669170001",
  photo: "/profile.jpg",
  resume: "/Allan-Cabase-Resume.pdf",
  availability: "Open to internships & entry-level roles",
  intro:
    "I'm a BS Computer Science student at Taguig City University. I build clean, responsive websites and mobile apps, and I work with databases and computer vision.",
  heroLine:
    "I build clear, useful digital experiences — from responsive interfaces to data-driven systems.",
  quickNote: "Based in Taguig City · Available for opportunities",
};

export const about = {
  introduction: [
    "I'm a BS Computer Science student at Taguig City University. My coursework and thesis focus on web development, mobile apps, and databases.",
    "I like building clear interfaces and organized systems. I work well alone or in a team, and I pay close attention to detail.",
  ],
  interests: [
    "Front-end development",
    "Web & mobile apps",
    "UI and graphic design",
    "Computer vision & data",
    "Administrative support",
  ],
  strengths: [
    "Attention to detail",
    "Time management",
    "Communication",
    "Teamwork",
    "Adaptability",
  ],
  goals:
    "I want to grow as a front-end developer by working on real products. I'm open to internships and entry-level roles.",
  facts: [
    { label: "Based in", value: "Taguig City, Metro Manila" },
    { label: "University", value: "Taguig City University" },
    { label: "Program", value: "BS Computer Science" },
    { label: "Since", value: "2023 – Present" },
    { label: "Focus", value: "Web & mobile development" },
    { label: "Status", value: "Open to opportunities" },
  ],
};

export const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    school: "Taguig City University",
    place: "Taguig City, Metro Manila",
    period: "2023 – Present",
    note: "Coursework in web development, databases, and computer vision.",
  },
];

// Every skill below is supported by the resume or by the project materials.
export const skills = [
  {
    group: "Programming Languages",
    icon: "code",
    items: ["HTML/CSS", "JavaScript", "PHP", "Python"],
  },
  {
    group: "Frontend & Mobile",
    icon: "layout",
    items: ["React Native", "Expo", "Web interfaces", "Responsive layouts"],
  },
  {
    group: "Databases",
    icon: "database",
    items: ["PostgreSQL", "Supabase"],
  },
  {
    group: "Tools & Platforms",
    icon: "tools",
    items: [
      "GitHub",
      "Visual Studio Code",
      "Microsoft Azure",
      "Microsoft Office (Word, PowerPoint, Excel)",
    ],
  },
  {
    group: "Design",
    icon: "palette",
    items: ["Canva", "Photoshop", "Interface design"],
  },
  {
    group: "Other Technical",
    icon: "sparkles",
    items: ["YOLOv8 (computer vision)", "Interactive dashboards"],
  },
  {
    group: "Soft Skills",
    icon: "users",
    items: ["Communication", "Time management", "Teamwork", "Adaptability"],
  },
];

export const projects = [
  {
    id: "sipat",
    name: "SIPAT",
    category: "Thesis Project",
    type: "Full-Stack / Thesis",
    summary:
      "A mobile and web system that finds road damage with computer vision and maps hazards for the community.",
    purpose:
      "Help communities monitor road hazards using recorded rides and user reports. Severity is classified using DPWH standards.",
    role: "Designer / Front-end Developer",
    contribution:
      "I designed the interface and built the web dashboard for hazard maps, detection results, and community reports.",
    tech: ["React Native", "Expo", "YOLOv8", "PostgreSQL", "Microsoft Azure"],
    features: [
      "Mobile app that records video and GPS data.",
      "Computer vision that detects road damage and rates severity.",
      "Dashboard with hazard maps and detection summaries.",
      "Community feed with photo reports, votes, and comments.",
    ],
    images: [
      {
        src: "/projects/sipat-dashboard.webp",
        alt: "SIPAT dashboard showing hazard totals, severity charts, and recent reports",
        caption: "Hazard overview dashboard",
        width: 1600,
        height: 776,
      },
      {
        src: "/projects/sipat-feed.webp",
        alt: "SIPAT community feed with road hazard photo reports",
        caption: "Community report feed",
        width: 1600,
        height: 770,
      },
      {
        src: "/projects/sipat-map.webp",
        alt: "SIPAT hazard map showing detected road issues around Taguig",
        caption: "Interactive hazard map",
        width: 1600,
        height: 765,
      },
      {
        src: "/projects/sipat-home.webp",
        alt: "SIPAT landing page with the headline See the road ahead",
        caption: "Public landing page",
        width: 1600,
        height: 773,
      },
    ],
    cover: "/projects/sipat-dashboard.webp",
    coverAlt: "SIPAT road hazard dashboard",
    link: {
      label: "View on GitHub",
      url: "https://github.com/eduardodfran/sipat-ml",
      icon: "github",
    },
    featured: true,
  },
  {
    id: "courtready",
    name: "CourtReady",
    category: "Academic Project",
    type: "Web Development Project",
    summary: "A web app for finding and booking sports courts near you.",
    purpose: "Make it easy to find a nearby court and book a slot online.",
    role: "",
    contribution:
      "I built the interface and functionality with HTML, CSS, and JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"],
    features: [
      "Search and filter courts.",
      "See courts near your location.",
      "Book a court in a few steps.",
      "Clear navigation through the booking flow.",
    ],
    images: [],
    cover: "",
    coverAlt: "",
    coverStyle: "court",
    link: null,
    featured: false,
  },
  {
    id: "aj-signature-tubs",
    name: "A & J Signature Tubs",
    category: "Full-Stack Project",
    type: "Full-Stack Web Project",
    summary:
      "A food pre-order website with a customer storefront and a seller admin panel.",
    purpose:
      "Give a small food business a simple weekly pre-order system.",
    role: "Designer / Front-end Developer",
    contribution:
      "I designed the customer ordering experience and the seller management screens.",
    tech: ["HTML", "CSS", "JavaScript", "Supabase"],
    features: [
      "Customer storefront and seller admin panel.",
      "Weekly schedule with automatic order cutoffs.",
      "Menu availability, cart, payments, and delivery options.",
      "Real-time orders and records with Supabase.",
    ],
    images: [
      {
        src: "/projects/aj-tubs-home.webp",
        alt: "A and J Signature Tubs homepage with pre-order call to action",
        caption: "Customer storefront",
        width: 1000,
        height: 700,
      },
    ],
    cover: "/projects/aj-tubs-home.webp",
    coverAlt: "A and J Signature Tubs homepage",
    link: {
      label: "Visit Live Site",
      url: "https://aj-tubs.vercel.app/",
      icon: "external",
    },
    featured: false,
  },
];

export const objective =
  "I can handle clerical tasks, manage records, and support daily business operations. I work independently, stay organized, and communicate clearly, and I'm eager to grow in a Virtual Assistant role.";

export const resumeHighlights = [
  "Front-end development with HTML, CSS, and JavaScript",
  "React Native and Expo for mobile projects",
  "PostgreSQL and Supabase for database-backed systems",
  "Interface and graphic design with Canva and Photoshop",
  "Microsoft Office for documentation and reporting",
];

export const contact = {
  heading: "Let's work together",
  text:
    "I'm open to internships, entry-level roles, and project work. Email me if you'd like to talk.",
  note: "You can also download my resume.",
};

// Add entries here later. Empty sections stay hidden automatically.
export const experience = []; // { role, org, period, details: ["..."] }
export const certifications = []; // { name, issuer, year }
export const achievements = []; // { title, detail }

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];
