"use client";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

export function CursorIdeMockup() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.25 });

  return (
    <div
      ref={ref}
      className={cn(
        "cursor-ide-mockup overflow-hidden rounded-xl border bg-card shadow-lg",
        isInView && "cursor-ide-mockup--active"
      )}
      role="img"
      aria-label="Animated preview of Cursor IDE showing file sidebar, code editor with Tab suggestions, and AI chat panel"
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b bg-muted/60 px-3 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-red-400/80" />
          <span className="size-2.5 rounded-full bg-amber-400/80" />
          <span className="size-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="ml-1 truncate text-xs text-muted-foreground">
          Cursor — my-project
        </span>
      </div>

      <div className="flex min-h-[220px] sm:min-h-[260px]">
        {/* File sidebar */}
        <div className="hidden w-28 shrink-0 border-r bg-muted/30 p-3 sm:block">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Explorer
          </p>
          <ul className="space-y-1.5 font-mono text-[10px] text-muted-foreground">
            <li className="cursor-ide-mockup__file rounded px-1 py-0.5 text-foreground">
              src/
            </li>
            <li className="cursor-ide-mockup__file cursor-ide-mockup__file--2 rounded px-1 py-0.5 pl-3">
              app.tsx
            </li>
            <li className="cursor-ide-mockup__file cursor-ide-mockup__file--3 rounded px-1 py-0.5 pl-3 text-emerald-600 dark:text-emerald-400">
              page.tsx
            </li>
            <li className="cursor-ide-mockup__file cursor-ide-mockup__file--4 rounded px-1 py-0.5">
              package.json
            </li>
          </ul>
        </div>

        {/* Editor */}
        <div className="relative flex-1 overflow-hidden p-3 sm:p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            <span className="cursor-ide-mockup__badge cursor-ide-mockup__badge--tab rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
              Tab — autocomplete
            </span>
            <span className="cursor-ide-mockup__badge cursor-ide-mockup__badge--inline rounded-md bg-blue-500/15 px-2 py-0.5 text-[10px] font-medium text-blue-700 dark:text-blue-300">
              Ctrl+K — inline edit
            </span>
            <span className="cursor-ide-mockup__badge cursor-ide-mockup__badge--agent rounded-md bg-violet-500/15 px-2 py-0.5 text-[10px] font-medium text-violet-700 dark:text-violet-300">
              Agent — full task
            </span>
          </div>

          <pre className="font-mono text-[11px] leading-relaxed sm:text-xs">
            <code>
              <span className="text-violet-600 dark:text-violet-400">function</span>{" "}
              <span className="text-amber-600 dark:text-amber-400">greet</span>
              <span className="text-muted-foreground">() {"{"}</span>
              {"\n"}
              <span className="text-muted-foreground">{"  "}</span>
              <span className="cursor-ide-mockup__typed text-foreground">
                return &quot;Hello!&quot;;
              </span>
              <span className="cursor-ide-mockup__ghost text-emerald-600/70 dark:text-emerald-400/70">
                {" // AI suggests next line"}
              </span>
              <span className="cursor-ide-mockup__cursor ml-0.5 inline-block h-3.5 w-0.5 bg-emerald-500 align-middle" />
              {"\n"}
              <span className="text-muted-foreground">{"}"}</span>
            </code>
          </pre>

          <div className="cursor-ide-mockup__selection absolute inset-x-3 bottom-14 rounded-md border border-blue-500/40 bg-blue-500/10 px-2 py-1 sm:inset-x-4">
            <p className="font-mono text-[10px] text-blue-700 dark:text-blue-300">
              Selected code → press Ctrl+K to edit
            </p>
          </div>
        </div>

        {/* Chat panel */}
        <div className="hidden w-36 shrink-0 border-l bg-muted/20 p-2.5 sm:block lg:w-44">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Agent
          </p>
          <div className="cursor-ide-mockup__chat-user mb-2 rounded-lg bg-muted px-2 py-1.5 text-[10px] leading-snug">
            Add a login form to this page
          </div>
          <div className="cursor-ide-mockup__chat-agent rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2 py-1.5 text-[10px] leading-snug text-emerald-800 dark:text-emerald-200">
            On it — creating form component & wiring auth...
          </div>
          <div className="cursor-ide-mockup__chat-typing mt-2 flex gap-1 px-1">
            <span className="size-1 rounded-full bg-muted-foreground/50" />
            <span className="size-1 rounded-full bg-muted-foreground/50" />
            <span className="size-1 rounded-full bg-muted-foreground/50" />
          </div>
        </div>
      </div>
    </div>
  );
}
