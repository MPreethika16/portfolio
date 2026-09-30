/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Icons } from "@/components/icons";
import { ArrowUpRight, Code, ExternalLink, Info } from "lucide-react";
import Markdown from "react-markdown";

interface ProjectCardProps {
  title: string;
  fullTitle: string;
  dates: string;
  shortDescription: string;
  fullDescription: string;
  technologies: readonly string[];
  codeUrl: string;
  demoUrl?: string;
  image?: string;
  className?: string;
}

export function ProjectCard({
  title,
  fullTitle,
  dates,
  shortDescription,
  fullDescription,
  technologies,
  codeUrl,
  demoUrl,
  image,
  className,
}: ProjectCardProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setDialogOpen(true)}
        className={cn(
          "group flex flex-col h-full rounded-xl border border-border/80 bg-card hover:border-border hover:shadow-md transition-all duration-200 overflow-hidden cursor-pointer",
          className
        )}
      >
        {/* Screenshot / Preview Area (180–200px) */}
        <div className="relative h-44 sm:h-48 w-full bg-muted/30 overflow-hidden border-b border-border/60 shrink-0">
          {image ? (
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 p-4 text-center bg-muted/20">
              <Code className="size-5 text-primary/70" />
              <span className="text-xs font-semibold text-foreground/90">
                {title}
              </span>
              <span className="text-[11px] text-muted-foreground max-w-[200px]">
                Application preview
              </span>
            </div>
          )}

          {/* Quick info icon */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setDialogOpen(true);
            }}
            aria-label={`View details for ${title}`}
            className="absolute top-2.5 right-2.5 size-7 rounded-lg bg-background/80 hover:bg-background backdrop-blur-xs border border-border/70 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors shadow-2xs cursor-pointer"
          >
            <Info className="size-3.5" />
          </button>
        </div>

        {/* Card Body */}
        <div className="p-4 sm:p-5 flex flex-col gap-3 flex-1">
          {/* Header: Title & Date */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-base sm:text-lg tracking-tight group-hover:text-primary transition-colors leading-snug">
              {title}
            </h3>
            <span className="text-[11px] font-medium text-muted-foreground shrink-0 bg-muted/60 px-2 py-0.5 rounded-md tabular-nums">
              {dates}
            </span>
          </div>

          {/* Short 2-3 line concise description */}
          <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3 leading-relaxed">
            {shortDescription}
          </p>

          {/* Small Tech Stack Chips */}
          <div className="flex flex-wrap gap-1 mt-auto pt-1">
            {technologies.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="text-[10px] font-normal border-border/70 bg-muted/40 text-foreground/80 h-5 px-1.5 rounded-sm"
              >
                {tech}
              </Badge>
            ))}
          </div>

          {/* Action Buttons Row */}
          <div
            className="flex items-center gap-2 pt-2 border-t border-border/50"
            onClick={(e) => e.stopPropagation()}
          >
            {codeUrl && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="h-7 text-xs rounded-lg gap-1.5 px-2.5 font-medium hover:bg-muted"
              >
                <a
                  href={codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} Source Code on GitHub`}
                >
                  <Icons.github className="size-3.5" />
                  Code
                </a>
              </Button>
            )}

            {demoUrl && (
              <Button
                asChild
                size="sm"
                className="h-7 text-xs rounded-lg gap-1.5 px-2.5 font-medium shadow-2xs"
              >
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} Live Demo on Vercel`}
                >
                  <ExternalLink className="size-3.5" />
                  Live Demo
                </a>
              </Button>
            )}

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setDialogOpen(true)}
              className="h-7 text-xs text-muted-foreground hover:text-foreground ml-auto px-2 rounded-lg gap-1"
            >
              <span>Details</span>
              <ArrowUpRight className="size-3" />
            </Button>
          </div>
        </div>
      </div>

      {/* Deeper Details Modal */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader className="gap-1">
            <div className="flex items-center justify-between gap-2 pr-6">
              <DialogTitle className="text-xl font-bold leading-tight">
                {fullTitle}
              </DialogTitle>
            </div>
            <DialogDescription className="text-xs text-muted-foreground">
              {dates}
            </DialogDescription>
          </DialogHeader>

          {image && (
            <div className="w-full h-44 rounded-xl overflow-hidden border border-border/60 bg-muted/30">
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover object-top"
              />
            </div>
          )}

          <div className="prose prose-sm dark:prose-invert max-w-none text-xs sm:text-sm text-muted-foreground leading-relaxed">
            <Markdown>{fullDescription}</Markdown>
          </div>

          <div className="flex flex-col gap-2 pt-2 border-t border-border/50">
            <span className="text-xs font-semibold text-foreground/90 uppercase tracking-wider">
              Technologies Used
            </span>
            <div className="flex flex-wrap gap-1.5">
              {technologies.map((tech) => (
                <Badge
                  key={tech}
                  variant="outline"
                  className="text-xs border-border bg-muted/30"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-border/50">
            {codeUrl && (
              <Button asChild variant="outline" size="sm" className="gap-1.5">
                <a
                  href={codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} Source Code`}
                >
                  <Icons.github className="size-3.5" />
                  View Code
                </a>
              </Button>
            )}
            {demoUrl && (
              <Button asChild size="sm" className="gap-1.5">
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} Live Demo`}
                >
                  <ExternalLink className="size-3.5" />
                  Open Live Demo
                </a>
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
