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
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={cn("relative", isInView && "step-timeline--active")}
    >
      <div
        className="step-timeline__line pointer-events-none absolute top-5 right-[12.5%] left-[12.5%] hidden h-0.5 lg:block"
        aria-hidden
      />

      <ol className="step-timeline grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {gettingStartedContent.steps.map((item, index) => {
          const Icon = stepIcons[index] ?? Download;
          return (
            <li
              key={item.step}
              className="step-timeline__item relative flex flex-col items-center text-center lg:items-start lg:text-left"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="relative z-10 mb-4 flex size-12 items-center justify-center rounded-full border-2 border-emerald-500/30 bg-background shadow-sm">
                <span
                  className={cn(
                    "step-timeline__ring absolute inset-0 rounded-full border-2 border-emerald-500",
                    `step-timeline__ring--${index + 1}`
                  )}
                  aria-hidden
                />
                <Icon className="size-5 text-emerald-600 dark:text-emerald-400" aria-hidden />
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
