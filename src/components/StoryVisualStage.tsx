import React, { useState, useEffect } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Award,
  BookOpen,
} from "lucide-react";
import {
  SCENERY_ART_MAP,
  resolveSafeSceneryArt,
  getCameraClass,
  getKidsNarratorBuddy,
  SceneAtmosphereOverlay,
  type SceneryArtKey,
  type SceneryFx,
  type CameraMotion,
} from "../utils/storyVisuals";

export interface VisualStageScene {
  art: SceneryArtKey | string;
  fx: SceneryFx;
  camera: CameraMotion;
  captionBn: string;
  captionEn: string;
  narrationBn: string;
  narrationEn: string;
}

interface StoryVisualStageProps {
  storyId: string;
  language: "bn" | "en";
  scenes: VisualStageScene[];
  sceneIdx: number;
  isPlaying: boolean;
  isLoadingAudio: boolean;
  isCompleted?: boolean;
  moralBn?: string;
  moralEn?: string;
  referenceBn?: string;
  referenceEn?: string;
  audioErrorMsg?: string;
  compact?: boolean;
  isBedtime?: boolean;
  onTogglePlay: () => void;
  onSelectScene: (index: number) => void;
}

export function StoryVisualStage({
  storyId,
  language,
  scenes,
  sceneIdx,
  isPlaying,
  isLoadingAudio,
  isCompleted = false,
  moralBn,
  moralEn,
  referenceBn,
  referenceEn,
  audioErrorMsg,
  compact = false,
  isBedtime = false,
  onTogglePlay,
  onSelectScene,
}: StoryVisualStageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const safeIndex = Math.min(Math.max(0, sceneIdx), Math.max(0, scenes.length - 1));
  const currentScene = scenes[safeIndex] || {
    art: "kidsQuranCircle",
    fx: "sparkles" as SceneryFx,
    camera: "zoom-in" as CameraMotion,
    captionBn: "দৃশ্য ১",
    captionEn: "Scene 1",
    narrationBn: "",
    narrationEn: "",
  };

  const safeArtKey = resolveSafeSceneryArt(currentScene.art);
  const imgSrc = SCENERY_ART_MAP[safeArtKey];
  const buddyAvatar = getKidsNarratorBuddy(safeIndex);
  const caption = language === "bn" ? currentScene.captionBn : currentScene.captionEn;
  const subtitle = language === "bn" ? currentScene.narrationBn : currentScene.narrationEn;

  useEffect(() => {
    setImgFailed(false);
  }, [storyId, safeIndex, safeArtKey]);

  return (
    <div
      className={`overflow-hidden ${
        compact
          ? "rounded-none"
          : isBedtime
            ? "bg-slate-900 text-slate-100"
            : "bg-white text-slate-800"
      }`}
    >
      {/* 16:9 Animated Kids Cartoon Stage (Zero Prophets / Zero Companions) */}
      <div className="relative aspect-video w-full bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-950 overflow-hidden">
        {!imgFailed && (
          <div
            key={`${storyId}-${safeIndex}-${safeArtKey}`}
            className="w-full h-full animate-cartoon-stage-pop"
          >
            <img
              src={imgSrc}
              alt={caption}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`w-full h-full object-cover object-center transition-transform duration-700 ${
                isPlaying ? getCameraClass(currentScene.camera) : "animate-banner-float"
              }`}
            />
          </div>
        )}

        <SceneAtmosphereOverlay fx={currentScene.fx} />

        {/* WCAG AA Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/20 pointer-events-none" />

        {/* Top Scene Counter Bar */}
        <div className="absolute top-2.5 right-3 flex items-center justify-end text-[11px] sm:text-xs font-bold text-white/95">
          <span className="bg-black/55 backdrop-blur-sm px-2.5 py-1 rounded-lg tabular-nums shrink-0">
            {safeIndex + 1} / {scenes.length}
          </span>
        </div>

        {/* Animated Mini Storyteller Buddy while audio plays */}
        {isPlaying && !isCompleted && (
          <div className="absolute top-11 left-3 flex items-center gap-1.5 pointer-events-none">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-amber-300 bg-white shadow-lg overflow-hidden animate-buddy-bob shrink-0">
              <img
                src={buddyAvatar}
                alt="Storyteller Kid"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-600/90 text-white text-[10px] font-black shadow-md">
              {language === "bn" ? "গল্প বলছে..." : "Telling story..."}
            </span>
          </div>
        )}

        {/* Center Play Overlay if not yet started */}
        {!isPlaying && !isLoadingAudio && !isCompleted && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePlay();
            }}
            aria-label={language === "bn" ? "গল্প চালু করুন" : "Play story visual"}
            className="absolute inset-0 flex items-center justify-center group/play cursor-pointer"
          >
            <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-emerald-600/95 group-hover/play:bg-emerald-500 text-white shadow-xl flex items-center justify-center transition-transform group-hover/play:scale-110">
              <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" />
            </span>
          </button>
        )}

        {/* Completed Story Moral Overlay */}
        {isCompleted && moralBn && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex flex-col items-center justify-center p-4 sm:p-6 text-center text-white space-y-2">
            <Award className="w-8 h-8 sm:w-10 sm:h-10 text-amber-400" />
            <p className="text-xs sm:text-sm font-black text-emerald-300">
              {language === "bn" ? "গল্পের শিক্ষা" : "Story Moral"}
            </p>
            <p className="max-w-xl text-xs sm:text-base font-bold leading-relaxed line-clamp-3">
              {language === "bn" ? moralBn : moralEn || moralBn}
            </p>
            {(referenceBn || referenceEn) && (
              <p className="text-[11px] text-slate-300 inline-flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{language === "bn" ? referenceBn : referenceEn || referenceBn}</span>
              </p>
            )}
          </div>
        )}
      </div>

      {/* Inline Controls & Scene Progress Bars */}
      <div
        className={`${compact ? "p-3 sm:p-3.5" : "p-3.5 sm:p-4"} space-y-2.5 border-b border-emerald-100 dark:border-slate-800`}
        onClick={(e) => e.stopPropagation()}
      >
        {scenes.length > 1 && (
          <div
            className="grid gap-1.5"
            style={{ gridTemplateColumns: `repeat(${Math.min(scenes.length, 24)}, minmax(0, 1fr))` }}
          >
            {scenes.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectScene(idx)}
                className={`h-2 rounded-full transition cursor-pointer ${
                  idx < safeIndex || isCompleted
                    ? "bg-emerald-500"
                    : idx === safeIndex
                      ? "bg-amber-400"
                      : "bg-slate-200 dark:bg-slate-700"
                }`}
                aria-label={language === "bn" ? `দৃশ্য ${idx + 1}` : `Scene ${idx + 1}`}
              />
            ))}
          </div>
        )}

        {audioErrorMsg && (
          <p className="text-xs font-bold text-rose-600 dark:text-rose-400 text-center">
            {audioErrorMsg}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safeIndex === 0}
              onClick={() => onSelectScene(Math.max(0, safeIndex - 1))}
              className="min-h-[44px] min-w-[44px] px-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 flex items-center justify-center transition cursor-pointer text-slate-700 dark:text-slate-200"
              aria-label={language === "bn" ? "আগের দৃশ্য" : "Previous scene"}
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm shadow-sm flex items-center gap-1.5 transition cursor-pointer"
            >
              {isLoadingAudio ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>{language === "bn" ? "লোড হচ্ছে..." : "Loading..."}</span>
                </>
              ) : isPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>{language === "bn" ? "থামান" : "Pause"}</span>
                </>
              ) : isCompleted ? (
                <>
                  <RotateCcw className="w-4 h-4" />
                  <span>{language === "bn" ? "আবার দেখুন" : "Replay"}</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>{language === "bn" ? "শুনুন ও দেখুন" : "Play"}</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={safeIndex >= scenes.length - 1}
              onClick={() => onSelectScene(Math.min(scenes.length - 1, safeIndex + 1))}
              className="min-h-[44px] min-w-[44px] px-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 flex items-center justify-center transition cursor-pointer text-slate-700 dark:text-slate-200"
              aria-label={language === "bn" ? "পরের দৃশ্য" : "Next scene"}
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          <span className="text-xs font-bold text-slate-600 dark:text-slate-300 tabular-nums">
            {language === "bn"
              ? `দৃশ্য ${safeIndex + 1} / ${scenes.length}`
              : `Scene ${safeIndex + 1} of ${scenes.length}`}
          </span>
        </div>
      </div>
    </div>
  );
}
