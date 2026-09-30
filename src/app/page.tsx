import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import RevibeSection from "@/components/section/revibe-section";
import AchievementsSection from "@/components/section/achievements-section";
import {
  FileText,
  Mail,
  GraduationCap,
  Sparkles,
  ArrowDown,
} from "lucide-react";
import { Icons } from "@/components/icons";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative pb-16">
      {/* HERO SECTION */}
      <section id="hero" className="scroll-mt-24">
        <div className="mx-auto w-full max-w-2xl space-y-6">
          <div className="gap-4 gap-y-6 flex flex-col md:flex-row justify-between items-start md:items-center">
            <div className="gap-3 flex flex-col order-2 md:order-1 flex-1">
              <div className="flex flex-col gap-1">
                <BlurFadeText
                  delay={BLUR_FADE_DELAY}
                  className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
                  yOffset={8}
                  text={DATA.heroGreeting}
                />
                <BlurFade delay={BLUR_FADE_DELAY * 1.5}>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs sm:text-sm font-semibold bg-primary/10 text-primary border border-primary/20">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      {DATA.title}
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-muted text-muted-foreground border border-border">
                      <GraduationCap className="size-3.5 text-primary" />
                      {DATA.educationStatus}
                    </div>
                  </div>
                </BlurFade>
              </div>

              <BlurFadeText
                className="text-muted-foreground text-base sm:text-lg leading-relaxed pt-1"
                delay={BLUR_FADE_DELAY * 2}
                text={DATA.description}
              />

              {/* PRIMARY HERO BUTTONS */}
              <BlurFade delay={BLUR_FADE_DELAY * 2.5}>
                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <Button asChild size="sm" className="rounded-xl gap-2 font-medium shadow-xs">
                    <a href="#projects">
                      <ArrowDown className="size-4" />
                      View Projects
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm" className="rounded-xl gap-2 font-medium">
                    <a href={DATA.resumeUrl} target="_blank" rel="noopener noreferrer">
                      <FileText className="size-4" />
                      Resume
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm" className="rounded-xl gap-2 font-medium">
                    <a
                      href={DATA.contact.social.GitHub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Profile"
                    >
                      <Icons.github className="size-4" />
                      GitHub
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm" className="rounded-xl gap-2 font-medium">
                    <a
                      href={DATA.contact.social.LinkedIn.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn Profile"
                    >
                      <Icons.linkedin className="size-4" />
                      LinkedIn
                    </a>
                  </Button>
                </div>
              </BlurFade>

              {/* SECONDARY ROW (LeetCode + Email ONLY - NO DUPLICATES) */}
              <BlurFade delay={BLUR_FADE_DELAY * 2.8}>
                <div className="flex items-center gap-2 pt-1 text-xs">
                  <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="h-8 rounded-lg gap-1.5 px-2.5 text-muted-foreground hover:text-foreground"
                  >
                    <a
                      href={DATA.contact.social.LeetCode.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LeetCode Profile"
                    >
                      <Icons.leetcode className="size-3.5" />
                      <span>LeetCode</span>
                    </a>
                  </Button>

                  <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="h-8 rounded-lg gap-1.5 px-2.5 text-muted-foreground hover:text-foreground"
                  >
                    <a
                      href={`mailto:${DATA.contact.email}`}
                      aria-label="Send Email"
                    >
                      <Mail className="size-3.5" />
                      <span>{DATA.contact.email}</span>
                    </a>
                  </Button>
                </div>
              </BlurFade>
            </div>

            {/* REAL PROFILE PHOTOGRAPH (MODERATELY INCREASED 20-30%) */}
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2 flex flex-col items-center justify-center shrink-0">
              <Avatar className="size-28 sm:size-32 md:size-36 border-2 border-border shadow-md ring-4 ring-muted bg-muted/30 overflow-hidden">
                <AvatarImage
                  src={DATA.avatarUrl}
                  alt={DATA.displayName}
                  className="object-cover object-[center_30%]"
                />
                <AvatarFallback className="text-xl font-bold bg-muted text-foreground">
                  {DATA.initials}
                </AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold tracking-tight">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans text-sm sm:text-base leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>{DATA.summary}</Markdown>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* WORK EXPERIENCE SECTION */}
      <section id="experience" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight">Work Experience</h2>
              <span className="text-xs text-muted-foreground flex items-center gap-1 font-medium">
                <Sparkles className="size-3 text-primary" /> Verified Internship
              </span>
            </div>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>

      {/* SOFTWARE PROJECTS SECTION */}
      <ProjectsSection />

      {/* DEDICATED BUILDING REVIBE SECTION */}
      <RevibeSection />

      {/* ACHIEVEMENTS SECTION */}
      <section id="achievements" className="scroll-mt-24">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <AchievementsSection />
        </BlurFade>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 12}>
            <h2 className="text-xl font-bold tracking-tight">Education</h2>
          </BlurFade>
          <div className="flex flex-col gap-6">
            {DATA.education.map((education) => (
              <BlurFade
                key={education.school}
                delay={BLUR_FADE_DELAY * 13}
              >
                <div className="border border-border/80 rounded-xl p-5 bg-card/60 flex flex-col gap-2.5">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div className="flex flex-col gap-0.5">
                      <div className="font-semibold text-base flex items-center gap-2">
                        {education.school}
                      </div>
                      <div className="font-sans text-sm text-primary font-medium">
                        {education.degree}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                        {education.status}
                      </span>
                      <span className="text-xs tabular-nums text-muted-foreground font-medium bg-muted px-2.5 py-1 rounded-md">
                        {education.start} - {education.end}
                      </span>
                    </div>
                  </div>
                  <div className="text-xs font-medium text-foreground/80">
                    Academic Score: <span className="font-bold text-foreground">{education.grade}</span>
                  </div>
                  {education.description && (
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-0.5">
                      {education.description}
                    </p>
                  )}
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-5">
          <BlurFade delay={BLUR_FADE_DELAY * 14}>
            <h2 className="text-xl font-bold tracking-tight">Skills</h2>
          </BlurFade>
          <div className="flex flex-col gap-5">
            {DATA.skillCategories.map((group, groupIndex) => (
              <BlurFade
                key={group.category}
                delay={BLUR_FADE_DELAY * 15 + groupIndex * 0.04}
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {group.category}
                    </span>
                    <div className="flex-1 h-px bg-border/60" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <div
                        key={skill}
                        className="border bg-card hover:bg-muted/60 border-border/80 ring-1 ring-border/20 rounded-lg h-8 px-3 flex items-center transition-colors shadow-2xs"
                      >
                        <span className="text-foreground text-xs font-medium sm:text-sm">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <ContactSection />
    </main>
  );
}
