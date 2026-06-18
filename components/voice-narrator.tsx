"use client";

import { Square, Volume2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useClientMount } from "@/hooks/use-client-mount";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

type VoiceNarratorProps = {
  text: string;
  /** Used for screen readers only */
  label?: string;
  className?: string;
};

function isSpeechSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function VoiceNarrator({
  text,
  label = "section",
  className,
}: VoiceNarratorProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const mounted = useClientMount();
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isSupported = mounted && isSpeechSupported();

  const stop = useCallback(() => {
    if (isSpeechSupported()) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  useEffect(() => {
    return () => {
      if (isSpeechSupported()) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speak = useCallback(() => {
    if (!isSpeechSupported()) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = prefersReducedMotion ? 1 : 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }, [text, prefersReducedMotion]);

  if (mounted && !isSupported) {
    return null;
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      className={cn("text-muted-foreground hover:text-foreground", className)}
      onClick={isSpeaking ? stop : speak}
      aria-label={isSpeaking ? "Stop narration" : `Listen to ${label}`}
    >
      {isSpeaking ? (
        <Square className="size-4 fill-current" aria-hidden />
      ) : (
        <Volume2 className="size-4" aria-hidden />
      )}
    </Button>
  );
}
