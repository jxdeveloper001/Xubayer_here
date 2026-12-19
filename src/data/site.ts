/**
 * Xubayer.Here — site content & configuration.
 *
 * Everything editable lives here: personal info, skills, projects,
 * education, career goals and services. Edit this file to update the site.
 * Content is Xubayer Ahmed's own supplied information, plus his real
 * public GitHub repositories (github.com/devxubs). Nothing is invented:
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
  /** His real GitHub avatar (github.com/devxubs) — replace with a portrait
   *  photograph when one is supplied. Never use stock/AI imagery of a person. */
  portrait: "https://avatars.githubusercontent.com/u/127086059?v=4",
  portraitAlt: "Xubayer Ahmed — GitHub avatar",
} as const;

export const socials = {
  /** The only contact / social link supplied. */
  github: "https://github.com/devxubs",
  githubHandle: "devxubs",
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
  description: string;
  tags: string[];
  url: string;
  /** Code-drawn card visual (no screenshots were supplied). */
  accent: string;
  mark: string;
};

/**
 * Real public repositories from github.com/devxubs only.
 * Descriptions are the repositories' own GitHub / README descriptions.
 */
export const projects: Project[] = [
  {
    id: "Xubs-date-picker",
    name: "Xubs Date Picker",
    category: "React Component",
    description:
      "MUI-themed React date picker with single, range and month-year modes, presets and drag selection.",
    tags: ["TypeScript", "React", "MUI"],
    url: "https://github.com/devxubs/Xubs-date-picker",
    accent: "#177245",
    mark: "31",
  },
  {
    id: "Xubs-color-picker",
    name: "Xubs Color Picker",
    category: "React Component",
    description:
      "Zero-dependency React color picker with 12 variants, hex/RGB/HSV/alpha, light/dark/auto themes.",
    tags: ["TypeScript", "React"],
    url: "https://github.com/devxubs/Xubs-color-picker",
    accent: "#7c3aed",
    mark: "#",
  },
  {
    id: "qr-toolkit",
    name: "QR Toolkit",
    category: "Web Tool",
    description:
      "An all-in-one QR Code platform to create, customize, scan, validate, and manage QR codes securely — everything runs locally in the browser.",
    tags: ["TypeScript", "QR Codes"],
    url: "https://github.com/devxubs/qr-toolkit",
    accent: "#111111",
    mark: "QR",
  },
  {
    id: "summit-kit",
    name: "Summit Kit",
    category: "Outdoor Kit Shop",
    description:
      "One-screen mountain outfitter hero with a scan-line try-on, fabric hotspots, close-up zoom, weather picker and bag drawer.",
    tags: ["React", "TypeScript", "MUI"],
    url: "https://github.com/devxubs/summit-kit",
    accent: "#b45309",
    mark: "▲",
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
