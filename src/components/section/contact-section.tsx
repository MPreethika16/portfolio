import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";
import { Button } from "@/components/ui/button";
import { Mail, FileText, Phone } from "lucide-react";
import { Icons } from "@/components/icons";

export default function ContactSection() {
  return (
    <section id="contact" className="w-full scroll-mt-32 pt-4 pb-12">
      <div className="border border-border/90 rounded-2xl p-8 sm:p-12 relative overflow-hidden bg-card/80 shadow-md">
        {/* Top Tag */}
        <div className="absolute -top-3.5 border bg-primary z-10 rounded-xl px-4 py-0.5 left-1/2 -translate-x-1/2 shadow-xs">
          <span className="text-primary-foreground text-xs sm:text-sm font-semibold tracking-wide">
            Get in Touch
          </span>
        </div>

        {/* Ambient Grid Effect */}
        <div className="absolute inset-0 top-0 left-0 right-0 h-full rounded-2xl overflow-hidden pointer-events-none opacity-40">
          <FlickeringGrid
            className="h-full w-full"
            squareSize={2}
            gridGap={2}
            style={{
              maskImage: "linear-gradient(to bottom, black, transparent)",
              WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
            }}
          />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-6 text-center max-w-xl mx-auto">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
              Let&apos;s Connect
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed text-balance">
              {DATA.contact.cta}
            </p>
          </div>

          {/* Direct Contact Details Display */}
          <div className="flex flex-wrap items-center justify-center gap-3 w-full">
            <a
              href={`mailto:${DATA.contact.email}`}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-border/80 bg-background/80 hover:bg-muted/70 text-foreground transition-colors text-xs sm:text-sm font-medium shadow-2xs"
            >
              <Mail className="size-4 text-primary" />
              <span>{DATA.contact.email}</span>
            </a>

            <a
              href={DATA.contact.social.phone.url}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-border/80 bg-background/80 hover:bg-muted/70 text-foreground transition-colors text-xs sm:text-sm font-medium shadow-2xs"
            >
              <Phone className="size-4 text-primary" />
              <span>{DATA.contact.telDisplay}</span>
            </a>
          </div>

          {/* Action Buttons Row */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <Button asChild size="default" className="rounded-xl gap-2 font-medium shadow-xs">
              <a href={`mailto:${DATA.contact.email}`} aria-label="Send Email">
                <Mail className="size-4" />
                Email Me
              </a>
            </Button>

            <Button asChild variant="outline" size="default" className="rounded-xl gap-2 font-medium">
              <a
                href={DATA.contact.social.phone.url}
                aria-label={`Call ${DATA.contact.telDisplay}`}
              >
                <Phone className="size-4" />
                Call Me
              </a>
            </Button>

            <Button asChild variant="outline" size="default" className="rounded-xl gap-2 font-medium">
              <a
                href={DATA.contact.social.LinkedIn.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect on LinkedIn"
              >
                <Icons.linkedin className="size-4" />
                LinkedIn
              </a>
            </Button>

            <Button asChild variant="outline" size="default" className="rounded-xl gap-2 font-medium">
              <a
                href={DATA.contact.social.GitHub.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View GitHub Profile"
              >
                <Icons.github className="size-4" />
                GitHub
              </a>
            </Button>

            <Button asChild variant="outline" size="default" className="rounded-xl gap-2 font-medium">
              <a
                href={DATA.contact.social.LeetCode.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View LeetCode Profile"
              >
                <Icons.leetcode className="size-4" />
                LeetCode
              </a>
            </Button>

            <Button asChild variant="ghost" size="default" className="rounded-xl gap-2 font-medium">
              <a
                href={DATA.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Resume PDF"
              >
                <FileText className="size-4" />
                Resume
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
