import React, { useEffect, useRef, useState } from "react";
import boyTupiPunjabi from "../assets/images/boy_tupi_punjabi_1797509510882.jpg";
import girlCuteHijab from "../assets/images/girl_cute_hijab_1797509509993.jpg";
import boyWithLantern from "../assets/images/boy_with_lantern_1797509511273.jpg";
import girlReadingStory from "../assets/images/girl_reading_story_1797509510712.jpg";
import hijabGirlsGardenBooks from "../assets/images/hijab_girls_garden_books_1797922369535.jpg";
import hijabGirlLanternLibrary from "../assets/images/hijab_girl_lantern_library_1797922369180.jpg";
import hijabGirlsCourtyardPlay from "../assets/images/hijab_girls_courtyard_play_1797922367988.jpg";
import hijabGirlPicnicMeadow from "../assets/images/hijab_girl_picnic_meadow_1797922370309.jpg";
import hijabGirlsStarryBalcony from "../assets/images/hijab_girls_starry_balcony_1797922369296.jpg";
import hijabGirlRainbowButterflies from "../assets/images/hijab_girl_rainbow_butterflies_1797922368362.jpg";
import cuteCartoonBird from "../assets/images/cute_cartoon_bird_1797942681759.jpg";
import cuteCartoonButterfly from "../assets/images/cute_cartoon_butterfly_1797942695412.jpg";
import cuteCartoonDove from "../assets/images/cute_cartoon_dove_1797942714092.jpg";
import { preloadCartoonSounds, playCartoonInteractionSound } from "../utils/cartoonSound";

interface CartoonCharacter {
  img: string;
  alt: string;
  accent: string;
  tapReaction?: string;
}

const MUSLIM_CARTOONS: CartoonCharacter[] = [
  { img: boyTupiPunjabi, alt: "Muslim boy with cap", accent: "🌙" },
  { img: cuteCartoonBird, alt: "Cute cartoon singing bird", accent: "🐦", tapReaction: "চিঁ চিঁ! মিষ্টি গান 🎶" },
  { img: girlCuteHijab, alt: "Muslim girl in hijab", accent: "✨" },
  { img: cuteCartoonButterfly, alt: "Cute fluttering butterfly", accent: "🦋", tapReaction: "উড়ে বেড়াই রঙিন ডানায়! 🦋✨" },
  { img: boyWithLantern, alt: "Muslim boy with lantern", accent: "⭐" },
  { img: cuteCartoonDove, alt: "Cute white peace dove", accent: "🕊️", tapReaction: "সুবহানাল্লাহ! শান্তির পাখি 🕊️" },
  { img: girlReadingStory, alt: "Muslim girl reading", accent: "📖" },
  { img: cuteCartoonButterfly, alt: "Rainbow magical butterfly", accent: "🌸", tapReaction: "ফুলের বনে উড়ে বেড়াই! 🌸🦋" },
  { img: hijabGirlsGardenBooks, alt: "Hijab girls with books", accent: "🌸" },
  { img: cuteCartoonBird, alt: "Cheerful green songbird", accent: "🎵", tapReaction: "কিচিরমিচির আনন্দ! 🐦🌈" },
  { img: hijabGirlLanternLibrary, alt: "Hijab girl in library", accent: "🏮" },
  { img: hijabGirlsCourtyardPlay, alt: "Hijab girls playing", accent: "🌼" },
  { img: hijabGirlPicnicMeadow, alt: "Hijab girl in meadow", accent: "🌻" },
  { img: hijabGirlsStarryBalcony, alt: "Hijab girls under stars", accent: "🌟" },
  { img: hijabGirlRainbowButterflies, alt: "Hijab girl with butterflies", accent: "🌈" },
];

interface SpriteState {
  id: number;
  charIndex: number;
  direction: 1 | -1; // 1 = left -> right, -1 = right -> left
  x: number;
  baseY: number;
  y: number;
  speedPxPerSec: number;
  phase: number;
  opacity: number;
  scale: number;
  rotation: number;
  isDragging: boolean;
  isDismissing: boolean;
  dismissVx: number;
  dismissVy: number;
  dismissElapsedMs: number;
  reactionText?: string;
  isReacting?: boolean;
}

