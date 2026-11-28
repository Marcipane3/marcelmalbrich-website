"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ChatScene } from "@/content/citchen";

/**
 * BuildReplay — the "watch it build" re-enactment on the Citchen case study.
 *
 * A client component ("use client") because it reacts in the browser: it plays
 * the conversation line by line when it scrolls into view, and has tabs and a
 * replay button. All text comes from content/citchen.ts.
 *
 * Accessibility: every line is always in the page (hidden lines are only
 * faded out), so screen readers and search engines get the full conversation.
 * If the visitor has asked their system for reduced motion, nothing animates.
 */

const STEP_MS = 1100;

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function MicIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
  );
}

export function BuildReplay({ scenes, label }: { scenes: ChatScene[]; label: string }) {
  const [active, setActive] = useState(0);
  const scene = scenes[active];
  // How many lines are visible. Starts "all" so the server-rendered page is complete.
  const [shown, setShown] = useState(scene.lines.length);
  const [playing, setPlaying] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const playedOnce = useRef(false);

  const play = useCallback(() => {
    if (prefersReducedMotion()) {
      setShown(scenes[active].lines.length);
      return;
    }
    setShown(0);
    setPlaying(true);
  }, [active, scenes]);

  // Reveal one more line every STEP_MS while playing.
  useEffect(() => {
    if (!playing || shown >= scene.lines.length) return;
    const timer = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 400 : STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, shown, scene.lines.length]);

  // Play the first scene once, the first time it scrolls into view.
  useEffect(() => {
    const node = rootRef.current;
    if (!node || prefersReducedMotion()) return;
    // Hide the lines while the scene is still off-screen, so it can play in.
    setShown(0);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !playedOnce.current) {
          playedOnce.current = true;
          setShown(0);
          setPlaying(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function selectScene(index: number) {
    playedOnce.current = true;
    setActive(index);
    if (prefersReducedMotion()) {
      setShown(scenes[index].lines.length);
      setPlaying(false);
    } else {
      setShown(0);
      setPlaying(true);
    }
  }

  // True while lines are still being revealed.
  const animating = playing && shown < scene.lines.length;
  const isVoice = scene.mode === "voice";
  const nextIsMe = scene.lines[shown]?.from === "me";

  return (
    <div ref={rootRef} className="bg-surface border border-line rounded-[var(--radius-lg)] [box-shadow:var(--shadow-sm)] overflow-hidden">
      {/* Tabs + label */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 md:px-6 py-3">
        <div role="tablist" aria-label="Choose a scene" className="flex flex-wrap gap-2">
          {scenes.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`scene-${s.id}`}
              id={`tab-${s.id}`}
              onClick={() => selectScene(i)}
              className={[
                "rounded-[var(--radius-pill)] px-3 py-1 text-[length:var(--text-xs)] font-semibold border transition-colors duration-[180ms]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--teal)]",
                i === active
                  ? "bg-brand-tint border-transparent text-[var(--text-accent)]"
                  : "bg-surface border-line text-ink-soft hover:text-ink",
              ].join(" ")}
            >
              {s.label}
            </button>
          ))}
        </div>
        <span className="rounded-[var(--radius-pill)] bg-surface-sunk px-3 py-1 text-[length:var(--text-xs)] font-medium text-ink-soft">
          {label}
        </span>
      </div>

      <div id={`scene-${scene.id}`} role="tabpanel" aria-labelledby={`tab-${scene.id}`} className="px-4 md:px-6 py-5">
        <p className="text-[length:var(--text-sm)] text-ink-soft">{scene.context}</p>

        {/* Conversation */}
        <ol className="mt-5 flex flex-col gap-3">
          {scene.lines.map((line, i) => {
            const visible = i < shown;
            const mine = line.from === "me";
            return (
              <li
                key={`${scene.id}-${i}`}
                className={[
                  "flex flex-col transition-[opacity,transform] duration-[300ms] ease-[cubic-bezier(.16,1,.3,1)]",
                  mine ? "items-end" : "items-start",
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1",
                ].join(" ")}
              >
                <span className="sr-only">{mine ? "Me:" : "AI:"}</span>
                <span
                  className={[
                    "max-w-[85%] md:max-w-[70%] px-4 py-2.5 text-[length:var(--text-sm)]",
                    mine
                      ? "bg-[var(--teal-deep)] text-[var(--on-brand)] rounded-[var(--radius-md)] rounded-br-[4px]"
                      : "bg-surface-sunk text-ink rounded-[var(--radius-md)] rounded-bl-[4px]",
                  ].join(" ")}
                >
                  {mine && isVoice && (
                    <span className="mr-2 inline-flex items-center gap-1 align-middle text-[length:var(--text-xs)] font-semibold uppercase tracking-[var(--ls-eyebrow)] text-white/85">
                      <MicIcon className="size-3.5" />
                      <span className="sr-only">(spoken)</span>
                      <span aria-hidden="true">Voice</span>
                    </span>
                  )}
                  {line.text}
                </span>
                {line.shipped && (
                  <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-line bg-surface px-2.5 py-0.5 text-[length:var(--text-xs)] font-medium text-[var(--text-accent)]">
                    <span aria-hidden="true">✓</span>
                    <span className="sr-only">Changed in the app:</span>
                    {line.shipped}
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        {/* Input bar: record button for voice, a text field look for typed */}
        <div className="mt-6 flex items-center gap-3 border-t border-line pt-4">
          {isVoice ? (
            <span
              aria-hidden="true"
              className={[
                "grid size-10 shrink-0 place-items-center rounded-full text-[var(--on-brand)]",
                animating && nextIsMe ? "bg-[var(--danger)]" : "bg-brand",
              ].join(" ")}
            >
              <MicIcon className="size-5" />
            </span>
          ) : (
            <span
              aria-hidden="true"
              className="flex-1 rounded-[var(--radius-md)] border border-line bg-surface-sunk px-4 py-2 text-[length:var(--text-sm)] text-ink-mute"
            >
              {animating && nextIsMe ? "Typing…" : "Ask for a recipe…"}
            </span>
          )}
          {isVoice && (
            <span aria-hidden="true" className="flex-1 text-[length:var(--text-sm)] text-ink-mute">
              {animating && nextIsMe ? "Recording…" : "Tap to talk"}
            </span>
          )}
          <button
            type="button"
            onClick={play}
            disabled={animating}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--ink)] px-3 py-1.5 text-[length:var(--text-sm)] font-semibold text-ink hover:bg-[var(--ink)] hover:text-[var(--text-on-dark)] disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-ink transition-colors duration-[180ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--teal)]"
          >
            <span aria-hidden="true">↻</span> Replay
          </button>
        </div>
      </div>
    </div>
  );
}
