import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsSection() {
  return (
    <section id="projects" className="w-full">
      <div className="flex min-h-0 flex-col gap-y-8">
        <div className="flex flex-col gap-y-4 items-center justify-center text-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">Projects</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-2 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Featured Projects</h2>
            <p className="text-muted-foreground md:text-base/relaxed lg:text-base/relaxed text-balance text-center max-w-xl">
              End-to-end full-stack applications and AI systems engineered from concept to implementation.
            </p>
          </div>
        </div>

        {/* 2-column on desktop, 1-column on mobile */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 max-w-[800px] mx-auto auto-rows-fr w-full">
          {DATA.projects.map((project, id) => (
            <BlurFade
              key={project.title}
              delay={BLUR_FADE_DELAY * 12 + id * 0.05}
              className="h-full"
            >
              <ProjectCard
                title={project.title}
                fullTitle={project.fullTitle}
                dates={project.dates}
                shortDescription={project.shortDescription}
                fullDescription={project.fullDescription}
                technologies={project.technologies}
                codeUrl={project.codeUrl ?? ""}
                demoUrl={project.demoUrl}
                image={project.image}
              />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
