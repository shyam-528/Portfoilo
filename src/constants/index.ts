import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TProject,
} from "../types";

import {
  web,
  creator,
  backend,
  generativeAi,
  b2b,
  javascript,
  typescript,
  html,
  css,
  git,
  docker,
  java,
  python,
  sql,
  c,
  mysql,
  mongodb,
  linux,
  flask,
  finance,
  todo,
  learnings,
} from "../assets";
import aiChatbotScreenshot from "../assets/project-screenshots/ai-powered-chatbot.webp";
import jarvisScreenshot from "../assets/project-screenshots/jarvis.webp";
import weatherScreenshot from "../assets/project-screenshots/weather-dashboard.webp";
import expensesScreenshot from "../assets/project-screenshots/daily-expense-tracker.webp";
import bladeBookScreenshot from "../assets/project-screenshots/bladebook.webp";
import admitIqScreenshot from "../assets/project-screenshots/admitiq.webp";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "education",
    title: "Education",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "Full-Stack Developer",
    icon: web,
  },
  {
    title: "AI & ML Enthusiast",
    icon: creator,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Generative AI Developer",
    icon: generativeAi,
  },
  {
    title: "B2B Solutions Developer",
    icon: b2b,
  },
];

const technologies: TTechnology[] = [
  {
    name: "Java",
    icon: java,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "SQL",
    icon: sql,
  },
  {
    name: "C",
    icon: c,
  },
  {
    name: "MySQL",
    icon: mysql,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Linux",
    icon: linux,
  },
  {
    name: "Flask",
    icon: flask,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "Docker",
    icon: docker,
  },
  {
    name: "Git",
    icon: git,
  },
];

const experiences: TExperience[] = [
  {
    title: "B.Tech Computer Science",
    companyName: "SRM IST, KTR",
    icon: web,
    iconBg: "#383E56",
    date: "Present",
    points: [
      "Studying core computer science subjects: data structures, algorithms, OOP and databases.",
      "Exploring AI / machine learning and full-stack development through personal projects.",
      "Open to internships and collaboration on AI-powered applications.",
    ],
  },
  {
    title: "AI & ML Explorer",
    companyName: "Personal Projects",
    icon: creator,
    iconBg: "#E6DEDD",
    date: "Present",
    points: [
      "Built an AI-powered chatbot with Python, Flask, the Gemini API and Docker.",
      "Working on JARVIS, a personal AI co-worker written in Python.",
      "Interested in automation frameworks and context-aware conversational workflows.",
    ],
  },
  {
    title: "Self-Taught Developer",
    companyName: "Learning in public",
    icon: backend,
    iconBg: "#383E56",
    date: "Present",
    points: [
      "Practising DSA in Java and sharing 45+ programs in my learnings repository.",
      "Building web apps with JavaScript, TypeScript, HTML and CSS.",
      "Currently learning REST APIs and Docker.",
    ],
  },
];

