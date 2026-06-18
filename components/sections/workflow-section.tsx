import { AnimatedItem, AnimatedSection } from "@/components/animated-section";
import { VoiceNarrator } from "@/components/voice-narrator";
import { AutonomySpectrum } from "@/components/visuals/autonomy-spectrum";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { workflowContent } from "@/lib/content";

export function WorkflowSection() {
  return (
    <div id={workflowContent.id} className="border-y bg-muted/20">
    <AnimatedSection
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-12 space-y-4 text-center">
        <div className="flex items-center justify-center gap-2">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {workflowContent.title}
          </h2>
          <VoiceNarrator text={workflowContent.narration} label="how to use Cursor" />
        </div>
        <p className="text-muted-foreground">{workflowContent.subtitle}</p>
      </div>

      <AutonomySpectrum />

      <div className="mb-12 grid gap-6 md:grid-cols-3">
        {workflowContent.levels.map((level, index) => (
          <AnimatedItem key={level.tool} index={index}>
            <Card className="h-full border-emerald-500/20">
              <CardHeader>
                <Badge variant="outline" className="w-fit">
                  {level.level} autonomy
                </Badge>
                <CardTitle>{level.tool}</CardTitle>
                <CardDescription className="font-mono text-xs">
                  {level.shortcut}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {level.description}
                </p>
                <p className="rounded-md bg-muted px-3 py-2 text-xs text-foreground">
                  Tip: {level.tip}
                </p>
              </CardContent>
            </Card>
          </AnimatedItem>
        ))}
      </div>

      <AnimatedItem index={3}>
        <div className="rounded-xl border bg-card p-6 sm:p-8">
          <h3 className="mb-4 text-lg font-semibold">Beginner tips</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {workflowContent.tips.map((tip) => (
              <li
                key={tip.slice(0, 30)}
                className="flex gap-2 text-sm text-muted-foreground leading-relaxed"
              >
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </AnimatedItem>
    </AnimatedSection>
    </div>
  );
}