interface FloatingMuslimCartoonsProps {
  enabled?: boolean;
}

const SPRITE_SIZE = 74;
const SPAWN_INTERVAL_MS = 3000;
const MAX_ACTIVE_SPRITES = 2;
const HOLD_DURATION_MS = 380;

export function FloatingMuslimCartoons({ enabled = true }: FloatingMuslimCartoonsProps) {
  const [sprites, setSprites] = useState<SpriteState[]>([]);
  const spritesRef = useRef<SpriteState[]>([]);
  const nextIdRef = useRef<number>(1);
  const charCursorRef = useRef<number>(0);
  const dirCursorRef = useRef<1 | -1>(1);
  const holdTimerRef = useRef<number | null>(null);

  const dragMetaRef = useRef<{
    spriteId: number;
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startSpriteX: number;
    startSpriteY: number;
    lastClientX: number;
    lastClientY: number;
    vx: number;
    vy: number;
    lastMoveTime: number;
    hasTriggeredHold: boolean;
  } | null>(null);

  const clearHoldTimer = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (!enabled) {
      clearHoldTimer();
      spritesRef.current = [];
      setSprites([]);
      return;
    }

    preloadCartoonSounds();

    const spawnCartoon = () => {
      if (typeof window === "undefined") return;
      const activeNonDismissing = spritesRef.current.filter((s) => !s.isDismissing);
      if (activeNonDismissing.length >= MAX_ACTIVE_SPRITES) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const direction = dirCursorRef.current;
      dirCursorRef.current = direction === 1 ? -1 : 1;

      const charIndex = charCursorRef.current % MUSLIM_CARTOONS.length;
      charCursorRef.current += 1;

      const minY = 84;
      const maxY = Math.max(minY + 40, vh - 135);
      const baseY = minY + Math.random() * (maxY - minY);
      const startX = direction === 1 ? -SPRITE_SIZE - 16 : vw + 16;

      // Cross screen in ~6.2 - 7.8 seconds depending on viewport width
      const travelDist = vw + SPRITE_SIZE * 2 + 32;
      const durationSec = 6.2 + Math.random() * 1.4;

      const sprite: SpriteState = {
        id: nextIdRef.current++,
        charIndex,
        direction,
        x: startX,
        baseY,
        y: baseY,
        speedPxPerSec: travelDist / durationSec,
        phase: Math.random() * Math.PI * 2,
        opacity: 0,
        scale: 0.92,
        rotation: 0,
        isDragging: false,
        isDismissing: false,
        dismissVx: 0,
        dismissVy: 0,
        dismissElapsedMs: 0,
      };

      spritesRef.current = [...spritesRef.current, sprite];
      setSprites(spritesRef.current);
    };

    // Spawn first cartoon quickly, then every 3 seconds
    const initialTimer = window.setTimeout(spawnCartoon, 700);
    const intervalId = window.setInterval(spawnCartoon, SPAWN_INTERVAL_MS);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dtMs = Math.min(50, now - lastTime);
      const dtSec = dtMs / 1000;
      lastTime = now;

      if (spritesRef.current.length > 0 && typeof window !== "undefined") {
        const vw = window.innerWidth;
        const nextList: SpriteState[] = [];

        for (const s of spritesRef.current) {
          if (s.isDragging) {
            nextList.push(s);
            continue;
          }

          if (s.isDismissing) {
            const elapsed = s.dismissElapsedMs + dtMs;
            if (elapsed >= 340) {
              continue; // Removed after vanish animation
            }
            const progress = elapsed / 340;
            nextList.push({
              ...s,
              x: s.x + s.dismissVx * dtSec,
              y: s.y + s.dismissVy * dtSec,
              opacity: Math.max(0, 1 - progress),
              scale: 1.08 - progress * 0.78,
              rotation: s.rotation + (s.dismissVx >= 0 ? 180 : -180) * dtSec,
              dismissElapsedMs: elapsed,
            });
            continue;
          }

          const nextX = s.x + s.direction * s.speedPxPerSec * dtSec;
          const nextPhase = s.phase + dtSec * 3.1;
          const nextY = s.baseY + Math.sin(nextPhase) * 14;

          // Disappear cleanly as it exits the opposite edge
          if (s.direction === 1 && nextX > vw + 24) continue;
          if (s.direction === -1 && nextX < -SPRITE_SIZE - 24) continue;

          // Smooth fade-in from entering edge and fade-out at exiting edge
          const enterDist = s.direction === 1 ? nextX + SPRITE_SIZE : vw - nextX;
          const exitDist = s.direction === 1 ? vw + 24 - nextX : nextX + SPRITE_SIZE + 24;
          const fadeIn = Math.min(1, Math.max(0, enterDist / 110));
          const fadeOut = Math.min(1, Math.max(0, exitDist / 120));
          const opacity = Math.min(fadeIn, fadeOut);

          nextList.push({
            ...s,
            x: nextX,
            y: nextY,
            phase: nextPhase,
            opacity,
            scale: 0.94 + Math.sin(nextPhase * 0.7) * 0.05,
            rotation: Math.sin(nextPhase * 0.8) * 5,
          });
        }

        spritesRef.current = nextList;
        setSprites(nextList);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      clearHoldTimer();
      window.clearTimeout(initialTimer);
      window.clearInterval(intervalId);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  const scheduleClearReaction = (spriteId: number, delayMs: number = 1400) => {
    window.setTimeout(() => {
      spritesRef.current = spritesRef.current.map((s) =>
        s.id === spriteId ? { ...s, reactionText: undefined, isReacting: false } : s
      );
      setSprites(spritesRef.current);
    }, delayMs);
  };

  const handlePointerDown = (spriteId: number, e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.preventDefault();
    const target = spritesRef.current.find((s) => s.id === spriteId);
    if (!target || target.isDismissing) return;

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}

    clearHoldTimer();
    const now = performance.now();
    dragMetaRef.current = {
      spriteId,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startSpriteX: target.x,
      startSpriteY: target.y,
      lastClientX: e.clientX,
      lastClientY: e.clientY,
      vx: 0,
      vy: 0,
      lastMoveTime: now,
      hasTriggeredHold: false,
    };

    // Holding without dragging plays: "আহ! ছেড়ে দাও, আমরা খেলছি!"
    holdTimerRef.current = window.setTimeout(() => {
      const activeDrag = dragMetaRef.current;
      if (!activeDrag || activeDrag.spriteId !== spriteId) return;
      activeDrag.hasTriggeredHold = true;
      void playCartoonInteractionSound("hold");
      spritesRef.current = spritesRef.current.map((s) =>
        s.id === spriteId
          ? {
              ...s,
              isReacting: true,
              reactionText: "আহ! ছেড়ে দাও, আমরা খেলছি!",
            }
          : s
      );
      setSprites(spritesRef.current);
    }, HOLD_DURATION_MS);

    spritesRef.current = spritesRef.current.map((s) =>
      s.id === spriteId ? { ...s, isDragging: true, opacity: 1, scale: 1.12, rotation: 0 } : s
    );
    setSprites(spritesRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    const drag = dragMetaRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const totalMove = Math.hypot(e.clientX - drag.startClientX, e.clientY - drag.startClientY);
    if (totalMove >= 14) {
      clearHoldTimer();
    }

    const now = performance.now();
    const dtSec = Math.max(0.008, (now - drag.lastMoveTime) / 1000);
    const stepDx = e.clientX - drag.lastClientX;
    const stepDy = e.clientY - drag.lastClientY;

    drag.vx = stepDx / dtSec;
    drag.vy = stepDy / dtSec;
    drag.lastClientX = e.clientX;
    drag.lastClientY = e.clientY;
    drag.lastMoveTime = now;

    const nextX = drag.startSpriteX + (e.clientX - drag.startClientX);
    const nextY = drag.startSpriteY + (e.clientY - drag.startClientY);

    spritesRef.current = spritesRef.current.map((s) =>
      s.id === drag.spriteId
        ? {
            ...s,
            x: nextX,
            y: nextY,
            baseY: nextY,
            opacity: Math.max(0.35, 1 - totalMove / 260),
            scale: 1.12,
            rotation: Math.max(-18, Math.min(18, stepDx * 0.6)),
          }
        : s
    );
    setSprites(spritesRef.current);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragMetaRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    clearHoldTimer();

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {}

    const dx = e.clientX - drag.startClientX;
    const dy = e.clientY - drag.startClientY;
    const dragDistance = Math.hypot(dx, dy);
    const speed = Math.hypot(drag.vx, drag.vy);

    // If dragged with finger (>= 18px or quick swipe), fling and vanish cleanly
    if (dragDistance >= 18 || speed >= 220) {
      const flingVx = Math.abs(drag.vx) > 80 ? drag.vx * 0.75 : dx * 4.5;
      const flingVy = Math.abs(drag.vy) > 80 ? drag.vy * 0.75 : dy * 4.5;
      spritesRef.current = spritesRef.current.map((s) =>
        s.id === drag.spriteId
          ? {
              ...s,
              isDragging: false,
              isDismissing: true,
              isReacting: false,
              reactionText: undefined,
              dismissVx: flingVx,
              dismissVy: flingVy,
              dismissElapsedMs: 0,
            }
          : s
      );
    } else if (drag.hasTriggeredHold) {
      // Released after hold: stay floating playfully and fade speech bubble after a moment
      const sid = drag.spriteId;
      spritesRef.current = spritesRef.current.map((s) =>
        s.id === sid ? { ...s, isDragging: false } : s
      );
      scheduleClearReaction(sid, 1500);
    } else {
      // Short tap: loud cheerful belly laugh ("অট্টহাসি") + giggling animation!
      const sid = drag.spriteId;
      void playCartoonInteractionSound("tap");
      const targetSprite = spritesRef.current.find((s) => s.id === sid);
      const char = targetSprite ? MUSLIM_CARTOONS[targetSprite.charIndex] : undefined;
      const reactionText = char?.tapReaction || "হা হা হা! 😂";
      spritesRef.current = spritesRef.current.map((s) =>
        s.id === sid
          ? {
              ...s,
              isDragging: false,
              isReacting: true,
              reactionText,
            }
          : s
      );
      scheduleClearReaction(sid, 1300);
    }

    dragMetaRef.current = null;
    setSprites(spritesRef.current);
  };

  if (!enabled || sprites.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-40 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {sprites.map((s) => {
        const char = MUSLIM_CARTOONS[s.charIndex];
        return (
          <div
            key={s.id}
            onPointerDown={(e) => handlePointerDown(s.id, e)}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            style={{
              width: `${SPRITE_SIZE}px`,
              height: `${SPRITE_SIZE}px`,
              transform: `translate3d(${s.x}px, ${s.y}px, 0) scale(${s.scale}) rotate(${s.rotation}deg)`,
              opacity: s.opacity,
              willChange: "transform, opacity",
            }}
            className={`absolute top-0 left-0 pointer-events-auto touch-none select-none cursor-grab active:cursor-grabbing ${
              s.isDragging ? "drop-shadow-[0_12px_20px_rgba(16,185,129,0.45)]" : "drop-shadow-[0_8px_14px_rgba(15,23,42,0.22)]"
            }`}
          >
            {/* Playful Reaction Speech Bubble on Tap or Hold */}
            {s.reactionText && (
              <div className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full bg-amber-400 text-slate-900 font-black text-[11px] shadow-lg border border-white pointer-events-none animate-bounce">
                {s.reactionText}
              </div>
            )}

            <div
              className={`relative w-full h-full rounded-full p-1 bg-gradient-to-tr from-emerald-400 via-amber-300 to-teal-400 shadow-lg ${
                s.isReacting ? "animate-cartoon-wiggle" : ""
              }`}
            >
              <div className="w-full h-full rounded-full overflow-hidden bg-white border-2 border-white">
                <img
                  src={char.img}
                  alt={char.alt}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top pointer-events-none select-none"
                />
              </div>
              <span
                className={`absolute -top-1.5 -right-1 text-base leading-none drop-shadow-sm pointer-events-none ${
                  s.isDismissing ? "scale-150 opacity-0 transition-all duration-300" : "animate-pulse"
                }`}
              >
                {s.isDismissing ? "✨" : char.accent}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
