import { AnimatedSection } from "@/components/animated-section";
import { VoiceNarrator } from "@/components/voice-narrator";
import { AiLayerDiagram } from "@/components/visuals/ai-layer-diagram";
import { CursorIdeMockup } from "@/components/visuals/cursor-ide-mockup";
import { whatIsContent } from "@/lib/content";

export function WhatIsSection() {
  return (
    <AnimatedSection
      id={whatIsContent.id}
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-12 flex items-center justify-center gap-2">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {whatIsContent.title}
        </h2>
        <VoiceNarrator text={whatIsContent.narration} label="what Cursor is" />
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6">
          <AiLayerDiagram />
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            {whatIsContent.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
          <blockquote className="rounded-xl border bg-muted/50 px-6 py-4 text-sm font-medium text-foreground italic">
            {whatIsContent.analogy}
          </blockquote>
        </div>

        <div className="space-y-3">
          <p className="text-center text-sm font-medium text-muted-foreground lg:text-left">
            See how Cursor looks — sidebar, editor & AI chat
          </p>
          <CursorIdeMockup />
        </div>
      </div>
    </AnimatedSection>
  );
}
