import type { ComponentType } from "react";
import {
  BookOpen,
  Bot,
  Keyboard,
  Pencil,
  Search,
  Terminal,
} from "lucide-react";
import { AnimatedItem, AnimatedSection } from "@/components/animated-section";
import { VoiceNarrator } from "@/components/voice-narrator";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { featuresContent, type FeatureIcon } from "@/lib/content";

const iconMap: Record<FeatureIcon, ComponentType<{ className?: string }>> = {
  keyboard: Keyboard,
  bot: Bot,
  pencil: Pencil,
  search: Search,
  "book-open": BookOpen,
  terminal: Terminal,
};

export function FeaturesSection() {
  return (
    <div id={featuresContent.id} className="border-y bg-muted/20">
    <AnimatedSection
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-12 space-y-4 text-center">
        <div className="flex items-center justify-center gap-2">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {featuresContent.title}
          </h2>
          <VoiceNarrator text={featuresContent.narration} label="features" />
        </div>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          {featuresContent.subtitle}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featuresContent.items.map((feature, index) => {
          const Icon = iconMap[feature.icon];
          return (
            <AnimatedItem key={feature.title} index={index}>
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="feature-icon-pulse mb-2 flex size-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Icon className="size-5" aria-hidden />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </AnimatedItem>
          );
        })}
      </div>
    </AnimatedSection>
    </div>
  );
}
