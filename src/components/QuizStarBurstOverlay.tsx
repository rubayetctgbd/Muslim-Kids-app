import React, { useEffect, useState, useRef } from "react";
import { subscribeQuizStarBurst } from "../utils/quizSound";

interface StarParticle {
  id: number;
  leftPct: number;
  bottomPct: number;
  driftPx: number;
  sizePx: number;
  delayMs: number;
  durationSec: number;
  glyph: string;
}

const STAR_GLYPHS = ["⭐", "🌟", "✨", "⭐", "🌟"];

export function QuizStarBurstOverlay() {
  const [stars, setStars] = useState<StarParticle[]>([]);
  const nextIdRef = useRef<number>(1);

  useEffect(() => {
    const unsubscribe = subscribeQuizStarBurst(() => {
      const batch: StarParticle[] = Array.from({ length: 16 }, (_, idx) => {
        const id = nextIdRef.current++;
        const spread = (idx / 15) * 78 + 11; // 11%..89% viewport width
        return {
          id,
          leftPct: spread + (Math.random() * 6 - 3),
          bottomPct: 12 + Math.random() * 28,
          driftPx: Math.round(Math.random() * 110 - 55),
          sizePx: Math.round(24 + Math.random() * 20),
          delayMs: Math.round(idx * 42 + Math.random() * 80),
          durationSec: 1.85 + Math.random() * 0.75,
          glyph: STAR_GLYPHS[idx % STAR_GLYPHS.length],
        };
      });

      setStars((prev) => [...prev.slice(-32), ...batch]);

      const batchIds = new Set(batch.map((b) => b.id));
      window.setTimeout(() => {
        setStars((prev) => prev.filter((item) => !batchIds.has(item.id)));
      }, 2800);
    });

    return unsubscribe;
  }, []);

  if (stars.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-[70] pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {stars.map((s) => (
        <span
          key={s.id}
          style={
            {
              left: `${s.leftPct}%`,
              bottom: `${s.bottomPct}%`,
              fontSize: `${s.sizePx}px`,
              animationDelay: `${s.delayMs}ms`,
              "--star-drift": `${s.driftPx}px`,
              "--star-dur": `${s.durationSec}s`,
            } as React.CSSProperties
          }
          className="absolute drop-shadow-[0_4px_12px_rgba(251,191,36,0.75)] animate-quiz-star"
        >
          {s.glyph}
        </span>
      ))}
    </div>
  );
}
