export interface Project {
  number: string;
  title: string;
  category: "AI & Bots" | "Web & Systems" | "Production & Tools";
  description: string;
  tags: string[];
  image: string;
  href: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    number: "01",
    title: "TG Research Bot",
    category: "AI & Bots",
    description: "AI-assisted research and Telegram notification workflow built to collect useful information and deliver automated updates.",
    tags: ["Python", "Gemini", "Ollama", "Telegram"],
    image: "/projects/tg-research.svg",
    href: "https://github.com/nhemchan98",
    featured: true
  },
  {
    number: "02",
    title: "Weather Telegram Bot",
    category: "AI & Bots",
    description: "Weather monitoring bot with automated notifications and a lightweight backend workflow.",
    tags: ["Node.js", "TypeScript", "Hono", "SQLite"],
    image: "/projects/weather.svg",
    href: "https://github.com/nhemchan98/weather-tg-bot",
    featured: true
  },
  {
    number: "03",
    title: "KNG Electronics",
    category: "Web & Systems",
    description: "E-commerce and business system concept for an electronics shop, including products, orders and payment workflow.",
    tags: ["Astro", "Node.js", "Hono", "PostgreSQL"],
    image: "/projects/kng.svg",
    href: "https://github.com/nhemchan98",
    featured: true
  },
  {
    number: "04",
    title: "Content Generator",
    category: "Web & Systems",
    description: "A practical web application for generating reusable social and business content from structured templates.",
    tags: ["Node.js", "Hono", "SQLite", "AI"],
    image: "/projects/content-generator.svg",
    href: "https://github.com/nhemchan98",
    featured: false
  },
  {
    number: "05",
    title: "MP4Box Splitter",
    category: "Production & Tools",
    description: "Desktop utility for splitting video files into smaller parts through a simple workflow.",
    tags: ["Python", "Desktop", "Video"],
    image: "/projects/mp4box.svg",
    href: "https://github.com/nhemchan98",
    featured: false
  },
  {
    number: "06",
    title: "Live Production Tools",
    category: "Production & Tools",
    description: "Technical workflows around vMix, RTMP, FFmpeg, PCs, cameras and reliable live streaming.",
    tags: ["vMix", "RTMP", "FFmpeg", "Windows"],
    image: "/projects/live.svg",
    href: "https://github.com/nhemchan98",
    featured: false
  }
];
