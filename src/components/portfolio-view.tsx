/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { DATA, ProjectItem } from "@/data/resume";
import {
  ArrowUpRight,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Send,
  X,
} from "lucide-react";

type Lens = "eng" | "prod";

function ThemeContrastIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" />
    </svg>
  );
}

function subscribeLens(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("lens-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("lens-change", callback);
  };
}

function getLensSnapshot(): Lens {
  try {
    return localStorage.getItem("lens") === "prod" ? "prod" : "eng";
  } catch {
    return "eng";
  }
}

function getLensServerSnapshot(): Lens {
  return "eng";
}

export default function PortfolioView() {
  const { resolvedTheme, setTheme } = useTheme();
  const lens = useSyncExternalStore(
    subscribeLens,
    getLensSnapshot,
    getLensServerSnapshot
  );
  const [swapKey, setSwapKey] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [sending, setSending] = useState(false);
  const [scoreDisplay, setScoreDisplay] = useState("0.0");

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastFocusedBtnRef = useRef<HTMLButtonElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-lens", lens);
  }, [lens]);

  useEffect(() => {
    const activeTheme = resolvedTheme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", activeTheme);
  }, [resolvedTheme]);

  // Scroll reveal and 85.9% score count-up
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rvs = document.querySelectorAll<HTMLElement>(".rv");

    const animateScore = () => {
      const target = 85.9;
      if (reduce) {
        setScoreDisplay("85.9");
        return;
      }
      let start: number | null = null;
      const dur = 1200;
      const step = (ts: number) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / dur, 1);
        const eased = target * (1 - Math.pow(1 - p, 3));
        setScoreDisplay(eased.toFixed(1));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!("IntersectionObserver" in window) || reduce) {
      rvs.forEach((el) => el.classList.add("in"));
      animateScore();
      return;
    }

    let scoreStarted = false;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const parent = el.parentElement;
          const sibIndex = parent
            ? Array.prototype.indexOf.call(parent.children, el)
            : 0;
          el.style.transitionDelay = `${Math.min(sibIndex * 50, 180)}ms`;
          el.classList.add("in");

          if (!scoreStarted && el.hasAttribute("data-score-counter")) {
            scoreStarted = true;
            animateScore();
          }
          io.unobserve(el);
        });
      },
      { threshold: 0.1 }
    );

    rvs.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Modal Escape key & scroll lock
  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        lastFocusedBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2400);
  }, []);

  const handleLensChange = (nextLens: Lens) => {
    if (lens === nextLens) return;
    setSwapKey((k) => k + 1);
    document.documentElement.setAttribute("data-lens", nextLens);
    try {
      localStorage.setItem("lens", nextLens);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event("lens-change"));
  };

  const handleToggleTheme = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const handleCopy = async (value: string, label: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
        showToast(`${label} copied`);
      } else {
        showToast(`Couldn’t copy. ${label}: ${value}`);
      }
    } catch {
      showToast(`Couldn’t copy. ${label}: ${value}`);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const who = String(formData.get("who") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const msg = String(formData.get("msg") ?? "").trim();

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ who, email, msg }),
      });
      const data = await res.json().catch(() => null);

      if (res.ok && data?.delivered) {
        form.reset();
        const channels: string[] = Array.isArray(data.channels) ? data.channels : [];
        if (channels.includes("email") && channels.includes("whatsapp")) {
          showToast("Sent to Preethika’s email and WhatsApp");
        } else if (channels.includes("whatsapp")) {
          showToast("Sent directly to Preethika’s WhatsApp");
        } else {
          showToast("Sent directly to Preethika’s email");
        }
        return;
      }

      // Client-side Web3Forms fallback (public key works directly from browser)
      const publicWeb3Key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
      if (publicWeb3Key) {
        const w3Res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: publicWeb3Key,
            subject: `Portfolio inquiry from ${who}`,
            from_name: who,
            name: who,
            email,
            message: msg,
          }),
        });
        const w3Data = await w3Res.json().catch(() => null);
        if (w3Res.ok && w3Data?.success) {
          form.reset();
          showToast("Sent directly to Preethika’s email");
          return;
        }
      }
    } catch {
      // Fall back to direct email client if API is unreachable
    } finally {
      setSending(false);
    }

    // Fallback when background provider keys aren't configured yet
    const subject = `Opportunity from ${who}`;
    const body = `${msg}\n\n${who}\n${email}`;
    window.location.href = `mailto:${DATA.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    showToast("Opening your email app");
  };

  const handleSendWhatsApp = () => {
    const form = formRef.current;
    const formData = form ? new FormData(form) : null;
    const who = String(formData?.get("who") ?? "").trim();
    const email = String(formData?.get("email") ?? "").trim();
    const msg = String(formData?.get("msg") ?? "").trim();

    const phoneDigits = DATA.contact.tel.replace(/[^\d]/g, "");
    const lines = [
      "Hi Preethika,",
      ...(msg ? ["", msg] : ["I’d love to connect regarding an opportunity."]),
      ...(who || email ? ["", [who, email].filter(Boolean).join(" · ")] : []),
    ];
    const url = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    showToast("Opening WhatsApp chat");
  };

  return (
    <>
      {/* Sticky Editorial Header */}
      <header className="top">
        <div className="wrap">
          <a className="brand" href="#top">
            <span className="brand-name">{DATA.displayName}</span>
            <span className="brand-sub">{DATA.tag}</span>
          </a>

          <nav aria-label="Sections">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#revibe">ReVibe</a>
            <a href="#recognition">Recognition</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="controls">
            <div className="lens" role="group" aria-label="View my work as">
              <span className="thumb" aria-hidden="true" />
              <button
                type="button"
                aria-pressed={lens === "eng"}
                onClick={() => handleLensChange("eng")}
              >
                Engineer
              </button>
              <button
                type="button"
                aria-pressed={lens === "prod"}
                onClick={() => handleLensChange("prod")}
              >
                Product
              </button>
            </div>

            <button
              className="icon-btn"
              type="button"
              onClick={handleToggleTheme}
              aria-label="Toggle light or dark theme"
              title="Toggle theme"
            >
              <ThemeContrastIcon />
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="wrap">
        {/* EDITORIAL HERO */}
        <section className="hero" aria-label="Introduction">
          <div className="hero-grid rv">
            <div className="hero-copy">
              <div className="status-note">
                <span className="status-dot" aria-hidden="true" />
                <span>
                  {DATA.currentRolePill} · {DATA.availabilityPill}
                </span>
              </div>

              <h1>
                <span className="hi">Hi, I’m Preethika.</span>
                I build AI products{" "}
                <span key={`h1-${swapKey}-${lens}`} className="lens-swap inline">
                  {lens === "eng"
                    ? "that hold up in production."
                    : "that solve real problems."}
                </span>
              </h1>

              <p
                key={`stmt-${swapKey}-${lens}`}
                className="statement lens-swap"
              >
                {lens === "eng"
                  ? "Agentic workflows, semantic retrieval, and tested full-stack systems—from the first schema to the final deploy."
                  : "I turn customer pain points into scoped, shipped features and keep engineering, data, and design moving together."}
              </p>

              <div className="hero-actions">
                <a className="btn solid" href="#projects">
                  Projects
                </a>
                <a
                  className="btn"
                  href={DATA.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Résumé <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>

              <div className="hero-links">
                <a
                  href={DATA.contact.social.LinkedIn.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href={DATA.contact.social.GitHub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                <a
                  href={DATA.contact.social.LeetCode.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LeetCode
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(DATA.contact.email, "Email")}
                  aria-label="Copy email address"
                >
                  {DATA.contact.email}
                  <Copy className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Unified circular profile photo */}
            <div className="hero-photo">
              <div className="profile-frame">
                <img src={DATA.avatarUrl} alt={DATA.displayName} />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-base font-semibold text-[var(--ink)]">
                  {DATA.displayName}
                </span>
                <span className="hero-meta">
                  {DATA.location}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT & EXPERIENCE */}
        <section className="sec" id="about">
          <div className="sec-head">
            <h2>About &amp; experience</h2>
            <p>Toggle Engineer / Product above to shift perspective</p>
          </div>
          <div className="split-2 rv">
            <div>
              <p className="label">Background</p>
              <div key={`about-${swapKey}-${lens}`} className="lens-swap">
                {(lens === "eng" ? DATA.aboutLens.eng : DATA.aboutLens.prod).map(
                  (paragraph, idx) => (
                    <p key={idx} className="prose-text">
                      {paragraph}
                    </p>
                  )
                )}
              </div>
            </div>

            <div>
              <p className="label">Experience</p>
              <div className="timeline">
                {DATA.work.map((job) => (
                  <div className="job" key={job.company}>
                    <span
                      className={`dot ${job.active ? "on" : ""}`}
                      aria-hidden="true"
                    />
                    <div>
                      <h3>
                        {job.title} — {job.company}
                      </h3>
                      <p className="meta">
                        {job.start} – {job.end}
                      </p>
                      <p
                        key={`job-${job.company}-${swapKey}-${lens}`}
                        className="lens-swap"
                      >
                        {lens === "eng"
                          ? job.lensDescription.eng
                          : job.lensDescription.prod}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS (Equal 2x2 grid on desktop, 1 col on mobile) */}
        <section className="sec" id="projects">
          <div className="sec-head">
            <h2>Projects</h2>
            <p>Click any project for architecture &amp; context</p>
          </div>
          <div className="projects-grid">
            {DATA.projects.map((proj) => {
              const isSvg = proj.image.endsWith(".svg");
              return (
                <button
                  key={proj.id}
                  type="button"
                  className="proj rv"
                  onClick={(e) => {
                    lastFocusedBtnRef.current = e.currentTarget;
                    setSelectedProject(proj);
                  }}
                >
                  <div className="art" aria-hidden="true">
                    <img
                      src={proj.image}
                      alt={`${proj.title} preview`}
                      className={isSvg ? "svg-fit" : ""}
                      loading="lazy"
                    />
                  </div>
                  <div className="body">
                    <div className="proj-top">
                      <h3>{proj.title}</h3>
                      <span className="proj-date">{proj.dates}</span>
                    </div>
                    <p className="kind">{proj.shortDescription}</p>
                    <span className="proj-stack">
                      {proj.technologies.join(" · ")}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* BUILDING REVIBE */}
        <section className="sec" id="revibe">
          <div className="sec-head">
            <h2>{DATA.revibe.title}</h2>
            <p>Founder · Problem Validation</p>
          </div>
          <div className="split-2 rv">
            <div>
              <p className="question">{DATA.revibe.introQuestion}</p>
              <p
                className="prose-text"
                style={{ color: "var(--muted-ink)" }}
              >
                {DATA.revibe.problemContext}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6">
              <div>
                <p className="label">{DATA.revibe.milestone.title}</p>
                <div className="revibe-stats">
                  {DATA.revibe.funnel.map((step) => (
                    <div className="r-stat" key={step.label}>
                      <b>{step.value}</b>
                      <span>{step.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="font-mono text-[13.5px] text-[var(--muted-ink)] m-0">
                Focus: {DATA.revibe.chips.join(" · ")}
              </p>
            </div>
          </div>

          <div className="revibe-spotlight rv">
            <div className="revibe-photo">
              <img
                src={DATA.revibe.milestone.image}
                alt={DATA.revibe.milestone.imageCaption}
                loading="lazy"
              />
            </div>
            <div className="flex flex-col gap-3">
              <p className="label m-0">{DATA.revibe.milestone.award}</p>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold m-0">
                {DATA.revibe.milestone.title}
              </h3>
              <p className="text-[16.5px] m-0 text-[var(--muted-ink)] leading-relaxed">
                {DATA.revibe.milestone.summary}
              </p>
            </div>
          </div>
        </section>

        {/* RECOGNITION */}
        <section className="sec" id="recognition">
          <div className="sec-head">
            <h2>Recognition</h2>
          </div>
          <div className="recog-grid rv">
            {DATA.achievements.map((item) => (
              <div className="award" key={item.title}>
                <h3>{item.title}</h3>
                <p className="meta">{item.organization}</p>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION (Separate Section) */}
        <section className="sec" id="education">
          <div className="sec-head">
            <h2>Education</h2>
          </div>
          <div className="edu-grid rv" data-score-counter>
            <div>
              <p className="big">
                <span>{scoreDisplay}</span>%
              </p>
              <span className="block font-mono text-[13px] text-[var(--copper)] mt-2">
                {DATA.education[0].status}
              </span>
            </div>
            <div className="award">
              <h3>{DATA.education[0].degree}</h3>
              <p className="meta">
                {DATA.education[0].school} · {DATA.education[0].start} –{" "}
                {DATA.education[0].end}
              </p>
              <p>{DATA.education[0].description}</p>
            </div>
          </div>
        </section>

        {/* SKILLS INDEX */}
        <section className="sec" aria-label="Skills">
          <div className="sec-head">
            <h2>Capabilities &amp; stack</h2>
            <p>
              Emphasizing {lens === "eng" ? "engineering" : "product"} focus
            </p>
          </div>
          <div className="skills-index rv">
            {DATA.skillCategories.map((group) => {
              const isEngGroup =
                group.category === "AI Engineering" ||
                group.category === "Web & Backend" ||
                group.category === "Languages" ||
                group.category === "Databases & Tools";
              return (
                <div
                  key={group.category}
                  className={`skill-group ${
                    lens === "eng" && isEngGroup ? "active" : ""
                  }`}
                >
                  <p className="skill-group-title">{group.category}</p>
                  <p className="skill-list">{group.skills.join(" · ")}</p>
                </div>
              );
            })}
            <div
              className={`skill-group ${lens === "prod" ? "active" : ""}`}
            >
              <p className="skill-group-title">Product &amp; Discovery</p>
              <p className="skill-list">
                Product Requirements · Acceptance Criteria · Feature Validation ·
                Roadmap Decisions · User Research · Prioritization · Cross-Team
                Delivery · SaaS Modeling
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="sec" id="contact">
          <div className="split-2 rv">
            <div>
              <p className="label">Contact</p>
              <h2 className="look">
                Looking for an AI Engineer or Product Builder?
              </h2>
              <p
                className="prose-text"
                style={{ color: "var(--muted-ink)", marginTop: 14 }}
              >
                {DATA.contact.cta}
              </p>

              <div className="copyrow">
                <span>
                  <Mail className="size-4 shrink-0 text-[var(--copper)]" aria-hidden="true" />
                  {DATA.contact.email}
                </span>
                <button
                  className="btn"
                  type="button"
                  onClick={() => handleCopy(DATA.contact.email, "Email")}
                >
                  Copy
                </button>
              </div>

              <div className="hero-links">
                <a
                  href={DATA.contact.social.LinkedIn.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href={DATA.contact.social.GitHub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                <a
                  href={DATA.contact.social.LeetCode.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LeetCode
                </a>
                <a href={DATA.contact.social.phone.url}>
                  <Phone className="size-3.5" aria-hidden="true" />
                  {DATA.contact.telDisplay}
                </a>
                <a
                  href={`https://wa.me/${DATA.contact.tel.replace(/[^\d]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="size-3.5" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>

            <form ref={formRef} className="note" onSubmit={handleFormSubmit}>
              <h3>Send a note</h3>
              <label>
                Your name &amp; company
                <input
                  name="who"
                  required
                  autoComplete="name"
                  placeholder="e.g., Arjun Mehta, Hiring Manager"
                />
              </label>
              <label>
                Your email
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="arjun@company.com"
                />
              </label>
              <label>
                Role / opportunity
                <textarea
                  name="msg"
                  required
                  placeholder="Hi Preethika, we’d love to discuss an AI Engineer / APM opportunity..."
                />
              </label>
              <div className="form-actions">
                <button className="send" type="submit" disabled={sending}>
                  {sending ? "Sending..." : "Send to Email"}
                  <Send className="size-4" aria-hidden="true" />
                </button>
                <button
                  className="send-wa"
                  type="button"
                  onClick={handleSendWhatsApp}
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Send via WhatsApp
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="wrap foot">
        <span>© 2026 {DATA.displayName}</span>
        <nav aria-label="Profiles">
          <a
            href={DATA.contact.social.GitHub.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href={DATA.contact.social.LeetCode.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            LeetCode
          </a>
          <a href={DATA.resumeUrl} target="_blank" rel="noopener noreferrer">
            Résumé
          </a>
          <Link href="/blog">Blog</Link>
        </nav>
      </footer>

      {/* PROJECT DETAILS MODAL */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-proj-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedProject(null);
              lastFocusedBtnRef.current?.focus();
            }
          }}
        >
          <div className="relative w-full max-w-[720px] max-h-[calc(100dvh-48px)] overflow-y-auto rounded-[18px] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-2xl">
            <button
              className="icon-btn absolute top-3 right-3 z-10"
              type="button"
              onClick={() => {
                setSelectedProject(null);
                lastFocusedBtnRef.current?.focus();
              }}
              aria-label="Close"
            >
              <X className="size-4" />
            </button>

            <div className="relative h-[220px] sm:h-[280px] w-full overflow-hidden border-b border-[var(--line)] bg-[#172421]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className={
                  selectedProject.image.endsWith(".svg")
                    ? "w-full h-full object-contain"
                    : "w-full h-full object-cover object-top"
                }
              />
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="modal-proj-title"
                className="font-[family-name:var(--font-display)] text-2xl sm:text-[28px] font-bold tracking-tight m-0"
              >
                {selectedProject.title}
              </h3>
              <p className="font-mono text-[13.5px] text-[var(--muted-ink)] mt-1 mb-5">
                {selectedProject.kind} · {selectedProject.dates}
              </p>

              <div key={`modal-${lens}`} className="lens-swap">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--copper)] mb-2">
                  {lens === "eng" ? "How it’s built" : "The problem it solves"}
                </h4>
                <p className="text-[16.5px] leading-relaxed mb-4">
                  {lens === "eng"
                    ? selectedProject.lensSummary.eng
                    : selectedProject.lensSummary.prod}
                </p>
              </div>

              {selectedProject.highlights.length > 0 && (
                <ul className="space-y-2 mb-5 text-[15.5px] text-[var(--muted-ink)] list-disc pl-5">
                  {selectedProject.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              <p className="font-mono text-[13px] text-[var(--accent)] mb-6">
                {selectedProject.technologies.join(" · ")}
              </p>

              <div className="flex flex-wrap gap-2.5">
                {selectedProject.demoUrl && (
                  <a
                    className="btn solid"
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="size-4" />
                    Live demo
                  </a>
                )}
                {selectedProject.codeUrl && (
                  <a
                    className={`btn ${!selectedProject.demoUrl ? "solid" : ""}`}
                    href={selectedProject.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View code
                  </a>
                )}
                {!selectedProject.demoUrl && !selectedProject.codeUrl && (
                  <a
                    className="btn solid"
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                  >
                    Request walkthrough
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      <div
        className={`toast ${toastVisible ? "show" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toastMsg}
      </div>
    </>
  );
}
