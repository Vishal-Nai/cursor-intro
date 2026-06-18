"use client";

import { Download, FolderOpen, Keyboard, User } from "lucide-react";
import type { ComponentType } from "react";
import { useInView } from "@/hooks/use-in-view";
import { gettingStartedContent } from "@/lib/content";
import { cn } from "@/lib/utils";

const stepIcons: ComponentType<{ className?: string }>[] = [
  Download,
  FolderOpen,
  User,
  Keyboard,
];

export function StepTimeline() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.15 });

  return (
    <div
      ref={ref}
      className={cn(
        "step-timeline-root relative",
        isInView && "step-timeline-root--active"
      )}
    >
      {/* Desktop horizontal connector */}
      <div
        className="step-timeline-root__line pointer-events-none absolute top-[4.5rem] right-[12.5%] left-[12.5%] hidden h-0.5 lg:block"
        aria-hidden
      />

      {/* Mobile vertical connector */}
      <div
        className="step-timeline-root__line-v pointer-events-none absolute top-8 bottom-8 left-6 w-0.5 lg:hidden"
        aria-hidden
      />

      <ol className="relative grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
        {gettingStartedContent.steps.map((item, index) => {
          const Icon = stepIcons[index] ?? Download;
          return (
            <li
              key={item.step}
              className={cn(
                "step-timeline-root__item relative flex flex-col rounded-xl border bg-card p-5 shadow-sm",
                "transition-shadow hover:shadow-md",
                index > 0 && "lg:pl-5"
              )}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative z-10 mb-4 flex size-12 items-center justify-center rounded-full border-2 border-emerald-500/30 bg-emerald-500/5 shadow-sm">
                <span
                  className={cn(
                    "step-timeline-root__ring absolute inset-0 rounded-full border-2 border-emerald-500",
                    `step-timeline-root__ring--${index + 1}`
                  )}
                  aria-hidden
                />
                <Icon
                  className="step-timeline-root__icon size-5 text-emerald-600 dark:text-emerald-400"
                  aria-hidden
                />
                <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {item.step}
                </span>
              </div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
