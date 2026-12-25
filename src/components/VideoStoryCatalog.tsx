import React, { useState, useEffect, useRef, useMemo } from "react";
import { Play, Film, Volume2, ChevronLeft, ChevronRight, Pencil, Trash2, Plus, X, Check } from "lucide-react";
import { VIDEO_STORIES, type VideoStory } from "../data/videoStoriesData";
import {
  SCENERY_ART_MAP,
  resolveSafeSceneryArt,
  SceneAtmosphereOverlay,
} from "../utils/storyVisuals";
import { registerAudioOwner, claimAudioOwner } from "../utils/audioCoordinator";
import { StoryVisualStage } from "./StoryVisualStage";

interface VideoStoryCatalogProps {
  language: "bn" | "en";
  searchQuery: string;
  isBedtime: boolean;
  voiceGender: "female" | "male";
  speechRate: number;
  extraVideos?: VideoStory[];
  initialActiveVideoId?: string | null;
  isAdminMode?: boolean;
  fetchAudioUrl: (
    text: string,
    lang: "bn" | "en" | "ar",
    gender: "female" | "male",
    signal?: AbortSignal,
    voiceStyle?: "adult" | "child"
  ) => Promise<string | null>;
  onStartPlayback?: () => void;
}

const VIDEOS_PER_PAGE = 15;

