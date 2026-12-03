import { Icons } from "@/components/icons";
import {
  HomeIcon,
  Code,
  Briefcase,
  Mail,
  Trophy,
  Compass,
} from "lucide-react";

export interface LensText {
  eng: string;
  prod: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  kind: string;
  fullTitle: string;
  dates: string;
  active: boolean;
  featured?: boolean;
  shortDescription: string;
  fullDescription: string;
  lensSummary: LensText;
  highlights: string[];
  technologies: string[];
  codeUrl?: string;
  demoUrl?: string;
  image: string;
  blobs: {
    aStyle: string;
    bStyle: string;
  };
}

export interface WorkItem {
  company: string;
  href: string;
  badges: string[];
  location: string;
  title: string;
  logoUrl: string;
  start: string;
  end: string;
  active?: boolean;
  description: string;
  lensDescription: LensText;
}

export const DATA = {
  name: "Preethika Manepally",
  displayName: "Preethika Manepally",
  initials: "PM",
  tag: "AI × PRODUCT",
  url: "https://mpreethika.dev",
  location: "Hyderabad, India",
  locationShort: "India",
  locationLink: "https://www.google.com/maps",
  title: "AI engineer & product builder",
  educationStatus: "B.Tech CS (AI/ML) · 85.9%",
  currentRolePill: "Product Intern @ Sydon AI",
  availabilityPill: "Open to AI Engineer & Product Roles",
  heroGreeting: "Hi, I’m Preethika 👋",
  description:
    "Computer Science (AI/ML) graduate developing AI-powered applications with agentic workflows and owning product workstreams from requirements to validation.",
  summary:
    "Computer Science (AI/ML) graduate with a strong foundation in data structures, algorithms, and problem-solving. Experienced in developing AI-powered applications with agentic workflows and owning product workstreams, from translating business requirements into technical specifications to coordinating implementation and feature validation.",
  aboutLens: {
    eng: [
      "Computer Science (AI/ML) graduate with a strong foundation in data structures, algorithms, and problem-solving. I build end-to-end applications using React, Next.js, Node.js, NestJS, PostgreSQL, and REST APIs.",
      "My AI engineering work covers agentic workflows, LangGraph, RAG, vector search (pgvector), and LLM APIs—with schema-validated structured outputs and automated testing so results hold up in production.",
    ],
    prod: [
      "I own product workstreams from customer discovery to shipped features. At Sydon AI, I work on an AI-powered revenue recovery platform for Amazon sellers—turning seller pain points into requirements, priorities, and acceptance criteria.",
      "I coordinate Engineering, Data, Front-End, and Research teams, validate features and demos, analyze product performance for roadmap decisions, and build ReVibe around AI-enabled behavioral systems.",
    ],
  },
  avatarUrl: "/profile.jpg",
  resumeUrl: "/resume.pdf",
  skillCategories: [
    {
      category: "Languages",
      skills: ["Java", "Python", "C++", "JavaScript", "TypeScript", "SQL"],
    },
    {
      category: "Core CS",
      skills: ["Data Structures & Algorithms", "OOP", "DBMS"],
    },
    {
      category: "Web & Backend",
      skills: ["React.js", "Next.js", "Node.js", "Express.js", "NestJS", "REST APIs"],
    },
    {
      category: "AI Engineering",
      skills: ["Agentic AI", "LangGraph", "RAG", "Vector Search", "LLM APIs", "Structured Outputs"],
    },
    {
      category: "Databases & Tools",
      skills: ["PostgreSQL", "MongoDB", "pgvector", "Supabase", "Git", "GitHub", "Automated Testing"],
    },
  ],
  skillMarquee: {
    row1: [
      { label: "Agentic AI", lens: "eng" as const },
      { label: "LangGraph", lens: "eng" as const },
      { label: "RAG", lens: "eng" as const },
      { label: "Vector Search", lens: "eng" as const },
      { label: "pgvector", lens: "eng" as const },
      { label: "LLM APIs", lens: "eng" as const },
      { label: "Structured Outputs", lens: "eng" as const },
      { label: "Gemini Vision", lens: "eng" as const },
      { label: "TypeScript", lens: "eng" as const },
      { label: "JavaScript", lens: "eng" as const },
      { label: "Python", lens: "eng" as const },
      { label: "Java", lens: "eng" as const },
      { label: "SQL", lens: "eng" as const },
      { label: "Next.js", lens: "eng" as const },
      { label: "NestJS", lens: "eng" as const },
      { label: "React.js", lens: "eng" as const },
      { label: "PostgreSQL", lens: "eng" as const },
      { label: "Supabase", lens: "eng" as const },
    ],
    row2: [
      { label: "Product Requirements", lens: "prod" as const },
      { label: "Acceptance Criteria", lens: "prod" as const },
      { label: "Feature Validation", lens: "prod" as const },
      { label: "Roadmap Decisions", lens: "prod" as const },
      { label: "User Research", lens: "prod" as const },
      { label: "Prioritization", lens: "prod" as const },
      { label: "Cross-Team Delivery", lens: "prod" as const },
      { label: "SaaS Modeling", lens: "prod" as const },
      { label: "Data Structures & Algorithms", lens: "eng" as const },
      { label: "OOP", lens: "eng" as const },
      { label: "DBMS", lens: "eng" as const },
      { label: "Node.js", lens: "eng" as const },
      { label: "Express.js", lens: "eng" as const },
      { label: "MongoDB", lens: "eng" as const },
      { label: "REST APIs", lens: "eng" as const },
      { label: "Automated Testing", lens: "eng" as const },
      { label: "C++", lens: "eng" as const },
      { label: "Git & GitHub", lens: "eng" as const },
      { label: "Zod", lens: "eng" as const },
    ],
  },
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
    { href: "/#projects", icon: Code, label: "Projects" },
    { href: "/#revibe", icon: Compass, label: "ReVibe" },
    { href: "/#recognition", icon: Trophy, label: "Recognition" },
    { href: "/#contact", icon: Mail, label: "Contact" },
    { href: "/blog", icon: Briefcase, label: "Blog" },
  ],
  contact: {
    email: "manepallypreethika@gmail.com",
    tel: "+917801030557",
    telDisplay: "+91 78010 30557",
    cta: "I’m open to full-time AI Engineer, Software Engineer (AI / Full-Stack) and Associate Product Manager roles. Email me directly or send a quick note.",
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
      company: "Sydon AI",
      href: "#",
      badges: ["Internship", "Current"],
      location: "Amazon Seller Revenue Recovery",
      title: "Seller Research & Product Intern",
      logoUrl: "",
      start: "Oct 2026",
      end: "Present",
      active: true,
      description:
        "Owned a key product workstream for an AI-powered revenue recovery platform for Amazon sellers, defining scope, priorities, and acceptance criteria.",
      lensDescription: {
        eng: "Translated business requirements into technical specifications for an AI-powered revenue recovery platform for Amazon sellers, reviewing features and demos with Engineering, Data, Front-End, and Research teams.",
        prod: "Owned a key product workstream for an AI-powered revenue recovery platform for Amazon sellers—defining scope, priorities, and acceptance criteria, validating requirements, and analyzing seller needs and product performance to inform roadmap decisions.",
      },
    },
    {
      company: "404 Founders Hub",
      href: "#",
      badges: ["Internship", "On-campus"],
      location: "ACE Engineering College",
      title: "Frontend Developer Intern",
      logoUrl: "",
      start: "Mar 2025",
      end: "Aug 2025",
      active: false,
      description:
        "Built responsive React interfaces, integrated REST APIs and worked on MERN-stack apps.",
      lensDescription: {
        eng: "Built responsive React interfaces, integrated REST APIs and worked on MERN-stack apps.",
        prod: "Shipped features in a team with Git-based code reviews and structured feature development.",
      },
    },
  ] satisfies WorkItem[],
  education: [
    {
      school: "ACE Engineering College",
      href: "#",
      degree: "B.Tech CSE (AI & ML)",
      logoUrl: "",
      start: "Jul 2022",
      end: "Jul 2026",
      grade: "85.9",
      status: "2026 Graduate",
      description:
        "Specialization in Artificial Intelligence and Machine Learning. Core coursework in Data Structures, Algorithms, Machine Learning, DBMS, and Software Engineering.",
    },
  ],
  projects: [
    {
      id: "prep",
      title: "Prep Manager",
      kind: "Visual AI compliance agent",
      fullTitle: "Prep Manager — Visual AI Compliance Agent",
      dates: "Sep 2026",
      active: true,
      featured: true,
      shortDescription:
        "Gemini Vision agent inspecting product-prep photos for packaging, barcodes, labeling, expiry and handling with Zod-validated evidence.",
      fullDescription:
        "A Gemini Vision agent inspects product-preparation images and returns structured findings on packaging, barcodes, labeling, expiry and handling. Every output is validated against a Zod schema and backed by evidence. Accuracy was benchmarked against human reviewers on 50 product samples.",
      lensSummary: {
        eng: "A Gemini Vision agent inspects product-preparation images and returns structured findings on packaging, barcodes, labeling, expiry and handling. Every output is validated against a Zod schema and backed by evidence. Accuracy was benchmarked against human reviewers on 50 product samples.",
        prod: "Checking product-prep photos by hand is slow and inconsistent. Prep Manager gives reviewers a clear verdict for each check, with the evidence behind it, so decisions are faster and easier to trust.",
      },
      highlights: [
        "Structured vision inspection across packaging, barcodes, labeling, expiry & handling",
        "Strict Zod schema validation with evidence-backed verdicts",
        "Benchmarked against human reviewers on 50 product samples",
      ],
      technologies: ["Next.js", "TypeScript", "Gemini Vision", "Zod"],
      codeUrl: "https://github.com/MPreethika16/cube26-prp-0070-mpreethika16",
      demoUrl: "https://cube26-prp-0070-mpreethika16.vercel.app/",
      image: "/projects/prep-manager.png",
      blobs: {
        aStyle: "width:260px;height:260px;left:-40px;top:-60px;background:#7C6BFF",
        bStyle: "width:220px;height:220px;right:-30px;bottom:-40px;background:#2BB7A3",
      },
    },
    {
      id: "tutor",
      title: "TutorFlow AI",
      kind: "AI assessment platform",
      fullTitle: "TutorFlow AI — AI-Powered Assessment Platform",
      dates: "Jul 2026",
      active: true,
      shortDescription:
        "AI-powered assessment platform supporting MCQ, typed and voice responses with structured LLM grading and teacher review.",
      fullDescription:
        "A LangGraph workflow grades MCQ, typed and voice answers with structured LLM output. pgvector supplies semantic context, evaluation runs asynchronously, and the codebase passes 394 of 394 tests across 60 suites.",
      lensSummary: {
        eng: "A LangGraph workflow grades MCQ, typed and voice answers with structured LLM output. pgvector supplies semantic context, evaluation runs asynchronously, and the codebase passes 394 of 394 tests across 60 suites.",
        prod: "Grading mixed-format answers takes teachers hours. TutorFlow does the first pass automatically and sends answers to the teacher for review, saving time without taking away the final say.",
      },
      highlights: [
        "LangGraph-based RAG & multi-modal evaluation pipeline (MCQ, typed, voice)",
        "PostgreSQL + pgvector semantic retrieval & asynchronous evaluation",
        "Human-in-the-loop teacher review & 394/394 passing tests across 60 suites",
      ],
      technologies: ["Next.js", "NestJS", "PostgreSQL", "LangGraph", "pgvector"],
      codeUrl: "https://github.com/MPreethika16/tutorflow-ai",
      image: "/projects/tutorflow-cover.svg",
      blobs: {
        aStyle: "width:220px;height:220px;right:10%;top:-80px;background:#FF8FBF",
        bStyle: "width:200px;height:200px;left:-20px;bottom:-80px;background:#6E5BFF",
      },
    },
    {
      id: "brain",
      title: "Second Brain",
      kind: "AI knowledge manager",
      fullTitle: "Second Brain — AI-Powered Personal Knowledge Manager",
      dates: "Feb 2026",
      active: true,
      shortDescription:
        "Personal knowledge management application with secure note storage, AI-powered retrieval and user-specific RAG.",
      fullDescription:
        "Backend APIs and a RAG pipeline retrieve knowledge per user, secured with Supabase Auth and PostgreSQL Row Level Security so nobody can read another person’s notes.",
      lensSummary: {
        eng: "Backend APIs and a RAG pipeline retrieve knowledge per user, secured with Supabase Auth and PostgreSQL Row Level Security so nobody can read another person’s notes.",
        prod: "Notes pile up and become impossible to find. Second Brain lets people search their own knowledge by meaning, privately.",
      },
      highlights: [
        "Vector-search RAG pipeline for grounded personal Q&A",
        "Supabase Authentication & PostgreSQL Row Level Security (RLS)",
        "Secure multi-tenant note and document isolation",
      ],
      technologies: ["React", "Node.js", "Express", "Supabase", "OpenAI API"],
      codeUrl: "https://github.com/MPreethika16/second_brain",
      demoUrl: "https://second-brain-six-theta.vercel.app/",
      image: "/projects/second-brain.png",
      blobs: {
        aStyle: "width:180px;height:180px;left:-30px;top:-50px;background:#3CCFB8",
        bStyle: "width:160px;height:160px;right:-40px;bottom:-60px;background:#8FD3FF",
      },
    },
    {
      id: "counsel",
      title: "CounselWeb",
      kind: "College counselling",
      fullTitle: "CounselWeb — AI-Powered College Recommendation Platform",
      dates: "Apr 2026",
      active: true,
      shortDescription:
        "Data-driven college counselling platform that helps students explore options based on rank, branch, category, location and historical admission data.",
      fullDescription:
        "A Node.js and Express service over MongoDB recommends colleges using rank, branch, category, location and historical admission data.",
      lensSummary: {
        eng: "A Node.js and Express service over MongoDB recommends colleges using rank, branch, category, location and historical admission data.",
        prod: "Students facing counselling struggle to know which colleges are realistic for them. CounselWeb shows options grounded in real past admissions.",
      },
      highlights: [
        "Rank-based college recommendation engine",
        "Multi-attribute filtering by branch, category, location & fee",
        "Historical admission cutoff modeling & indexing in MongoDB",
      ],
      technologies: ["Node.js", "Express", "MongoDB"],
      codeUrl: "https://github.com/MPreethika16/CounselWeb",
      demoUrl: "https://counsel-web-nu.vercel.app/",
      image: "/projects/counselweb.png",
      blobs: {
        aStyle: "width:180px;height:180px;right:-30px;top:-50px;background:#FFB86B",
        bStyle: "width:160px;height:160px;left:-40px;bottom:-60px;background:#FF7A85",
      },
    },
  ] satisfies ProjectItem[],
  revibe: {
    title: "Building ReVibe",
    role: "Founder",
    stage: "Validation",
    tagline: "My early-stage startup. Role: founder. Stage: validation.",
    introQuestion:
      "“Why do so many people start learning something they genuinely care about, but stop within weeks?”",
    problemContext:
      "Staying consistent is harder than starting. ReVibe explores this persistence gap and what actually helps people keep going.",
    chips: [
      "User research",
      "Drop-off interviews",
      "Assumption testing",
      "Lightweight interventions",
    ],
    funnel: [
      { label: "Ideas submitted", value: "100+", width: "100%" },
      { label: "Shortlisted", value: "Top 16", width: "32%" },
      { label: "Grand Finale winner", value: "Top 5", width: "12%" },
    ],
    milestone: {
      title: "Cyient Foundation & ICT Academy Pitch Fest 2026",
      award: "Grand Finale Winner · Top 5",
      date: "February 2026",
      summary:
        "Selected from 100+ ideas into the Top 16 and then Grand Finale Top 5 at the Cyient Foundation & ICT Academy Pitch Fest 2026, pitching ReVibe's AI-enabled behavioral systems and scalable SaaS business modeling to industry leaders.",
      image: "/revibe/cyient-pitchfest.jpg",
      imageCaption:
        "Cyient Foundation & ICT Academy Pitch Fest 2026 — Grand Finale Winner (Top 5)",
    },
  },
  achievements: [
    {
      title: "Grand Finale Winner, Pitch Fest",
      organization: "Cyient Foundation & ICT Academy, Feb 2026",
      date: "February 2026",
      initiative: "ReVibe",
      description:
        "Pitched ReVibe (Top 5 out of 100+ ideas), showcasing AI-enabled behavioral systems and scalable SaaS business modeling.",
    },
    {
      title: "Certified Smart Coder",
      organization: "Smart Interviews, Dec 2024",
      date: "December 2024",
      initiative: "Data Structures & Algorithms",
      description: "Algorithms and CS fundamentals.",
    },
  ],
  hackathons: [],
};
