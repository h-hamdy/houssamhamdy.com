"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export function AmbientSoundToggle() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const player = audio.current;
    return () => player?.pause();
  }, []);

  function togglePlayback() {
    const player = audio.current;
    if (!player) return;

    if (!player.paused) {
      player.pause();
      return;
    }

    setError("");
    if (!player.getAttribute("src")) player.src = "/audio/rain-and-distant-thunder.mp3";
    void player.play().catch((reason: unknown) => {
      // A second click can intentionally cancel a pending play request.
      if (reason instanceof DOMException && reason.name === "AbortError") return;
      setError("Rain audio could not play. Please try again.");
    });
  }

  return (
    <>
    <audio ref={audio} loop preload="none" onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)}
      onError={() => { setIsPlaying(false); setError("Rain audio could not load. Please try again."); }} />
    <span role="status" className="sr-only">{error}</span>
    <Button
      type="button"
      variant="outline"
      className="size-11 rounded-full border-0 bg-transparent p-0 text-primary shadow-none hover:bg-accent"
      aria-label={isPlaying ? "Mute rain and thunder" : "Play rain and thunder"}
      aria-pressed={isPlaying}
      title={isPlaying ? "Mute rain and thunder" : "Play rain and thunder"}
      onClick={togglePlayback}
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 5 6 9H3v6h3l5 4V5Z" />
        {isPlaying ? (
          <>
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M19 5a10 10 0 0 1 0 14" />
          </>
        ) : (
          <path d="m16 9 6 6m0-6-6 6" />
        )}
      </svg>
    </Button>
    </>
  );
}