export function VideoStoryCatalog({
  language,
  searchQuery,
  isBedtime,
  speechRate,
  extraVideos = [],
  initialActiveVideoId = null,
  isAdminMode = false,
  fetchAudioUrl,
  onStartPlayback,
}: VideoStoryCatalogProps) {
  const [sourceFilter, setSourceFilter] = useState<"all" | "quran" | "hadith">("all");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [deletedVideoIds, setDeletedVideoIds] = useState<string[]>(() => {
    try {
      const p = JSON.parse(localStorage.getItem("noorani_deleted_video_ids") || "[]");
      return Array.isArray(p) ? p : [];
    } catch { return []; }
  });
  const [editedVideosMap, setEditedVideosMap] = useState<Record<string, Partial<VideoStory>>>(() => {
    try {
      const p = JSON.parse(localStorage.getItem("noorani_edited_videos_map") || "{}");
      return p && typeof p === "object" ? p : {};
    } catch { return {}; }
  });
  const [customVideos, setCustomVideos] = useState<VideoStory[]>(() => {
    try {
      const p = JSON.parse(localStorage.getItem("noorani_custom_admin_videos") || "[]");
      return Array.isArray(p) ? p : [];
    } catch { return []; }
  });
  const [editingVideo, setEditingVideo] = useState<VideoStory | null>(null);
  const [isNewVideo, setIsNewVideo] = useState(false);

  const [activeVideoId, setActiveVideoId] = useState<string | null>(initialActiveVideoId);
  const [sceneIdx, setSceneIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [audioErrorMsg, setAudioErrorMsg] = useState<string>("");

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const sessionRef = useRef<number>(0);
  const languageRef = useRef(language);
  const speechRateRef = useRef(speechRate);

  useEffect(() => {
    languageRef.current = language;
  }, [language]);

  useEffect(() => {
    speechRateRef.current = speechRate;
    if (audioElRef.current) {
      audioElRef.current.playbackRate = speechRate;
    }
  }, [speechRate]);

  const stopVideoAudio = () => {
    sessionRef.current += 1;
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (audioElRef.current) {
      audioElRef.current.onended = null;
      audioElRef.current.onerror = null;
      audioElRef.current.onplaying = null;
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setIsLoadingAudio(false);
  };

  // Register global mutual exclusion owner for video playback
  useEffect(() => {
    const unregister = registerAudioOwner("video", () => {
      stopVideoAudio();
    });
    return () => {
      unregister();
      stopVideoAudio();
    };
  }, []);

  const allVideoStories = useMemo(() => {
    const deletedSet = new Set(deletedVideoIds);
    return [...customVideos, ...extraVideos, ...VIDEO_STORIES]
      .filter((v) => !deletedSet.has(v.id))
      .map((v) => (editedVideosMap[v.id] ? { ...v, ...editedVideosMap[v.id] } : v));
  }, [customVideos, extraVideos, deletedVideoIds, editedVideosMap]);

  const handleSaveVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVideo || !editingVideo.titleBn.trim()) return;
    if (isNewVideo) {
      const created: VideoStory = {
        ...editingVideo,
        id: `admin-vid-${Date.now()}`,
        titleEn: editingVideo.titleEn.trim() || editingVideo.titleBn.trim(),
        referenceEn: editingVideo.referenceEn.trim() || editingVideo.referenceBn.trim(),
      };
      const next = [created, ...customVideos];
      setCustomVideos(next);
      try { localStorage.setItem("noorani_custom_admin_videos", JSON.stringify(next)); } catch {}
    } else {
      const isCustom = customVideos.some((v) => v.id === editingVideo.id);
      if (isCustom) {
        const next = customVideos.map((v) => (v.id === editingVideo.id ? editingVideo : v));
        setCustomVideos(next);
        try { localStorage.setItem("noorani_custom_admin_videos", JSON.stringify(next)); } catch {}
      } else {
        const next = { ...editedVideosMap, [editingVideo.id]: { titleBn: editingVideo.titleBn, titleEn: editingVideo.titleEn, referenceBn: editingVideo.referenceBn, referenceEn: editingVideo.referenceEn, moralBn: editingVideo.moralBn, moralEn: editingVideo.moralEn } };
        setEditedVideosMap(next);
        try { localStorage.setItem("noorani_edited_videos_map", JSON.stringify(next)); } catch {}
      }
    }
    setEditingVideo(null);
  };

  const handleDeleteVideo = (id: string) => {
    if (customVideos.some((v) => v.id === id)) {
      const next = customVideos.filter((v) => v.id !== id);
      setCustomVideos(next);
      try { localStorage.setItem("noorani_custom_admin_videos", JSON.stringify(next)); } catch {}
    } else {
      const next = Array.from(new Set([...deletedVideoIds, id]));
      setDeletedVideoIds(next);
      try { localStorage.setItem("noorani_deleted_video_ids", JSON.stringify(next)); } catch {}
    }
    if (activeVideoId === id) {
      stopVideoAudio();
      setActiveVideoId(null);
    }
  };

  useEffect(() => {
    if (initialActiveVideoId) {
      setSourceFilter("all");
      setCurrentPage(1);
      setActiveVideoId(initialActiveVideoId);
      setSceneIdx(0);
      setIsCompleted(false);
    }
  }, [initialActiveVideoId]);

  const videoNumberMap = useMemo(() => {
    const map = new Map<string, number>();
    allVideoStories.forEach((v, idx) => map.set(v.id, idx + 1));
    return map;
  }, [allVideoStories]);

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allVideoStories.filter((v) => {
      if (sourceFilter !== "all" && v.source !== sourceFilter) return false;
      if (!q) return true;
      return (
        v.titleBn.toLowerCase().includes(q) ||
        v.titleEn.toLowerCase().includes(q) ||
        v.referenceBn.toLowerCase().includes(q) ||
        v.referenceEn.toLowerCase().includes(q) ||
        v.moralBn.toLowerCase().includes(q)
      );
    });
  }, [allVideoStories, searchQuery, sourceFilter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, sourceFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredVideos.length / VIDEOS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedVideos = useMemo(() => {
    const start = (safePage - 1) * VIDEOS_PER_PAGE;
    return filteredVideos.slice(start, start + VIDEOS_PER_PAGE);
  }, [filteredVideos, safePage]);

  const playScene = async (story: VideoStory, index: number) => {
    // Claim global audio playback so any other story or welcome audio stops immediately
    claimAudioOwner("video");
    onStartPlayback?.();
    stopVideoAudio();

    const mySession = sessionRef.current;
    const activeLang = languageRef.current;

    if (index >= story.scenes.length) {
      setIsCompleted(true);
      setIsPlaying(false);
      return;
    }

    setActiveVideoId(story.id);
    setSceneIdx(index);
    setIsCompleted(false);
    setAudioErrorMsg("");
    setIsLoadingAudio(true);
    setIsPlaying(true);

    const scene = story.scenes[index];
    const narration = activeLang === "bn" ? scene.narrationBn : scene.narrationEn;

    const controller = new AbortController();
    abortRef.current = controller;

    // Preload next scene audio silently
    if (index + 1 < story.scenes.length) {
      const nextScene = story.scenes[index + 1];
      const nextText = activeLang === "bn" ? nextScene.narrationBn : nextScene.narrationEn;
      void fetchAudioUrl(nextText, activeLang, "female", undefined, "child");
    }

    const url = await fetchAudioUrl(narration, activeLang, "female", controller.signal, "child");
    if (sessionRef.current !== mySession) return;

    if (!url) {
      setIsLoadingAudio(false);
      setIsPlaying(false);
      setAudioErrorMsg(
        activeLang === "bn"
          ? "অডিও লোড করা যায়নি, অনুগ্রহ করে আবার চেষ্টা করুন।"
          : "Could not load narration audio. Please try again."
      );
      return;
    }

    try {
      if (!audioElRef.current) {
        const el = new Audio();
        el.preload = "auto";
        (el as any).playsInline = true;
        audioElRef.current = el;
      }
      const el = audioElRef.current;
      el.muted = false;
      el.src = url;
      el.playbackRate = speechRateRef.current;

      el.onplaying = () => {
        if (sessionRef.current !== mySession) return;
        setIsLoadingAudio(false);
        setIsPlaying(true);
      };

      el.onended = () => {
        if (sessionRef.current !== mySession) return;
        if (index + 1 < story.scenes.length) {
          void playScene(story, index + 1);
        } else {
          setIsPlaying(false);
          setIsLoadingAudio(false);
          setIsCompleted(true);
        }
      };

      el.onerror = () => {
        if (sessionRef.current !== mySession) return;
        setIsLoadingAudio(false);
        setIsPlaying(false);
      };

      await el.play();
    } catch {
      if (sessionRef.current === mySession) {
        setIsLoadingAudio(false);
        setIsPlaying(false);
      }
    }
  };

  const handleCardTap = (story: VideoStory) => {
    // Tapping a card plays it directly inline on the page (NO popup modal)
    if (activeVideoId === story.id) {
      if (isPlaying && audioElRef.current && !audioElRef.current.paused) {
        audioElRef.current.pause();
        setIsPlaying(false);
        return;
      }
      if (!isPlaying && audioElRef.current && audioElRef.current.src && !isCompleted && !isLoadingAudio) {
        claimAudioOwner("video");
        onStartPlayback?.();
        void audioElRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => void playScene(story, sceneIdx));
        return;
      }
      void playScene(story, isCompleted ? 0 : sceneIdx);
      return;
    }

    // Switched to another card: stop previous audio immediately and play this card inline
    void playScene(story, 0);
  };

  const quranCount = useMemo(
    () => allVideoStories.filter((v) => v.source === "quran").length,
    [allVideoStories]
  );
  const hadithCount = useMemo(
    () => allVideoStories.filter((v) => v.source === "hadith").length,
    [allVideoStories]
  );

  const visiblePages = useMemo(() => {
    const pages: number[] = [];
    const start = Math.max(1, safePage - 2);
    const end = Math.min(totalPages, safePage + 2);
    for (let p = start; p <= end; p++) pages.push(p);
    return pages;
  }, [safePage, totalPages]);

  return (
    <div className="space-y-5">
      {/* Category Count + Source Filter */}
      <div className="rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-emerald-200/80 dark:border-slate-800 shadow-xs px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm font-extrabold text-emerald-800 dark:text-emerald-300 tabular-nums">
          <Film className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>
            {language === "bn"
              ? `এই ক্যাটাগরিতে মোট গল্পের সংখ্যা ${filteredVideos.length} টি`
              : `Total stories in this category: ${filteredVideos.length}`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
          {isAdminMode && (
            <button
              type="button"
              onClick={() => {
                setIsNewVideo(true);
                setEditingVideo({
                  id: "",
                  source: "quran",
                  titleBn: "",
                  titleEn: "",
                  referenceBn: "",
                  referenceEn: "",
                  ageGroup: "4–12",
                  moralBn: "",
                  moralEn: "",
                  coverArt: "kidsQuranCircle",
                  scenes: [
                    {
                      art: "kidsQuranCircle",
                      fx: "sparkles",
                      camera: "zoom-in",
                      captionBn: "দৃশ্য ১",
                      captionEn: "Scene 1",
                      narrationBn: "নতুন অ্যানিমেটেড ভিডিও গল্প।",
                      narrationEn: "New animated video story.",
                    },
                  ],
                });
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{language === "bn" ? "নতুন ভিডিও" : "Add Video"}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setSourceFilter("all")}
            className={`px-3 py-1.5 rounded-xl transition cursor-pointer ${
              sourceFilter === "all"
                ? "bg-emerald-600 text-white shadow-sm"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-50"
            }`}
          >
            {language === "bn"
              ? `সব (${allVideoStories.length})`
              : `All (${allVideoStories.length})`}
          </button>
          <button
            type="button"
            onClick={() => setSourceFilter("quran")}
            className={`px-3 py-1.5 rounded-xl transition cursor-pointer ${
              sourceFilter === "quran"
                ? "bg-emerald-600 text-white shadow-sm"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-50"
            }`}
          >
            {language === "bn" ? `📖 কুরআন (${quranCount})` : `📖 Quran (${quranCount})`}
          </button>
          <button
            type="button"
            onClick={() => setSourceFilter("hadith")}
            className={`px-3 py-1.5 rounded-xl transition cursor-pointer ${
              sourceFilter === "hadith"
                ? "bg-emerald-600 text-white shadow-sm"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-50"
            }`}
          >
            {language === "bn"
              ? `🌟 সহিহ হাদিস (${hadithCount})`
              : `🌟 Sahih Hadith (${hadithCount})`}
          </button>
        </div>
      </div>

      {/* Inline Video Stories Grid */}
      {filteredVideos.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8">
          <Film className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
          <p className="font-bold text-slate-700 dark:text-slate-200">
            {language === "bn" ? "কোনো ভিডিও গল্প পাওয়া যায়নি" : "No video stories found"}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedVideos.map((story) => {
              const isCardSelected = activeVideoId === story.id;
              const coverSrc = SCENERY_ART_MAP[resolveSafeSceneryArt(story.coverArt)];
              const storyNum = videoNumberMap.get(story.id) || 1;

              return (
                <div
                  key={story.id}
                  onClick={() => {
                    if (!isCardSelected) handleCardTap(story);
                  }}
                  className={`group text-left rounded-3xl border-2 overflow-hidden shadow-sm transition-all duration-300 flex flex-col ${
                    isCardSelected
                      ? "border-emerald-500 ring-2 ring-emerald-400/40 shadow-xl"
                      : "hover:shadow-xl hover:-translate-y-1 cursor-pointer"
                  } ${
                    isBedtime
                      ? "bg-slate-900 border-slate-800 text-slate-100"
                      : "bg-white border-emerald-100 text-slate-800"
                  }`}
                >
                  {isCardSelected ? (
                    <StoryVisualStage
                      storyId={story.id}
                      language={language}
                      scenes={story.scenes}
                      sceneIdx={sceneIdx}
                      isPlaying={isPlaying}
                      isLoadingAudio={isLoadingAudio}
                      isCompleted={isCompleted}
                      moralBn={story.moralBn}
                      moralEn={story.moralEn}
                      referenceBn={story.referenceBn}
                      referenceEn={story.referenceEn}
                      audioErrorMsg={audioErrorMsg}
                      compact
                      isBedtime={isBedtime}
                      onTogglePlay={() => handleCardTap(story)}
                      onSelectScene={(idx) => void playScene(story, idx)}
                    />
                  ) : (
                    /* 16:9 Static Pure-Scenery Preview Frame (Tapping anywhere starts inline) */
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCardTap(story);
                      }}
                      className="relative aspect-video w-full overflow-hidden bg-slate-900 text-left cursor-pointer"
                    >
                      <img
                        src={coverSrc}
                        alt={language === "bn" ? story.titleBn : story.titleEn}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center animate-banner-float group-hover:scale-105 transition-transform duration-500"
                      />
                      <SceneAtmosphereOverlay fx={story.scenes[0]?.fx || "sparkles"} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                      <div className="absolute top-2.5 left-3">
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-600/95 text-white text-xs font-black shadow-md tabular-nums">
                          #{storyNum}
                        </span>
                      </div>

                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full bg-emerald-600/95 group-hover:bg-emerald-500 text-white shadow-xl flex items-center justify-center transition-transform group-hover:scale-110">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </span>
                      </div>

                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-bold text-white/95">
                        <span>
                          {language === "bn"
                            ? `${story.scenes.length}টি দৃশ্য`
                            : `${story.scenes.length} Scenes`}
                        </span>
                        <span>{story.ageGroup}</span>
                      </div>
                    </button>
                  )}

                  {/* Clean Card Details */}
                  <div className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 truncate">
                          {language === "bn" ? story.referenceBn : story.referenceEn}
                        </p>
                        <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[11px] font-black tabular-nums shrink-0">
                          #{storyNum}
                        </span>
                      </div>
                      <h3 className="text-base font-black leading-snug group-hover:text-emerald-600 transition line-clamp-2">
                        {language === "bn" ? story.titleBn : story.titleEn}
                      </h3>
                      {isAdminMode && (
                        <div className="flex items-center gap-1.5 pt-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setIsNewVideo(false);
                              setEditingVideo({ ...story });
                            }}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 border border-amber-300 dark:border-amber-700 text-[11px] font-black cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>{language === "bn" ? "এডিট" : "Edit"}</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteVideo(story.id);
                            }}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-200 border border-rose-300 dark:border-rose-700 text-[11px] font-black cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>{language === "bn" ? "ডিলিট" : "Delete"}</span>
                          </button>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCardTap(story);
                      }}
                      className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-300 w-full cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Volume2 className="w-3.5 h-3.5" />
                        {isCardSelected && isPlaying
                          ? language === "bn"
                            ? "এখন চলছে (থামাতে ট্যাপ করুন)"
                            : "Playing inline (Tap to pause)"
                          : language === "bn"
                            ? "ট্যাপ করে এখানেই চালান"
                            : "Tap to play inline"}
                      </span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Controls for 2,000 Video Stories */}
          {totalPages > 1 && (
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 bg-white/90 dark:bg-slate-900/90 border border-emerald-200/80 dark:border-slate-800 rounded-2xl px-4 py-3">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300 tabular-nums">
                {language === "bn"
                  ? `পৃষ্ঠা ${safePage} / ${totalPages} (${filteredVideos.length}টি ভিডিও গল্প)`
                  : `Page ${safePage} of ${totalPages} (${filteredVideos.length} video stories)`}
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="min-h-[40px] min-w-[40px] px-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 disabled:opacity-40 flex items-center justify-center text-xs font-bold cursor-pointer"
                  aria-label={language === "bn" ? "আগের পৃষ্ঠা" : "Previous page"}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {visiblePages[0] > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setCurrentPage(1)}
                      className="min-h-[40px] min-w-[40px] px-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 text-xs font-bold cursor-pointer tabular-nums"
                    >
                      1
                    </button>
                    {visiblePages[0] > 2 && <span className="px-1 text-slate-400">...</span>}
                  </>
                )}

                {visiblePages.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setCurrentPage(p)}
                    className={`min-h-[40px] min-w-[40px] px-2.5 rounded-xl text-xs font-black cursor-pointer tabular-nums transition ${
                      p === safePage
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 text-slate-700 dark:text-slate-200"
                    }`}
                  >
                    {p}
                  </button>
                ))}

                {visiblePages[visiblePages.length - 1] < totalPages && (
                  <>
                    {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
                      <span className="px-1 text-slate-400">...</span>
                    )}
                    <button
                      type="button"
                      onClick={() => setCurrentPage(totalPages)}
                      className="min-h-[40px] min-w-[40px] px-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 text-xs font-bold cursor-pointer tabular-nums"
                    >
                      {totalPages}
                    </button>
                  </>
                )}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="min-h-[40px] min-w-[40px] px-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 disabled:opacity-40 flex items-center justify-center text-xs font-bold cursor-pointer"
                  aria-label={language === "bn" ? "পরের পৃষ্ঠা" : "Next page"}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {editingVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <form
            onSubmit={handleSaveVideo}
            className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-slate-700 p-5 space-y-3 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-black text-base">
                {isNewVideo
                  ? language === "bn" ? "নতুন ভিডিও যোগ করুন" : "Add Video Story"
                  : language === "bn" ? "ভিডিও এডিট করুন" : "Edit Video Story"}
              </h4>
              <button type="button" onClick={() => setEditingVideo(null)} className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="text"
              required
              value={editingVideo.titleBn}
              onChange={(e) => setEditingVideo({ ...editingVideo, titleBn: e.target.value })}
              placeholder="শিরোনাম (বাংলা) *"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
            />
            <input
              type="text"
              value={editingVideo.titleEn}
              onChange={(e) => setEditingVideo({ ...editingVideo, titleEn: e.target.value })}
              placeholder="Title (English)"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
            />
            <input
              type="text"
              value={editingVideo.referenceBn}
              onChange={(e) => setEditingVideo({ ...editingVideo, referenceBn: e.target.value })}
              placeholder="রেফারেন্স (বাংলা)"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <textarea
              rows={2}
              value={editingVideo.moralBn}
              onChange={(e) => setEditingVideo({ ...editingVideo, moralBn: e.target.value })}
              placeholder="শিক্ষা / সারসংক্ষেপ (বাংলা)"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <div className="flex justify-end gap-2 pt-1">
              <button type="button" onClick={() => setEditingVideo(null)} className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 cursor-pointer">
                {language === "bn" ? "বাতিল" : "Cancel"}
              </button>
              <button type="submit" className="inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-black bg-emerald-600 text-white cursor-pointer">
                <Check className="w-3.5 h-3.5" />
                <span>{language === "bn" ? "সংরক্ষণ" : "Save"}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
