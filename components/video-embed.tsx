"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import { videoContent } from "@/lib/content";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function VideoEmbed() {
  const [isLoaded, setIsLoaded] = useState(false);
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoContent.youtubeId}?autoplay=1&rel=0`;

  if (isLoaded) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-xl border bg-muted shadow-sm">
        <iframe
          src={embedUrl}
          title={videoContent.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsLoaded(true)}
      className="group relative aspect-video w-full overflow-hidden rounded-xl border bg-muted shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      aria-label={`Play video: ${videoContent.title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={videoContent.thumbnailUrl}
        alt=""
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/50" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <span className="flex size-16 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition-transform group-hover:scale-110">
          <Play className="ml-1 size-7 fill-current" aria-hidden />
        </span>
        <span className="rounded-full bg-black/60 px-4 py-1.5 text-sm font-medium text-white">
          Watch official Cursor video
        </span>
      </div>
    </button>
  );
}

export function VideoLink() {
  return (
    <a
      href={videoContent.longFormUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonVariants({ variant: "outline" }), "w-full sm:w-auto")}
    >
      {videoContent.longFormLabel}
    </a>
  );
}
