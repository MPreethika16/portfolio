import { Icons } from "@/components/icons";
import {
  HomeIcon,
  Code,
  Briefcase,
  Mail,
  Trophy,
  Compass,
} from "lucide-react";

export const DATA = {
  name: "Manepally Preethika",
  displayName: "M. Preethika",
  initials: "MP",
  url: "https://mpreethika.dev",
  location: "Hyderabad, India",
  locationLink: "https://www.google.com/maps",
  title: "Full-Stack & AI Developer",
  educationStatus: "B.Tech CSE (AI & ML) — 2026 Graduate",
  heroGreeting: "Hi, I'm Preethika 👋",
  description:
    "Computer Science (AI/ML) graduate building full-stack and AI-powered applications using React, Next.js, Node.js/NestJS, PostgreSQL and modern AI systems.",
  summary:
    "I am a B.Tech Computer Science (AI & ML) graduate (2026) focused on full-stack software engineering and AI engineering. I build end-to-end applications rather than isolated demos—combining responsive React and Next.js interfaces with structured Node.js and NestJS backends, relational databases, and REST APIs.\n\nMy work includes hands-on experience with RAG architectures, LangGraph workflows, vector search, and LLM APIs. I enjoy turning ideas into reliable, working software products and am also actively building ReVibe as an early-stage startup exploring behavioral consistency and persistence.",
  avatarUrl: "/profile.jpg",
  resumeUrl: "/resume.pdf",
  skillCategories: [
    {
      category: "Programming",
      skills: ["Python", "C", "C++", "Java", "JavaScript", "TypeScript"],
    },
    {
      category: "Frontend",
      skills: ["React.js", "Next.js"],
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express.js", "NestJS", "REST APIs"],
    },
    {
      category: "Databases",
      skills: ["PostgreSQL", "MongoDB", "Supabase", "pgvector"],
    },
    {
      category: "AI / ML",
      skills: [
        "RAG",
        "LangGraph",
        "Vector Search",
        "Recommendation Systems",
        "LLM APIs",
      ],
    },
    {
      category: "Tools / Engineering",
      skills: [
        "Git",
        "GitHub",
        "Automated Testing",
        "Relational Data Modeling",
        "Asynchronous Processing",
      ],
    },
  ],
  skills: [
    { name: "Python" },
    { name: "C" },
    { name: "C++" },
    { name: "Java" },
    { name: "JavaScript" },
    { name: "TypeScript" },
    { name: "React.js" },
    { name: "Next.js" },
    { name: "Node.js" },
    { name: "Express.js" },
    { name: "NestJS" },
    { name: "REST APIs" },
    { name: "PostgreSQL" },
    { name: "MongoDB" },
    { name: "Supabase" },
    { name: "pgvector" },
    { name: "RAG" },
    { name: "LangGraph" },
    { name: "Vector Search" },
    { name: "Recommendation Systems" },
    { name: "LLM APIs" },
    { name: "Git" },
    { name: "GitHub" },
    { name: "Automated Testing" },
    { name: "Relational Data Modeling" },
    { name: "Asynchronous Processing" },
  ],
  navbar: [
    { href: "/#about", icon: HomeIcon, label: "About" },
    { href: "/#experience", icon: Briefcase, label: "Experience" },
    { href: "/#projects", icon: Code, label: "Projects" },
    { href: "/#revibe", icon: Compass, label: "ReVibe" },
    { href: "/#achievements", icon: Trophy, label: "Achievements" },
    { href: "/#contact", icon: Mail, label: "Contact" },
  ],
  contact: {
    email: "manepallypreethika@gmail.com",
    tel: "+917801030557",
    telDisplay: "+91 78010 30557",
    cta: "Have an opportunity or something interesting to build? I'd love to hear about it.",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/MPreethika16",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/preethika-manepally/",
        icon: Icons.linkedin,
        navbar: true,
      },
      LeetCode: {
        name: "LeetCode",
        url: "https://leetcode.com/u/manepallypreethika/",
        icon: Icons.leetcode,
        navbar: true,
      },
      email: {
        name: "Email",
        url: "mailto:manepallypreethika@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
      phone: {
        name: "Call Me",
        url: "tel:+917801030557",
        icon: Icons.phone,
        navbar: false,
      },
    },
  },
  work: [
    {
      company: "404 Founders Hub — ACE Engineering College",
      href: "#",
      badges: ["Internship", "On-campus"],
      location: "On-campus",
      title: "Frontend Developer Intern",
      logoUrl: "",
      start: "March 2025",
      end: "August 2025",
      description:
        "Developed responsive user interfaces using React.js. Integrated frontend components with REST APIs and collaborated on MERN-stack web applications. Utilized Git and GitHub for team version control, code reviews, and structured feature development.",
    },
  ],
  education: [
    {
      school: "ACE Engineering College",
      href: "#",
      degree: "B.Tech in Computer Science (AI & ML)",
      logoUrl: "",
      start: "July 2022",
      end: "July 2026",
      grade: "85.9%",
      status: "2026 Graduate",
      description:
        "Specialization in Artificial Intelligence and Machine Learning. Graduated with an 85.9% aggregate. Core coursework in Data Structures, Algorithms, Machine Learning, Database Management Systems, and Software Engineering.",
    },
  ],
  projects: [
    {
      title: "Second Brain",
      fullTitle: "Second Brain — AI-Powered Personal Knowledge Manager",
      dates: "February 2026",
      active: true,
      shortDescription:
        "Personal knowledge management application with secure note storage, AI-powered retrieval and user-specific RAG.",
      fullDescription:
        "A personal knowledge management application for storing information and retrieving answers from user-specific notes and documents.\n\n**Key Implementation:**\n- Modular backend APIs for document and note management\n- Vector-search RAG pipeline for grounded question-answering\n- Supabase Authentication\n- PostgreSQL Row Level Security (RLS)\n- Secure multi-tenant data isolation",
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "Supabase",
        "OpenAI API",
        "RAG",
      ],
      codeUrl: "https://github.com/MPreethika16/second_brain",
      demoUrl: "https://second-brain-six-theta.vercel.app/",
      image: "/projects/second-brain.png",
    },
    {
      title: "CounselWeb",
      fullTitle: "CounselWeb — AI-Powered College Recommendation Platform",
      dates: "April 2026",
      active: true,
      shortDescription:
        "Data-driven college counselling platform that helps students explore options based on rank, branch, category, location and historical admission data.",
      fullDescription:
        "Built a data-driven college recommendation system using historical admission cutoff data and student preferences.\n\n**Key Implementation:**\n- Rank-based recommendations engine\n- Multi-attribute filtering (branch, category, location, and fee)\n- Historical admission cutoff data modeling and indexing\n- Modular backend services for accurate admission exploration",
      technologies: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "Recommendation Systems",
      ],
      codeUrl: "https://github.com/MPreethika16/CounselWeb",
      demoUrl: "https://counsel-web-nu.vercel.app/",
      image: "/projects/counselweb.png",
    },
    {
      title: "TutorFlow AI",
      fullTitle: "TutorFlow AI — AI-Powered Assessment Platform",
      dates: "July 2026",
      active: true,
      shortDescription:
        "AI-powered assessment platform supporting MCQ, typed and voice responses with structured LLM grading and teacher review.",
      fullDescription:
        "Built an AI assessment platform supporting MCQ, typed, and voice responses with structured LLM grading and teacher-in-the-loop review.\n\n**Key Implementation:**\n- LangGraph-based RAG and evaluation pipeline\n- PostgreSQL + pgvector semantic retrieval\n- Structured scoring and rubric validation\n- Teacher review workflow with human-in-the-loop oversight\n- Asynchronous evaluation workflows\n- Comprehensive automated testing (394/394 tests across 60 test suites)",
      technologies: [
        "Next.js",
        "NestJS",
        "TypeScript",
        "PostgreSQL",
        "LangGraph",
        "pgvector",
      ],
      codeUrl: "https://github.com/MPreethika16/tutorflow-ai",
      demoUrl: "",
      image: "/projects/tutorflow-cover.svg",
    },
  ],
  revibe: {
    title: "Building ReVibe",
    role: "Founder",
    stage: "Problem Validation & Customer Discovery",
    tagline:
      "An early-stage startup exploring the persistence gap in learning and creative pursuits.",
    introQuestion:
      "ReVibe began with a question: Why do so many people start learning something they genuinely care about, but stop within weeks?",
    problemContext:
      "The problem is not always lack of interest or ability. Often, staying consistent is harder than starting. ReVibe is currently exploring this persistence gap — understanding why people drop off from learning and creative pursuits, what gets in the way of consistency, and what interventions may genuinely help.",
    currentFocus: [
      "Understanding the persistence gap through active user research",
      "Speaking with potential users to uncover drop-off friction points",
      "Validating core behavioral assumptions and testing early concepts",
      "Exploring possible lightweight interventions and refining product direction",
    ],
    milestone: {
      title: "Cyient Foundation Pitch Fest 2026",
      award: "Top 5 / Winner Recognition",
      date: "February 2026",
      summary:
        "ReVibe was selected from 100+ ideas, shortlisted into the Top 16, and later selected among the Top 5 at the Cyient Foundation & ICT Academy Pitch Fest 2026. I had the opportunity to pitch the problem and early direction in front of experienced industry leaders. The experience pushed me to think more deeply about execution, scalability, validation, and long-term impact. This recognition reinforced that the problem is worth exploring — but ReVibe is still in the validation stage.",
      image: "/revibe/cyient-pitchfest.jpg",
      imageCaption:
        "Cyient Foundation & ICT Academy Pitch Fest 2026 — Top 5 / Winner Recognition",
    },
  },
  achievements: [
    {
      title: "Grand Finale Winner",
      organization: "Cyient Foundation & ICT Academy Pitch Fest",
      date: "February 2026",
      initiative: "ReVibe",
      description:
        "Selected into Top 5 / Winner from 100+ ideas after pitching ReVibe's persistence gap research and scalable direction.",
    },
    {
      title: "Certified Smart Coder",
      organization: "Smart Interviews",
      date: "December 2024",
      initiative: "Data Structures & Algorithms",
      description:
        "Demonstrated proficiency in algorithmic problem solving, core computer science fundamentals, and competitive programming.",
    },
  ],
  hackathons: [],
};