const projects: TProject[] = [
  {
    name: "Weather Dashboard",
    description:
      "Pick a city and click Copy Embed Code to add current weather and a five-day forecast to your own site. The widget uses the same live data as the dashboard.",
    tags: [
      {
        name: "typescript",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "geolocation",
        color: "pink-text-gradient",
      },
    ],
    image: weatherScreenshot,
    imageAlt: "Live Chennai conditions and five forecast cards in the Weather Dashboard",
    sourceCodeLink: "https://github.com/shyam-528/weather-dashboard-",
    projectLink: { url: "https://shyam-weather-dashboard.vercel.app/", label: "Live Demo" },
    embedWidgetUrl: "https://shyam-weather-dashboard.vercel.app/embed?city=Chennai",
  },
  {
    name: "AI-Powered Chatbot",
    description:
      "End-to-end AI chatbot with session memory, a responsive chat UI, REST API and Docker deployment.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "flask",
        color: "green-text-gradient",
      },
      {
        name: "gemini",
        color: "pink-text-gradient",
      },
    ],
    image: aiChatbotScreenshot,
    imageAlt: "AI-Powered Chatbot displaying a sample response in its web interface",
    imageCaption: "Local demo with a sample reply",
    sourceCodeLink: "https://github.com/shyam-528/AI-Powered-Chatbot",
    projectLink: { url: "https://shyam-ai-chatbot.vercel.app/", label: "Live" },
  },
  {
    name: "JARVIS",
    description:
      "A personal AI co-worker: an assistant that helps with everyday tasks through natural conversation.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "ai",
        color: "green-text-gradient",
      },
      {
        name: "automation",
        color: "pink-text-gradient",
      },
    ],
    image: jarvisScreenshot,
    imageAlt: "JARVIS web chat showing a sample conversation",
    imageCaption: "Local web chat with sample replies",
    sourceCodeLink: "https://github.com/shyam-528/JARVIS",
    projectLink: { url: "https://jarvis-beta-woad.vercel.app/", label: "Live" },
  },
  {
    name: "Daily Expense Tracker",
    description:
      "Track daily expenses, organize spending by category, and review trends. This preview shows the frontend.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "express", color: "green-text-gradient" },
      { name: "sqlite", color: "pink-text-gradient" },
    ],
    image: expensesScreenshot,
    imageAlt: "Daily Expense Tracker showing monthly charts and sample expenses",
    imageCaption: "Local dashboard with sample expenses",
    sourceCodeLink: "https://github.com/shyam-528/Daily-Expense-Tracker",
    projectLink: { url: "https://shyam-daily-expense-tracker.vercel.app/", label: "Preview" },
  },
  {
    name: "Personal Finance Tracker",
    description:
      "Web app to track daily income and expenses, set category budgets and visualize spending patterns with interactive charts.",
    tags: [
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "charts",
        color: "green-text-gradient",
      },
      {
        name: "budgets",
        color: "pink-text-gradient",
      },
    ],
    image: finance,
    sourceCodeLink: "https://github.com/shyam-528/Personal-Finance-Tracker",
  },
  {
    name: "To-Do List App",
    description:
      "Responsive task manager with filters, priorities, due dates, dark mode, drag-and-drop and localStorage persistence.",
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
    ],
    image: todo,
    sourceCodeLink: "https://github.com/shyam-528/to-do-list-app",
  },
  {
    name: "Learnings",
    description:
      "My college coding journey: 45+ Java programs organized across basic, intermediate and advanced branches.",
    tags: [
      {
        name: "java",
        color: "blue-text-gradient",
      },
      {
        name: "dsa",
        color: "green-text-gradient",
      },
      {
        name: "oop",
        color: "pink-text-gradient",
      },
    ],
    image: learnings,
    sourceCodeLink: "https://github.com/shyam-528/learnings",
  },
  {
    name: "BladeBook",
    description:
      "A barber shop storefront and booking system with a PostgreSQL constraint that prevents overlapping appointments.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "typescript", color: "green-text-gradient" },
      { name: "supabase", color: "pink-text-gradient" },
    ],
    image: bladeBookScreenshot,
    imageAlt: "BladeBook storefront with booking and walk-in options",
    sourceCodeLink: "https://github.com/shyam-528/BladeBook",
    projectLink: { label: "In Development" },
  },
  {
    name: "AdmitIQ",
    description:
      "College admissions backend for Indian students, with college search, admissions data imports, and admin review.",
    tags: [
      { name: "fastapi", color: "blue-text-gradient" },
      { name: "postgresql", color: "green-text-gradient" },
      { name: "nextjs", color: "pink-text-gradient" },
    ],
    image: admitIqScreenshot,
    imageAlt: "Earlier AdmitIQ prototype with college matching results",
    imageCaption: "Earlier prototype with fictional admissions data",
    sourceCodeLink: "https://github.com/shyam-528/AdmitIQ1",
    projectLink: { label: "In Development" },
  },
];

export { services, technologies, experiences, projects };
