"use client";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

const steps = [
  { label: "Tab", hint: "Autocomplete as you type" },
  { label: "Inline Edit", hint: "Change selected code" },
  { label: "Agent", hint: "Multi-file tasks" },
] as const;

export function AutonomySpectrum() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.35 });

  return (
    <div
      ref={ref}
      className={cn(
        "autonomy-spectrum mx-auto mb-12 max-w-3xl rounded-2xl border bg-card p-6 shadow-sm sm:p-8",
        isInView && "autonomy-spectrum--active"
      )}
      aria-hidden
    >
      <p className="mb-6 text-center text-sm font-medium text-muted-foreground">
        AI help increases as you move right — start light, go full when ready
      </p>

      <div className="relative mb-8">
        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div className="autonomy-spectrum__fill h-full rounded-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-600" />
        </div>
        <div className="autonomy-spectrum__knob absolute top-1/2 size-5 -translate-y-1/2 rounded-full border-2 border-background bg-emerald-500 shadow-md" />
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        {steps.map((step, i) => (
          <div
            key={step.label}
            className={cn(
              "autonomy-spectrum__step rounded-lg px-2 py-3 transition-colors",
              `autonomy-spectrum__step--${i + 1}`
            )}
          >
            <p className="text-sm font-semibold">{step.label}</p>
            <p className="mt-1 text-xs text-muted-foreground">{step.hint}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
