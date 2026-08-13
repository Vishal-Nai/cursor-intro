import { ArrowRight } from "lucide-react";
import { VideoEmbed } from "@/components/video-embed";
import { VoiceNarrator } from "@/components/voice-narrator";
import { WatchDemoButton } from "@/components/watch-demo-button";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { heroContent, siteConfig } from "@/lib/content";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6">
            <Badge variant="secondary" className="w-fit">
              {heroContent.badge}
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {heroContent.headline}
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground leading-relaxed">
              {heroContent.subheadline}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ size: "lg" }), "gap-2")}
              >
                {heroContent.ctaLabel}
                <ArrowRight className="size-4" aria-hidden />
              </a>
              <WatchDemoButton />
              <VoiceNarrator text={heroContent.narration} label="introduction" />
            </div>
          </div>
          <VideoEmbed />
        </div>
      </div>
    </section>
  );
}
