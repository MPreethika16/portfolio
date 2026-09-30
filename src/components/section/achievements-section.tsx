import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { Trophy, Award, CheckCircle } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

export default function AchievementsSection() {
  const achievements = DATA.achievements || [];

  return (
    <section id="achievements" className="w-full">
      <div className="flex min-h-0 flex-col gap-y-6">
        <div className="flex items-center justify-between">
          <BlurFade delay={BLUR_FADE_DELAY * 12}>
            <div className="flex items-center gap-2">
              <Trophy className="size-5 text-amber-500" />
              <h2 className="text-xl font-bold tracking-tight">Achievements & Certifications</h2>
            </div>
          </BlurFade>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {achievements.map((item, index) => (
            <BlurFade
              key={item.title + index}
              delay={BLUR_FADE_DELAY * 13 + index * 0.05}
            >
              <div className="border border-border/80 rounded-xl p-4 bg-card/60 flex flex-col gap-2 h-full hover:border-border hover:shadow-xs transition-all">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="size-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                      <Award className="size-4" />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-semibold text-sm leading-tight">
                        {item.title}
                      </h3>
                      <span className="text-xs text-muted-foreground font-medium pt-0.5">
                        {item.organization}
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] tabular-nums text-muted-foreground font-medium bg-muted px-2 py-0.5 rounded-md shrink-0">
                    {item.date}
                  </span>
                </div>

                {item.description && (
                  <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                    {item.description}
                  </p>
                )}

                {item.initiative && (
                  <div className="mt-auto pt-2 flex items-center gap-1.5 text-[11px] font-medium text-primary">
                    <CheckCircle className="size-3" />
                    <span>{item.initiative}</span>
                  </div>
                )}
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
