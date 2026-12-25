import React, { useState, useRef, useEffect } from "react";
import {
  CheckCircle2,
  Circle,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  Pencil,
  Trash2,
  Plus,
  RotateCcw,
  X,
  Film,
} from "lucide-react";
import {
  WUDU_STEPS_SALAFI,
  SALAH_STEPS_SALAFI,
  POST_SALAH_ADHKAR_SALAFI,
  type GuideStep,
} from "../data/wuduSalahSalafiData";
import { registerAudioOwner, claimAudioOwner } from "../utils/audioCoordinator";
import { StoryVisualStage, type VisualStageScene } from "./StoryVisualStage";
import type { SceneryArtKey, SceneryFx, CameraMotion } from "../utils/storyVisuals";

interface WuduSalahGuideProps {
  language: "bn" | "en";
  isBedtime: boolean;
  isAdminMode: boolean;
  completedStepIds: string[];
  onToggleStepCompleted: (stepId: string) => void;
  fetchAudioUrl: (
    text: string,
    lang: "bn" | "en" | "ar",
    gender: "female" | "male",
    signal?: AbortSignal,
    style?: "adult" | "child"
  ) => Promise<string | null>;
}

type GuideTab = "wudu" | "salah" | "adhkar";

const STORAGE_KEYS: Record<GuideTab, string> = {
  wudu: "noorani_custom_wudu_steps",
  salah: "noorani_custom_salah_steps",
  adhkar: "noorani_custom_adhkar_steps",
};

const DEFAULT_BY_TAB: Record<GuideTab, GuideStep[]> = {
  wudu: WUDU_STEPS_SALAFI,
  salah: SALAH_STEPS_SALAFI,
  adhkar: POST_SALAH_ADHKAR_SALAFI,
};

const loadTabSteps = (tab: GuideTab): GuideStep[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS[tab]);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}
  return DEFAULT_BY_TAB[tab];
};

const EMPTY_STEP: GuideStep = {
  id: "",
  stepNo: 1,
  icon: "✨",
  titleBn: "",
  titleEn: "",
  descriptionBn: "",
  descriptionEn: "",
  arabic: "",
  pronunciationBn: "",
  meaningBn: "",
  referenceBn: "",
  referenceEn: "",
  noteBn: "",
};

