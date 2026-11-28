export interface Project {
  number: string;
  title: string;
  category: "AI & Bots" | "Web & Systems" | "Production & Tools";
  year: string;
  role: string;
  status: string;
  description: string;
  highlights: string[];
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
    year: "2026",
    role: "AI & Automation",
    status: "Active",
    description: "AI-assisted research and Telegram notification workflow built to collect useful information and deliver automated updates.",
    highlights: [
      "Automated topic monitoring and structured summarization using Gemini and local Ollama models.",
      "Scheduled Telegram delivery pipeline with clean, scannable digest formatting.",
      "Built for low-maintenance daily research without manual tab-switching."
    ],
    tags: ["Python", "Gemini", "Ollama", "Telegram"],
    image: "/projects/tg-research.svg",
    href: "https://github.com/nhemchan98",
    featured: true
  },
  {
    number: "02",
    title: "Weather Telegram Bot",
    category: "AI & Bots",
    year: "2025",
    role: "Backend & Bot",
    status: "Open Source",
    description: "Weather monitoring bot with automated notifications and a lightweight backend workflow.",
    highlights: [
      "Fast TypeScript API and bot webhook handler powered by Hono on Node.js.",
      "SQLite persistence for subscriber preferences and scheduled alert intervals.",
      "Reliable forecast parsing with clear, instant Telegram alerts."
    ],
    tags: ["Node.js", "TypeScript", "Hono", "SQLite"],
    image: "/projects/weather.svg",
    href: "https://github.com/nhemchan98/weather-tg-bot",
    featured: true
  },
  {
    number: "03",
    title: "KNG Electronics",
    category: "Web & Systems",
    year: "2025",
    role: "Full-Stack Web",
    status: "Concept",
    description: "E-commerce and business system concept for an electronics shop, including products, orders and payment workflow.",
    highlights: [
      "Static-first Astro storefront paired with a Hono + PostgreSQL backend architecture.",
      "Structured product catalog, order tracking, and checkout flow designed for local retail.",
      "Clean, responsive UI built for fast browsing on mobile and desktop."
    ],
    tags: ["Astro", "Node.js", "Hono", "PostgreSQL"],
    image: "/projects/kng.jpg",
    href: "https://github.com/nhemchan98",
    featured: true
  },
  {
    number: "04",
    title: "Content Generator",
    category: "Web & Systems",
    year: "2025",
    role: "Full-Stack & AI",
    status: "Production",
    description: "A practical web application for generating reusable social and business content from structured templates.",
    highlights: [
      "Template-driven prompt system for consistent social and marketing copy.",
      "Lightweight Hono + SQLite backend for saving and reusing prompt presets.",
      "Streamlined workflow that cuts repetitive drafting time."
    ],
    tags: ["Node.js", "Hono", "SQLite", "AI"],
    image: "/projects/content-generator.svg",
    href: "https://github.com/nhemchan98",
    featured: false
  },
  {
    number: "05",
    title: "MP4Box Splitter",
    category: "Production & Tools",
    year: "2024",
    role: "Desktop Utility",
    status: "Tool",
    description: "Desktop utility for splitting video files into smaller parts through a simple workflow.",
    highlights: [
      "Simple Python wrapper around MP4Box for lossless, fast video segmentation.",
      "Eliminates repetitive CLI flags for quick post-production file delivery.",
      "Built for reliable day-to-day media handling on Windows."
    ],
    tags: ["Python", "Desktop", "Video"],
    image: "/projects/mp4box.jpg",
    href: "https://github.com/nhemchan98",
    featured: false
  },
  {
    number: "06",
    title: "Live Production Tools",
    category: "Production & Tools",
    year: "2025",
    role: "Broadcast Engineering",
    status: "Production",
    description: "Technical workflows around vMix, RTMP, FFmpeg, PCs, cameras and reliable live streaming.",
    highlights: [
      "End-to-end multi-camera signal routing, vMix switching, and RTMP stream delivery.",
      "FFmpeg automation scripts for recording, transcoding, and backup verification.",
      "Hardened Windows workstation checklists for zero-drop live events."
    ],
    tags: ["vMix", "RTMP", "FFmpeg", "Windows"],
    image: "/projects/live.jpg",
    href: "https://github.com/nhemchan98",
    featured: false
  }
];
