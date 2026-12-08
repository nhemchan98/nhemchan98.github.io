import type { ImageMetadata } from "astro";
import tgResearchImg from "../assets/projects/tg-research.jpg";
import weatherImg from "../assets/projects/weather.jpg";
import kngImg from "../assets/projects/kng.jpg";
import mbmsImg from "../assets/projects/mbms.jpg";
import cloneVoiceImg from "../assets/projects/clone-voice.jpg";
import contentGenImg from "../assets/projects/content-generator.jpg";
import mp4boxImg from "../assets/projects/mp4box.jpg";
import liveImg from "../assets/projects/live.jpg";
import kcutLiveImg from "../assets/projects/kcut-live.png";
import kcutPayImg from "../assets/projects/kcut-pay.png";
import kcutImg from "../assets/projects/kcut.png";
import voxstudioImg from "../assets/projects/voxstudio.png";
import kongciImg from "../assets/projects/kongci.png";

export interface Project {
  number: string;
  title: string;
  category: "Automation & Bots" | "Web & Systems" | "Production & Tools";
  year: string;
  role: string;
  status: string;
  description: string;
  highlights: string[];
  tags: string[];
  image: ImageMetadata;
  href: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    number: "01",
    title: "TG Research Bot",
    category: "Automation & Bots",
    year: "2026",
    role: "Automation & Bots",
    status: "Active",
    description: "Automated research and Telegram notification workflow built to collect useful information and deliver scheduled updates.",
    highlights: [
      "Automated topic monitoring and structured summarization using Gemini and local Ollama models.",
      "Scheduled Telegram delivery pipeline with clean, scannable digest formatting.",
      "Built for low-maintenance daily research without manual tab-switching."
    ],
    tags: ["Python", "Gemini", "Ollama", "Telegram"],
    image: tgResearchImg,
    href: "https://github.com/nhemchan98",
    featured: true
  },
  {
    number: "02",
    title: "KNG Electronics",
    category: "Web & Systems",
    year: "2025",
    role: "Full-Stack Web",
    status: "Production",
    description: "E-commerce and business system for an electronics shop, including product catalog, orders, and payment workflow.",
    highlights: [
      "Static-first Astro storefront paired with a Hono + PostgreSQL backend architecture.",
      "Structured product catalog, order tracking, and checkout flow designed for local retail.",
      "Clean, responsive UI built for fast browsing on mobile and desktop."
    ],
    tags: ["Astro", "Node.js", "Hono", "PostgreSQL"],
    image: kngImg,
    href: "https://github.com/nhemchan98",
    featured: true
  },
  {
    number: "03",
    title: "MBMS",
    category: "Web & Systems",
    year: "2025",
    role: "Full-Stack Systems",
    status: "Production",
    description: "Modern Business Management System for tracking orders, inventory, invoices, and day-to-day operations in one dashboard.",
    highlights: [
      "Unified operations dashboard for order management, stock tracking, and invoicing.",
      "Hono + TypeScript API backed by Neon serverless PostgreSQL for fast transactional data.",
      "Role-aware workflows designed to replace manual spreadsheets."
    ],
    tags: ["TypeScript", "Hono", "Neon", "PostgreSQL"],
    image: mbmsImg,
    href: "https://github.com/nhemchan98",
    featured: true
  },
  {
    number: "04",
    title: "Clone Voice Studio",
    category: "Automation & Bots",
    year: "2026",
    role: "Audio & Synthesis",
    status: "Active",
    description: "Voice cloning and neural speech synthesis studio for generating clean, reusable voiceovers from reference audio.",
    highlights: [
      "Reference audio profiling and neural text-to-speech synthesis pipeline in Python.",
      "Clean studio interface for managing voice presets, waveform previews, and WAV exports.",
      "Built for fast content localization and media production workflows."
    ],
    tags: ["Python", "Neural Audio", "TTS", "Web UI"],
    image: cloneVoiceImg,
    href: "https://github.com/nhemchan98",
    featured: true
  },
  {
    number: "05",
    title: "Weather Telegram Bot",
    category: "Automation & Bots",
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
    image: weatherImg,
    href: "https://github.com/nhemchan98/weather-tg-bot",
    featured: false
  },
  {
    number: "06",
    title: "Content Generator",
    category: "Web & Systems",
    year: "2025",
    role: "Full-Stack & Automation",
    status: "Production",
    description: "A practical web application for generating reusable social and business content from structured templates.",
    highlights: [
      "Template-driven prompt system for consistent social and marketing copy.",
      "Lightweight Hono + SQLite backend for saving and reusing prompt presets.",
      "Streamlined workflow that cuts repetitive drafting time."
    ],
    tags: ["Node.js", "Hono", "SQLite", "Automation"],
    image: contentGenImg,
    href: "https://github.com/nhemchan98",
    featured: false
  },
  {
    number: "07",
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
    image: mp4boxImg,
    href: "https://github.com/nhemchan98",
    featured: false
  },
  {
    number: "08",
    title: "Live Production Tools",
    category: "Production & Tools",
    year: "2025",
    role: "Broadcast Engineering",
    status: "Production",
    description: "End-to-end broadcast workflows, multi-camera switching, signal monitoring, and reliable live streaming systems.",
    highlights: [
      "End-to-end multi-camera signal routing, live switching, and broadcast delivery.",
      "Automated local backup recording, transcoding, and signal verification workflows.",
      "Hardened workstation checklists for zero-drop live events."
    ],
    tags: [],
    image: liveImg,
    href: "https://github.com/nhemchan98",
    featured: false
  },
  {
    number: "09",
    title: "VoxStudio",
    category: "Automation & Bots",
    year: "2026",
    role: "Desktop & Media Engineering",
    status: "Live",
    description: "Automated Documentary & Animation Studio for Windows featuring 7 video production engines with local GPU rendering.",
    highlights: [
      "Seven automated documentary and short-form video generation engines.",
      "Local GPU-accelerated rendering pipeline built for Windows workstations.",
      "End-to-end creative workflow from script and voiceover to final export."
    ],
    tags: ["Video Engine", "Windows", "GPU Render"],
    image: voxstudioImg,
    href: "https://voxapp.pro/",
    featured: true
  },
  {
    number: "10",
    title: "KCut",
    category: "Automation & Bots",
    year: "2026",
    role: "Full-Stack & Media Product",
    status: "Live",
    description: "Next-gen smart video editor designed to speed up cutting, timeline assembly, and automated content workflows.",
    highlights: [
      "Automated editing tools for faster video cuts and scene workflows.",
      "Clean modern web interface built for creators and editors.",
      "Deployed and accessible directly online at kcut.net."
    ],
    tags: ["Video Editor", "Media", "Web App"],
    image: kcutImg,
    href: "https://www.kcut.net/",
    featured: false
  },
  {
    number: "11",
    title: "KCUT Pay",
    category: "Web & Systems",
    year: "2026",
    role: "Full-Stack & Payments",
    status: "Production",
    description: "Multi-Store ABA PayWay KHQR automation platform for generating dynamic QR payments and verifying transactions automatically.",
    highlights: [
      "Multi-store ABA PayWay KHQR payment generation and tracking.",
      "Automated payment confirmation and webhook settlement workflows.",
      "Deployed on Railway for reliable real-time store operations."
    ],
    tags: ["ABA PayWay", "KHQR", "Railway"],
    image: kcutPayImg,
    href: "https://kcutpay-production.up.railway.app/#home",
    featured: false
  },
  {
    number: "12",
    title: "KONGCI",
    category: "Web & Systems",
    year: "2026",
    role: "Full-Stack Architecture",
    status: "Live",
    description: "Multi-Business Management System (កុងស៊ី) built to centralize operations, records, and workflows across multiple businesses.",
    highlights: [
      "Unified multi-business dashboard for managing operations in one place.",
      "Structured business data, role-based access, and reporting workflows.",
      "Built for day-to-day retail and business administration in Cambodia."
    ],
    tags: ["Multi-Business", "Web System", "Dashboard"],
    image: kongciImg,
    href: "https://www.kongci.pp.ua/",
    featured: false
  },
  {
    number: "13",
    title: "KCut Live 24/7",
    category: "Production & Tools",
    year: "2026",
    role: "Streaming & Automation",
    status: "Live",
    description: "YouTube Live Stream Loop Manager built to keep 24/7 looped live streams running reliably with minimal manual intervention.",
    highlights: [
      "Automated 24/7 YouTube live stream loop scheduling and playback control.",
      "Continuous stream health monitoring and automatic recovery.",
      "Designed for always-on channels and unattended broadcast loops."
    ],
    tags: ["YouTube Live", "24/7 Stream", "Automation"],
    image: kcutLiveImg,
    href: "https://kcut.live/",
    featured: false
  }
];