export const WuduSalahGuide: React.FC<WuduSalahGuideProps> = ({
  language,
  isBedtime,
  isAdminMode,
  completedStepIds,
  onToggleStepCompleted,
  fetchAudioUrl,
}) => {
  const [activeTab, setActiveTab] = useState<GuideTab>("wudu");
  const [stepsByTab, setStepsByTab] = useState<Record<GuideTab, GuideStep[]>>(() => ({
    wudu: loadTabSteps("wudu"),
    salah: loadTabSteps("salah"),
    adhkar: loadTabSteps("adhkar"),
  }));
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [editingStep, setEditingStep] = useState<GuideStep | null>(null);
  const [isNewStep, setIsNewStep] = useState<boolean>(false);
  const [showVideoStage, setShowVideoStage] = useState<boolean>(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sessionRef = useRef<number>(0);

  const steps: GuideStep[] = stepsByTab[activeTab];

  const persistTabSteps = (tab: GuideTab, nextSteps: GuideStep[]) => {
    const renumbered = nextSteps.map((s, i) => ({ ...s, stepNo: i + 1 }));
    setStepsByTab((prev) => ({ ...prev, [tab]: renumbered }));
    try {
      localStorage.setItem(STORAGE_KEYS[tab], JSON.stringify(renumbered));
    } catch {}
  };

  const stopGuideAudio = () => {
    sessionRef.current += 1;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setPlayingId(null);
    setIsLoading(false);
  };

  useEffect(() => {
    return registerAudioOwner("wuduSalah", stopGuideAudio);
  }, []);

  useEffect(() => {
    setActiveStepIdx(0);
    stopGuideAudio();
  }, [activeTab]);

  const handlePlayStep = async (step: GuideStep) => {
    if (playingId === step.id) {
      stopGuideAudio();
      return;
    }
    claimAudioOwner("wuduSalah");
    stopGuideAudio();
    const sid = sessionRef.current + 1;
    sessionRef.current = sid;
    setPlayingId(step.id);
    setIsLoading(true);

    const textToSpeak = step.arabic
      ? step.arabic
      : language === "bn"
        ? `${step.titleBn}. ${step.descriptionBn}`
        : `${step.titleEn}. ${step.descriptionEn}`;
    const langCode: "bn" | "en" | "ar" = step.arabic ? "ar" : language;

    try {
      const url = await fetchAudioUrl(textToSpeak, langCode, "female", undefined, "child");
      if (sessionRef.current !== sid) return;
      if (url) {
        const audio = new Audio(url);
        audioRef.current = audio;
        audio.oncanplay = () => {
          if (sessionRef.current === sid) setIsLoading(false);
        };
        audio.onended = () => {
          if (sessionRef.current === sid) {
            setPlayingId(null);
            setIsLoading(false);
          }
        };
        audio.onerror = () => {
          if (sessionRef.current === sid) {
            setPlayingId(null);
            setIsLoading(false);
          }
        };
        await audio.play();
        setIsLoading(false);
        return;
      }
    } catch {}

    setIsLoading(false);
    setPlayingId(null);
  };

  const handleSaveStep = () => {
    if (!editingStep || !editingStep.titleBn.trim()) return;
    if (isNewStep) {
      const created: GuideStep = {
        ...editingStep,
        id: `${activeTab}-${Date.now()}`,
        titleEn: editingStep.titleEn || editingStep.titleBn,
        descriptionEn: editingStep.descriptionEn || editingStep.descriptionBn,
        referenceEn: editingStep.referenceEn || editingStep.referenceBn,
      };
      const next = [...steps, created];
      persistTabSteps(activeTab, next);
      setActiveStepIdx(next.length - 1);
    } else {
      const next = steps.map((s) => (s.id === editingStep.id ? editingStep : s));
      persistTabSteps(activeTab, next);
    }
    setEditingStep(null);
  };

  const handleDeleteStep = (stepId: string) => {
    const next = steps.filter((s) => s.id !== stepId);
    persistTabSteps(activeTab, next);
    setActiveStepIdx((idx) => Math.max(0, Math.min(idx, next.length - 1)));
  };

  const handleResetTab = () => {
    try {
      localStorage.removeItem(STORAGE_KEYS[activeTab]);
    } catch {}
    setStepsByTab((prev) => ({ ...prev, [activeTab]: DEFAULT_BY_TAB[activeTab] }));
    setActiveStepIdx(0);
  };

  const completedInTab = steps.filter((s) => completedStepIds.includes(s.id)).length;
  const pct = steps.length > 0 ? Math.round((completedInTab / steps.length) * 100) : 0;
  const currentStep = steps[activeStepIdx] || steps[0];
  const isCurrentDone = currentStep ? completedStepIds.includes(currentStep.id) : false;

  const TAB_SCENES: VisualStageScene[] = steps.map((s, idx) => {
    const wuduArts: SceneryArtKey[] = ["kidsWudu", "kidsHelpingNature", "kidsMasjidLantern", "kidsStarryDua"];
    const salahArts: SceneryArtKey[] = ["kidsSalah", "kidsQuranCircle", "kidsMasjidLantern", "kidsStarryDua"];
    const adhkarArts: SceneryArtKey[] = ["kidsMasjidLantern", "kidsStarryDua", "kidsSalah", "kidsWisdomGarden"];
    const pool = activeTab === "wudu" ? wuduArts : activeTab === "salah" ? salahArts : adhkarArts;
    const fxPool: SceneryFx[] = activeTab === "wudu" ? ["waves", "sparkles", "sunbeams", "lanterns"] : ["sunbeams", "sparkles", "lanterns", "stars"];
    const cams: CameraMotion[] = ["zoom-in", "pan-right", "pan-left", "float"];
    return {
      art: pool[idx % pool.length],
      fx: fxPool[idx % fxPool.length],
      camera: cams[idx % cams.length],
      captionBn: `ধাপ ${s.stepNo}: ${s.titleBn}`,
      captionEn: `Step ${s.stepNo}: ${s.titleEn}`,
      narrationBn: s.descriptionBn,
      narrationEn: s.descriptionEn,
    };
  });

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div
        className={`rounded-3xl p-4 sm:p-6 border shadow-md ${
          isBedtime
            ? "bg-gradient-to-br from-emerald-950/80 via-slate-900 to-teal-950/80 border-emerald-800/60"
            : "bg-gradient-to-br from-emerald-50 via-teal-50/70 to-amber-50/50 border-emerald-200"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-600 text-white mb-1.5">
              <Sparkles className="w-3 h-3" />
              {language === "bn" ? "কুরআন ও সহিহ সুন্নাহ ভিত্তিক" : "Based on Quran & Sahih Sunnah"}
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              {language === "bn" ? "ওজু ও নামাজ শেখার সহজ গাইড" : "Easy Wudu & Salah Guide"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              {language === "bn"
                ? "সহিহ বুখারি ও সহিহ মুসলিমের বিশুদ্ধ দলিলসহ ধাপে ধাপে সহজ শিক্ষা।"
                : "Step-by-step authentic guide based on Sahih Bukhari and Sahih Muslim."}
            </p>
          </div>

          <div className="bg-white/90 dark:bg-slate-800/90 px-4 py-2 rounded-2xl border border-emerald-200 dark:border-slate-700 text-center min-w-[100px]">
            <div className="text-lg font-black text-emerald-700 dark:text-emerald-400 tabular-nums">
              {completedInTab}/{steps.length}
            </div>
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
              {language === "bn" ? "সম্পন্ন ধাপ" : "Learned"}
            </div>
          </div>
        </div>

        <div className="w-full h-2 rounded-full bg-emerald-200/70 dark:bg-slate-700 overflow-hidden mb-3.5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("wudu")}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer ${
                activeTab === "wudu"
                  ? "bg-emerald-600 text-white shadow-md"
                  : "bg-white/80 dark:bg-slate-800 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-slate-700 hover:bg-emerald-100 dark:hover:bg-slate-700"
              }`}
            >
              💧 {language === "bn" ? `ওজুর নিয়ম (${stepsByTab.wudu.length})` : `Wudu (${stepsByTab.wudu.length})`}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("salah")}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer ${
                activeTab === "salah"
                  ? "bg-emerald-600 text-white shadow-md"
                  : "bg-white/80 dark:bg-slate-800 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-slate-700 hover:bg-emerald-100 dark:hover:bg-slate-700"
              }`}
            >
              🕌 {language === "bn" ? `নামাজের নিয়ম (${stepsByTab.salah.length})` : `Salah (${stepsByTab.salah.length})`}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("adhkar")}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer ${
                activeTab === "adhkar"
                  ? "bg-emerald-600 text-white shadow-md"
                  : "bg-white/80 dark:bg-slate-800 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-slate-700 hover:bg-emerald-100 dark:hover:bg-slate-700"
              }`}
            >
              📿 {language === "bn" ? `সালাতের পরের জিকির (${stepsByTab.adhkar.length})` : `Post-Salah (${stepsByTab.adhkar.length})`}
            </button>
          </div>

          {isAdminMode && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setIsNewStep(true);
                  setEditingStep({ ...EMPTY_STEP, stepNo: steps.length + 1 });
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-black cursor-pointer hover:bg-emerald-700"
              >
                <Plus className="w-3.5 h-3.5" />
                {language === "bn" ? "নতুন ধাপ" : "Add Step"}
              </button>
              <button
                type="button"
                onClick={handleResetTab}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-900/50 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 text-xs font-black cursor-pointer"
                title={language === "bn" ? "ডিফল্ট ফিরিয়ে আনুন" : "Reset defaults"}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Animated Video Guide Toggle + Stage */}
      {steps.length > 0 && (
        <div
          className={`rounded-3xl border shadow-md overflow-hidden ${
            isBedtime ? "bg-slate-900 border-slate-800" : "bg-white border-emerald-100"
          }`}
        >
          <div className="px-4 py-2.5 flex items-center justify-between gap-2 bg-gradient-to-r from-emerald-600/10 to-teal-600/10 border-b border-emerald-100 dark:border-slate-800">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-black text-emerald-800 dark:text-emerald-300">
              <Film className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>
                {activeTab === "wudu"
                  ? language === "bn" ? "অজুর অ্যানিমেটেড ভিডিও" : "Wudu Animated Video"
                  : activeTab === "salah"
                    ? language === "bn" ? "সালাতের অ্যানিমেটেড ভিডিও" : "Salah Animated Video"
                    : language === "bn" ? "জিকিরের অ্যানিমেটেড ভিডিও" : "Adhkar Animated Video"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowVideoStage((v) => !v)}
              className="px-3 py-1 rounded-xl text-[11px] font-black bg-emerald-600 text-white hover:bg-emerald-700 transition cursor-pointer"
            >
              {showVideoStage
                ? language === "bn" ? "লুকান" : "Hide"
                : language === "bn" ? "ভিডিও দেখুন" : "Show Video"}
            </button>
          </div>

          {showVideoStage && (
            <StoryVisualStage
              storyId={`guide-${activeTab}`}
              language={language}
              scenes={TAB_SCENES}
              sceneIdx={activeStepIdx}
              isPlaying={playingId === currentStep?.id}
              isLoadingAudio={isLoading && playingId === currentStep?.id}
              referenceBn={currentStep?.referenceBn}
              referenceEn={currentStep?.referenceEn}
              compact
              isBedtime={isBedtime}
              onTogglePlay={() => {
                if (currentStep) void handlePlayStep(currentStep);
              }}
              onSelectScene={(idx) => {
                stopGuideAudio();
                setActiveStepIdx(idx);
              }}
            />
          )}
        </div>
      )}

      {/* Step Number Selector Pills */}
      {steps.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {steps.map((s, idx) => {
            const done = completedStepIds.includes(s.id);
            const selected = idx === activeStepIdx;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  stopGuideAudio();
                  setActiveStepIdx(idx);
                }}
                className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black border transition cursor-pointer ${
                  selected
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                    : done
                      ? "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700"
                      : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400"
                }`}
              >
                <span>{done ? "✓" : s.stepNo}</span>
                <span className="hidden sm:inline">{language === "bn" ? `ধাপ ${s.stepNo}` : `Step ${s.stepNo}`}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Active Step Card */}
      {currentStep ? (
        <div
          className={`rounded-3xl border shadow-lg p-5 sm:p-6 space-y-4 ${
            isBedtime
              ? "bg-slate-900 border-slate-800 text-slate-100"
              : "bg-white border-emerald-100 text-slate-900"
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white text-xl flex items-center justify-center shadow-md shrink-0">
                {currentStep.icon}
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  {language === "bn"
                    ? `ধাপ ${currentStep.stepNo} / ${steps.length}`
                    : `Step ${currentStep.stepNo} of ${steps.length}`}
                </span>
                <h4 className="text-lg sm:text-xl font-black leading-snug">
                  {language === "bn" ? currentStep.titleBn : currentStep.titleEn}
                </h4>
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {isAdminMode && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setIsNewStep(false);
                      setEditingStep({ ...currentStep });
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 border border-amber-300 dark:border-amber-700 text-xs font-black cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>{language === "bn" ? "এডিট" : "Edit"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteStep(currentStep.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-200 border border-rose-300 dark:border-rose-700 text-xs font-black cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{language === "bn" ? "ডিলিট" : "Delete"}</span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => onToggleStepCompleted(currentStep.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black border transition cursor-pointer ${
                  isCurrentDone
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                    : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-500"
                }`}
              >
                {isCurrentDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                <span>
                  {isCurrentDone
                    ? language === "bn" ? "শেখা হয়েছে ✓" : "Learned ✓"
                    : language === "bn" ? "শেখা সম্পন্ন" : "Mark Learned"}
                </span>
              </button>
            </div>
          </div>

          <p className="text-sm sm:text-base leading-relaxed font-medium opacity-90">
            {language === "bn" ? currentStep.descriptionBn : currentStep.descriptionEn}
          </p>

          {currentStep.arabic && (
            <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-emerald-50 to-amber-50/60 dark:from-emerald-950/50 dark:to-slate-800 border border-emerald-200 dark:border-emerald-800 space-y-2">
              <p
                dir="rtl"
                className="text-2xl sm:text-3xl font-serif leading-loose text-right text-emerald-950 dark:text-emerald-100"
              >
                {currentStep.arabic}
              </p>
              {(currentStep.pronunciationBn || currentStep.pronunciationEn) && (
                <p className="text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-300">
                  {language === "bn" ? `উচ্চারণ: ${currentStep.pronunciationBn}` : `Pronunciation: ${currentStep.pronunciationEn}`}
                </p>
              )}
              {(currentStep.meaningBn || currentStep.meaningEn) && (
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {language === "bn" ? `অর্থ: ${currentStep.meaningBn}` : `Meaning: ${currentStep.meaningEn}`}
                </p>
              )}
            </div>
          )}

          {currentStep.noteBn && (
            <div className="rounded-xl px-3.5 py-2.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs font-bold text-amber-900 dark:text-amber-200">
              💡 {language === "bn" ? currentStep.noteBn : currentStep.noteEn}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-emerald-700 dark:text-emerald-400">
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>{language === "bn" ? currentStep.referenceBn : currentStep.referenceEn}</span>
            </div>

            <button
              type="button"
              onClick={() => void handlePlayStep(currentStep)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black transition cursor-pointer ${
                playingId === currentStep.id
                  ? "bg-rose-600 text-white"
                  : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
              }`}
            >
              {playingId === currentStep.id ? (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span>{isLoading ? (language === "bn" ? "লোড হচ্ছে..." : "Loading...") : language === "bn" ? "থামান" : "Stop"}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" />
                  <span>{currentStep.arabic ? (language === "bn" ? "আরবি শুনুন" : "Listen Arabic") : (language === "bn" ? "শুনুন" : "Listen")}</span>
                </>
              )}
            </button>
          </div>

          {/* Prev / Next Step */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={activeStepIdx === 0}
              onClick={() => {
                stopGuideAudio();
                setActiveStepIdx((i) => Math.max(0, i - 1));
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{language === "bn" ? "আগের ধাপ" : "Previous"}</span>
            </button>

            <button
              type="button"
              disabled={activeStepIdx >= steps.length - 1}
              onClick={() => {
                stopGuideAudio();
                setActiveStepIdx((i) => Math.min(steps.length - 1, i + 1));
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-40 shadow-sm cursor-pointer"
            >
              <span>{language === "bn" ? "পরের ধাপ" : "Next Step"}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-500 space-y-2">
          <p>{language === "bn" ? "এই অংশে কোনো ধাপ নেই।" : "No steps found."}</p>
          {isAdminMode && (
            <button
              type="button"
              onClick={handleResetTab}
              className="px-4 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
            >
              {language === "bn" ? "ডিফল্ট ধাপগুলো ফিরিয়ে আনুন" : "Restore Default Steps"}
            </button>
          )}
        </div>
      )}

      {/* Key Sahih Sunnah Reminders (No sectarian labels) */}
      <div
        className={`rounded-2xl p-4 border text-xs sm:text-sm space-y-2 ${
          isBedtime
            ? "bg-slate-900/80 border-emerald-900 text-slate-200"
            : "bg-emerald-50/70 border-emerald-200 text-emerald-950"
        }`}
      >
        <p className="font-black text-emerald-700 dark:text-emerald-400">
          ✅ {language === "bn" ? "সহিহ সুন্নাহ অনুযায়ী গুরুত্বপূর্ণ বিষয়সমূহ:" : "Key Sahih Sunnah Reminders:"}
        </p>
        <ul className="list-disc pl-5 space-y-1 text-xs font-medium opacity-90">
          <li>{language === "bn" ? "নিয়ত সবসময় অন্তরে করতে হবে—মুখে কোনো আরবি নিয়ত পড়া সুন্নাহ নয়।" : "Intention is strictly in the heart, not spoken aloud."}</li>
          <li>{language === "bn" ? "নামাজে বুকের ওপর ডান হাত বাম হাতের ওপর রাখা (ছেলে ও মেয়ে সবার জন্য একই নিয়ম)।" : "Place the right hand over the left on the chest (same for boys & girls)."}</li>
          <li>{language === "bn" ? "৪টি স্থানে রফউল ইয়াদাইন (হাত ওঠানো): তাকবিরে তাহরিমা, রুকুতে যাওয়ার আগে, রুকু থেকে উঠে এবং ৩য় রাকাতে ওঠার সময়।" : "Raise hands (Raf'ul Yadayn) at Takbir, before Ruku, rising from Ruku, and rising for the 3rd rak'ah."}</li>
          <li>{language === "bn" ? "ইমামের পেছনে থাকলেও প্রতিটি রাকাতে সূরা আল-ফাতিহা পড়া ও সশব্দ নামাজে জোরে ‘আমীন’ বলা।" : "Recite Surah Al-Fatiha in every rak'ah (even behind the Imam) and say Ameen aloud in loud prayers."}</li>
          <li>{language === "bn" ? "সালাম ফিরিয়ে সম্মিলিত মোনাজাত নয়; বরং প্রত্যেকে সহিহ জিকির ও আয়াতুল কুরসি পড়বে।" : "After Salam, recite the authentic individual adhkar and Ayat al-Kursi."}</li>
        </ul>
      </div>

      {/* Admin Step Edit Modal */}
      {editingStep && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-200 dark:border-slate-700 max-w-lg w-full max-h-[85vh] overflow-y-auto p-5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-black text-slate-900 dark:text-white">
                {isNewStep
                  ? language === "bn" ? "নতুন ধাপ যোগ করুন" : "Add New Step"
                  : language === "bn" ? "ধাপ এডিট করুন" : "Edit Step"}
              </h4>
              <button
                type="button"
                onClick={() => setEditingStep(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2 text-xs">
              <input
                type="text"
                value={editingStep.icon}
                onChange={(e) => setEditingStep({ ...editingStep, icon: e.target.value })}
                placeholder="Emoji"
                className="col-span-1 px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-center"
              />
              <input
                type="text"
                value={editingStep.titleBn}
                onChange={(e) => setEditingStep({ ...editingStep, titleBn: e.target.value })}
                placeholder={language === "bn" ? "শিরোনাম (বাংলা)" : "Title (BN)"}
                className="col-span-3 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold"
              />
            </div>

            <textarea
              rows={3}
              value={editingStep.descriptionBn}
              onChange={(e) => setEditingStep({ ...editingStep, descriptionBn: e.target.value })}
              placeholder={language === "bn" ? "বিবরণ (বাংলা)" : "Description (BN)"}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium"
            />
            <textarea
              rows={2}
              dir="rtl"
              value={editingStep.arabic || ""}
              onChange={(e) => setEditingStep({ ...editingStep, arabic: e.target.value })}
              placeholder="আরবি টেক্সট (ঐচ্ছিক)"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-serif"
            />
            <input
              type="text"
              value={editingStep.pronunciationBn || ""}
              onChange={(e) => setEditingStep({ ...editingStep, pronunciationBn: e.target.value })}
              placeholder={language === "bn" ? "উচ্চারণ (ঐচ্ছিক)" : "Pronunciation"}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium"
            />
            <input
              type="text"
              value={editingStep.meaningBn || ""}
              onChange={(e) => setEditingStep({ ...editingStep, meaningBn: e.target.value })}
              placeholder={language === "bn" ? "অর্থ (ঐচ্ছিক)" : "Meaning"}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium"
            />
            <input
              type="text"
              value={editingStep.referenceBn}
              onChange={(e) => setEditingStep({ ...editingStep, referenceBn: e.target.value })}
              placeholder={language === "bn" ? "হাদিস / কুরআন রেফারেন্স" : "Reference"}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium"
            />
            <input
              type="text"
              value={editingStep.noteBn || ""}
              onChange={(e) => setEditingStep({ ...editingStep, noteBn: e.target.value })}
              placeholder={language === "bn" ? "নোট (ঐচ্ছিক)" : "Note (optional)"}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium"
            />

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingStep(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 cursor-pointer"
              >
                {language === "bn" ? "বাতিল" : "Cancel"}
              </button>
              <button
                type="button"
                onClick={handleSaveStep}
                className="px-4 py-2 rounded-xl text-xs font-black bg-emerald-600 text-white cursor-pointer hover:bg-emerald-700"
              >
                {language === "bn" ? "সংরক্ষণ করুন" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
