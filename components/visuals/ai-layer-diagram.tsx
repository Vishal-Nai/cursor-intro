import { Bot, Layers, Sparkles } from "lucide-react";

export function AiLayerDiagram() {
  return (
    <div
      className="ai-layer-diagram flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6"
      aria-hidden
    >
      <div className="ai-layer-diagram__block flex w-full max-w-[200px] flex-col items-center gap-2 rounded-xl border bg-card px-5 py-4 shadow-sm sm:w-auto">
        <Layers className="size-8 text-muted-foreground" />
        <span className="text-sm font-semibold">VS Code base</span>
        <span className="text-center text-xs text-muted-foreground">
          Familiar editor & extensions
        </span>
      </div>

      <span className="ai-layer-diagram__plus text-2xl font-light text-muted-foreground">
        +
      </span>

      <div className="ai-layer-diagram__block flex w-full max-w-[200px] flex-col items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-5 py-4 shadow-sm sm:w-auto">
        <Sparkles className="size-8 text-emerald-600 dark:text-emerald-400" />
        <span className="text-sm font-semibold">AI built in</span>
        <span className="text-center text-xs text-muted-foreground">
          Tab, chat & agents
        </span>
      </div>

      <span className="ai-layer-diagram__arrow hidden text-2xl text-muted-foreground sm:inline">
        →
      </span>

      <div className="ai-layer-diagram__result flex w-full max-w-[200px] flex-col items-center gap-2 rounded-xl border-2 border-emerald-500/40 bg-card px-5 py-4 shadow-md sm:w-auto">
        <Bot className="size-8 text-emerald-600 dark:text-emerald-400" />
        <span className="text-sm font-bold">Cursor</span>
        <span className="text-center text-xs text-muted-foreground">
          AI-native coding
        </span>
      </div>
    </div>
  );
}
