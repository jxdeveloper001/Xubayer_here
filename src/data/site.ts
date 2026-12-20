/**
 * Xubayer.Here — site content & configuration.
 *
 * Everything editable lives here: personal info, skills, projects,
 * education, career goals and services. Edit this file to update the site.
 * Content is Xubayer Ahmed's own supplied information, plus the
 * live projects supplied for the projects marquee. Nothing is invented:
 * no email or phone is listed because none was supplied.
 */

export const site = {
  name: "Xubayer.Here",
  owner: "Xubayer Ahmed",
  role: "Full-Stack Web Developer",
  tagline: "Building Modern Digital Experiences Through Code.",
  heroIntro:
    "Building Modern Digital Experiences Through Code. I specialize in React.js, Next.js, TypeScript, Node.js, and database technologies.",
  description:
    "Explore the personal portfolio of Xubayer Ahmed — a self-taught Full-Stack Web Developer building modern, responsive, and scalable web applications with React.js, Next.js, TypeScript and Node.js.",
  url: "https://xubayer-here.vercel.app",
  /** Xubayer Ahmed's real profile photograph, supplied by the owner. */
  portrait: "/profile.jpg",
  portraitAlt: "Xubayer Ahmed — Full-Stack Web Developer",
} as const;

export const socials = {
  /** Facebook profile, supplied by the owner. */
  facebook: "https://www.facebook.com/share/1ZnMZPk5Xe/",
  /** GitHub — jxdeveloper001, as supplied by the owner. */
  github: "https://github.com/jxdeveloper001",
  githubHandle: "jxdeveloper001",
  /** WhatsApp number, supplied by the owner. */
  whatsapp: "+880 1325-584606",
  whatsappLink: "https://wa.me/8801325584606",
} as const;

export const about = [
  "I'm Xubayer Ahmed, a self-taught Full-Stack Web Developer passionate about building modern, responsive, and scalable web applications.",
  "I specialize in React.js, Next.js, TypeScript, Node.js, and database technologies. I enjoy solving real-world problems, developing user-friendly interfaces, and creating complete web solutions.",
] as const;

export const skills = [
  {
    group: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Material UI (MUI)",
    ],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "Socket.IO", "GraphQL"],
  },
  {
    group: "Database",
    items: ["MySQL", "MongoDB", "Firebase", "Prisma ORM"],
  },
  {
    group: "CMS & E-commerce",
    items: ["WordPress", "Elementor", "WooCommerce"],
  },
  {
    group: "Tools",
    items: ["Git", "GitHub"],
  },
] as const;

export type Project = {
  id: string;
  name: string;
  category: string;
  image: string;
  url: string;
};

/**
 * Projects shown in the animated projects marquee — desktop (PC)
 * screenshots of each live website's home screen, linking to the
 * live site. Exactly these five, as supplied by the owner.
 */
export const projects: Project[] = [
  {
    id: "lifey",
    name: "Lifey",
    category: "Fashion E-commerce",
    image: "/projects/lifey.jpg",
    url: "https://lifey-fashion.vercel.app/#/",
  },
  {
    id: "jexave",
    name: "Jexave",
    category: "Expense Tracker",
    image: "/projects/jexave.jpg",
    url: "https://jexave.vercel.app/",
  },
  {
    id: "daliya",
    name: "Daliya",
    category: "Grocery E-commerce",
    image: "/projects/daliya.jpg",
    url: "https://daliya-lake.vercel.app/",
  },
  {
    id: "jinary",
    name: "Jinary",
    category: "Binary Translator",
    image: "/projects/jinary.jpg",
    url: "https://jinary.vercel.app/",
  },
  {
    id: "qr-toolkit",
    name: "QR Toolkit",
    category: "QR Code Tool",
    image: "/projects/qr-toolkit.jpg",
    url: "https://devxub-qr-toolkit.vercel.app/",
  },
];

export const education = [
  {
    period: "Completed",
    title: "Class 10",
    label: "Education",
    labelStyle: "dark" as const,
  },
  {
    period: "Self-taught",
    title: "Web Developer",
    label: "Independent study",
    labelStyle: "neutral" as const,
  },
  {
    period: "Ongoing",
    title: "Continuously learning",
    label: "Practical projects",
    labelStyle: "green" as const,
  },
] as const;

export const services = [
  {
    title: "Custom Website Development",
    icon: "globe" as const,
    tile: "</>",
    radius: "15px 15px 15px 5px",
  },
  {
    title: "Full-Stack Web Application Development",
    icon: "layers" as const,
    tile: "TS",
    radius: "15px 15px 5px",
  },
  {
    title: "React & Next.js Development",
    icon: "code" as const,
    tile: "N",
    radius: "15px 5px 5px 15px",
  },
  {
    title: "REST API Development",
    icon: "server" as const,
    tile: "API",
    radius: "5px 15px 15px",
  },
  {
    title: "Database Integration",
    icon: "database" as const,
    tile: "SQL",
    radius: "15px 15px 15px 5px",
  },
  {
    title: "WordPress Development",
    icon: "layout" as const,
    tile: "WP",
    radius: "15px 15px 5px",
  },
  {
    title: "WooCommerce E-commerce Development",
    icon: "cart" as const,
    tile: "Woo",
    radius: "15px 5px 5px 15px",
  },
  {
    title: "Responsive UI Development",
    icon: "smartphone" as const,
    tile: "UI",
    radius: "5px 15px 15px",
  },
] as const;

/**
 * Career goals — the five roles Xubayer supplied, each shown with the
 * relevant skills from his own skills list. No testimonials: none were
 * supplied, so none are invented.
 */
export const careerGoals = [
  {
    role: "Full-Stack Developer",
    detail: "React.js, Next.js, TypeScript, Node.js and database technologies — complete web solutions, front to back.",
    label: "Career goal",
  },
  {
    role: "React.js Developer",
    detail: "React.js with TypeScript, Tailwind CSS and Material UI (MUI) — user-friendly, responsive interfaces.",
    label: "Career goal",
  },
  {
    role: "Next.js Developer",
    detail: "Next.js applications built to be modern, responsive, and scalable.",
    label: "Career goal",
  },
  {
    role: "Backend Developer",
    detail: "Node.js, Express.js, REST APIs, Socket.IO and GraphQL, with MySQL, MongoDB, Firebase and Prisma ORM.",
    label: "Career goal",
  },
  {
    role: "Junior Software Developer",
    detail: "Self-taught and continuously learning through practical projects and independent study.",
    label: "Career goal",
  },
] as const;
