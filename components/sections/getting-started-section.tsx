import { AnimatedSection } from "@/components/animated-section";
import { VoiceNarrator } from "@/components/voice-narrator";
import { StepTimeline } from "@/components/visuals/step-timeline";
import { gettingStartedContent } from "@/lib/content";

export function GettingStartedSection() {
  return (
    <AnimatedSection
      id={gettingStartedContent.id}
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-12 space-y-4 text-center">
        <div className="flex items-center justify-center gap-2">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {gettingStartedContent.title}
          </h2>
          <VoiceNarrator
            text={gettingStartedContent.narration}
            label="getting started"
          />
        </div>
        <p className="text-muted-foreground">{gettingStartedContent.subtitle}</p>
      </div>

      <div className="rounded-2xl border bg-muted/20 p-4 sm:p-8">
        <StepTimeline />
      </div>
    </AnimatedSection>
  );
}
