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
  overview?: string;
  problem?: string;
  solution?: string;
  architecture?: string[];
  highlights: string[];
  tags: string[];
  image: ImageMetadata;
  href: string;
  repoUrl?: string;
  liveUrl?: string;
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
    featured: false
  },
  {
    number: "02",
    title: "KNG Electronics",
    category: "Web & Systems",
    year: "2025",
    role: "Software Engineer · Full-Stack",
    status: "Active",
    description: "E-commerce and business system for an electronics shop, including product catalog, orders, and payment workflow.",
    overview: "KNG Electronics is a full-stack retail e-commerce platform and internal operations system built for electronics inventory, storefront browsing, and order management.",
    problem: "Local electronics retail relied on manual chat orders and scattered spreadsheets, making stock levels, pricing updates, and order tracking slow and error-prone.",
    solution: "Built a fast, static-first Astro storefront backed by a structured Hono + PostgreSQL API that unifies product catalog management, order status tracking, and checkout workflows.",
    architecture: [
      "Storefront UI: Astro + Tailwind CSS for fast, SEO-friendly product catalog pages",
      "API Layer: Node.js + Hono REST endpoints handling catalog queries, cart state, and order submission",
      "Database: PostgreSQL relational schema for products, variants, stock counts, and customer orders"
    ],
    highlights: [
      "Static-first Astro storefront paired with a Hono + PostgreSQL backend architecture.",
      "Structured product catalog, order tracking, and checkout flow designed for local retail.",
      "Clean, responsive UI built for fast browsing on mobile and desktop."
    ],
    tags: ["Astro", "Node.js", "Hono", "PostgreSQL"],
    image: kngImg,
    href: "https://github.com/nhemchan98",
    repoUrl: "https://github.com/nhemchan98",
    featured: true
  },
  {
    number: "03",
    title: "MBMS",
    category: "Web & Systems",
    year: "2025",
    role: "Software Engineer · Systems",
    status: "Active",
    description: "Multi-Business Management System for tracking orders, inventory, invoices, and day-to-day operations in one dashboard.",
    overview: "MBMS (Multi-Business Management System) centralizes day-to-day operations across multiple business units — combining inventory control, invoicing, financial records, and order workflows in one interface.",
    problem: "Managing multiple business branches with separate spreadsheets caused duplicated records, inconsistent inventory counts, and delayed financial reporting.",
    solution: "Engineered a unified TypeScript web system backed by Neon serverless PostgreSQL with role-aware access, real-time stock updates, and structured invoice generation.",
    architecture: [
      "Frontend Dashboard: TypeScript + modular UI views for inventory, orders, and financial summaries",
      "Backend API: Hono on Node.js with typed request validation and business-scoped data isolation",
      "Data Layer: Neon Serverless PostgreSQL for ACID transactions across stock, invoices, and ledgers"
    ],
    highlights: [
      "Unified operations dashboard for order management, stock tracking, and invoicing.",
      "Hono + TypeScript API backed by Neon serverless PostgreSQL for fast transactional data.",
      "Role-aware workflows designed to replace manual spreadsheets."
    ],
    tags: ["TypeScript", "Hono", "Neon", "PostgreSQL"],
    image: mbmsImg,
    href: "https://github.com/nhemchan98",
    repoUrl: "https://github.com/nhemchan98",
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
    featured: false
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
      "Hardened workstation checklists for reliable live events."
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
  },
  {
    number: "14",
    title: "Mongkol Studio",
    category: "Production & Tools",
    year: "2026",
    role: "Software Engineer · Desktop",
    status: "Open Source",
    description: "Cross-platform desktop application for creating Khmer wedding slideshows and custom video intros.",
    overview: "Mongkol Studio is a desktop media creation tool built specifically for Khmer wedding studios and editors to assemble photo slideshows, bilingual title intros, and export-ready video sequences.",
    problem: "Editors spent repetitive hours manually aligning photos, Khmer typography overlays, and audio tracks in heavy timeline editors for standard wedding intro packages.",
    solution: "Built an Electron-based desktop application integrating FFmpeg rendering pipelines so editors can select templates, arrange photos, preview timing, and export ready-to-deliver video files.",
    architecture: [
      "Desktop Shell: Electron main/renderer process architecture for cross-platform local file access",
      "UI & Timeline: JavaScript + HTML/CSS template editor with Khmer font rendering support",
      "Media Engine: FFmpeg CLI pipeline for automated slideshow transitions, audio muxing, and MP4 export"
    ],
    highlights: [
      "Template-driven Khmer wedding slideshow and title intro builder.",
      "Local FFmpeg rendering pipeline without cloud upload delays.",
      "Simple drag-and-arrange workflow tailored for studio editors."
    ],
    tags: ["Electron", "JavaScript", "FFmpeg"],
    image: mp4boxImg,
    href: "https://github.com/nhemchan98/mongkol",
    repoUrl: "https://github.com/nhemchan98/mongkol",
    featured: false
  },
  {
    number: "15",
    title: "Downloader-FSR",
    category: "Production & Tools",
    year: "2026",
    role: "Software Engineer · Desktop",
    status: "Open Source",
    description: "Desktop utility for downloading, muxing, and processing video and audio streams cleanly.",
    overview: "Downloader-FSR is a desktop media utility built to download, convert, and process online video and audio streams into clean, production-ready local files.",
    problem: "Production teams and editors needed a reliable local desktop tool to fetch reference clips and separate audio/video formats without ad-heavy web downloaders or command-line friction.",
    solution: "Wrapped media extraction and FFmpeg post-processing inside a focused TypeScript + Electron desktop interface with format selection, progress feedback, and batch queue support.",
    architecture: [
      "Desktop App: Electron + TypeScript UI for URL parsing, format selection, and queue status",
      "Process Runner: Node.js child-process bridge managing concurrent download workers",
      "Media Processing: FFmpeg stream muxing for high-resolution video + audio output"
    ],
    highlights: [
      "Clean desktop UI for selecting video resolution, audio-only extraction, and output folders.",
      "Automated FFmpeg post-processing for merged MP4 and MP3 outputs.",
      "Built for fast local media workflows with zero browser bloat."
    ],
    tags: ["TypeScript", "Electron", "FFmpeg"],
    image: mp4boxImg,
    href: "https://github.com/nhemchan98/Downloader-FSR",
    repoUrl: "https://github.com/nhemchan98/Downloader-FSR",
    featured: false
  }
];
