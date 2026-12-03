/* eslint-disable @next/next/no-img-element */
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import {
  Trophy,
  Compass,
  Target,
  CheckCircle2,
} from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";

const BLUR_FADE_DELAY = 0.04;

export default function RevibeSection() {
  const { revibe } = DATA;

  return (
    <section id="revibe" className="w-full scroll-mt-24">
      <div className="flex min-h-0 flex-col gap-y-8">
        {/* Section Header */}
        <div className="flex flex-col gap-y-4 items-center justify-center text-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">Startup</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-2 items-center justify-center">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <Compass className="size-3.5" /> Early-Stage Exploration
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              {revibe.title}
            </h2>
            <p className="text-muted-foreground md:text-base/relaxed lg:text-base/relaxed text-balance text-center max-w-xl">
              {revibe.tagline}
            </p>
          </div>
        </div>

        {/* Distinctive ReVibe Card */}
        <BlurFade delay={BLUR_FADE_DELAY * 10}>
          <div className="border border-border/80 rounded-2xl p-6 sm:p-8 bg-card/60 shadow-xs flex flex-col gap-6">
            {/* Top Identity & Status */}
            <div className="flex items-center justify-between gap-3 flex-wrap pb-4 border-b border-border/60">
              <div className="flex items-center gap-2.5">
                <span className="text-lg font-bold tracking-tight">ReVibe</span>
                <Badge variant="outline" className="text-xs font-semibold text-primary border-primary/30 bg-primary/5">
                  Role: {revibe.role}
                </Badge>
              </div>

              <Badge variant="secondary" className="gap-1.5 py-1 px-3 text-xs font-medium">
                <Target className="size-3.5 text-primary" />
                {revibe.stage}
              </Badge>
            </div>

            {/* Core Framing Question & Problem Context */}
            <div className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
              <p className="text-foreground font-medium text-base italic border-l-2 border-primary/60 pl-4 py-0.5">
                &ldquo;{revibe.introQuestion}&rdquo;
              </p>
              <p>{revibe.problemContext}</p>
            </div>

            {/* Current Focus Points */}
            <div className="flex flex-col gap-2.5 pt-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Current Stage & Focus
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(revibe.chips ?? []).map((focus, idx) => (
                  <div
                    key={idx}
                    className="border border-border/70 bg-background/50 rounded-xl p-3 flex items-start gap-2.5 text-xs text-foreground/90 font-medium"
                  >
                    <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                    <span>{focus}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Milestone & Cyient Pitch Fest Photo Spotlight */}
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex items-center gap-2">
                <Trophy className="size-4 text-amber-500 shrink-0" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Milestone: {revibe.milestone.title}
                </h4>
                <Badge className="ml-auto text-[10px] bg-primary/10 text-primary border border-primary/20 hover:bg-primary/15">
                  {revibe.milestone.award}
                </Badge>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {revibe.milestone.summary}
              </p>

              {/* Real Photo Card */}
              <div className="mt-2 rounded-xl overflow-hidden border border-border/80 bg-background shadow-xs">
                <div className="relative w-full aspect-16/10 sm:aspect-16/9 bg-muted/30">
                  <img
                    src={revibe.milestone.image}
                    alt={revibe.milestone.imageCaption}
                    className="w-full h-full object-contain sm:object-cover object-center"
                    loading="lazy"
                  />
                </div>
                <div className="p-3 bg-muted/40 border-t border-border/60 text-center">
                  <p className="text-xs font-medium text-muted-foreground">
                    {revibe.milestone.imageCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
