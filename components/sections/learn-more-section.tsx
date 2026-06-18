import { ExternalLink } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { VideoLink } from "@/components/video-embed";
import { VoiceNarrator } from "@/components/voice-narrator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { learnMoreContent, siteConfig } from "@/lib/content";
import { cn } from "@/lib/utils";

export function LearnMoreSection() {
  return (
    <AnimatedSection
      id={learnMoreContent.id}
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-12 space-y-4 text-center">
        <div className="flex items-center justify-center gap-2">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {learnMoreContent.title}
          </h2>
          <VoiceNarrator text={learnMoreContent.narration} label="learn more" />
        </div>
        <p className="text-muted-foreground">{learnMoreContent.subtitle}</p>
      </div>

      <div className="mx-auto max-w-2xl space-y-8">
        <Accordion className="w-full">
          {learnMoreContent.faq.map((item, index) => (
            <AccordionItem key={item.question} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-base">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={siteConfig.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "default" }), "w-full sm:w-auto gap-2")}
          >
            Read official docs
            <ExternalLink className="size-4" aria-hidden />
          </a>
          <VideoLink />
        </div>
      </div>
    </AnimatedSection>
  );
}
