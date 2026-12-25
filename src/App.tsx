import React, { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Heart,
  Search,
  CheckCircle,
  HelpCircle,
  Globe,
  Moon,
  Sun,
  Smile,
  Award,
  ChevronRight,
  ChevronLeft,
  Repeat,
  Timer,
  Bookmark,
  Share2,
  Book,
  Volume1,
  Flower2,
  Star,
  Compass,
  User,
  Sliders,
  Database,
  Users,
  BookMarked,
  ChevronDown,
  HardDriveDownload,
  Check,
  Cloud,
  MessageCircle,
  Send,
  X,
  Lock,
  Trophy,
  Shield,
  Menu,
  Settings,
  Pencil,
  Trash2,
  Plus
} from "lucide-react";
import { QuizCatalog, type QuizQuestion } from "./components/QuizCatalog";
import { UnlockStoryModal } from "./components/UnlockStoryModal";
import { PrivacyPolicyModal } from "./components/PrivacyPolicyModal";
import { ReportContentButton } from "./components/ReportContentButton";
import { ApkDownloadCounter } from "./components/ApkDownloadCounter";
import { SettingsPage } from "./components/SettingsPage";
import { AdminStoryModal, type EditableStoryPayload } from "./components/AdminStoryModal";
import {
  loadCategoryOptions,
  saveCategoryOptions,
  type CategoryOptionConfig,
} from "./components/AdminCategoryManager";
import { FloatingMuslimCartoons } from "./components/FloatingMuslimCartoons";
import { QuizStarBurstOverlay } from "./components/QuizStarBurstOverlay";
import { VideoStoryCatalog } from "./components/VideoStoryCatalog";
import { StoryVisualStage, type VisualStageScene } from "./components/StoryVisualStage";
import { WuduSalahGuide } from "./components/WuduSalahGuide";
import { AsmaulHusnaCatalog } from "./components/AsmaulHusnaCatalog";
import { BadgesProgressView } from "./components/BadgesProgressView";
import { MobileBottomNav } from "./components/MobileBottomNav";
import { HomeBottomExtras } from "./components/HomeBottomExtras";
import { VIDEO_STORIES, type VideoStory } from "./data/videoStoriesData";
import { PROPHET_BIOGRAPHIES } from "../prophetsBiographiesData";
import { preloadQuizFeedbackAudio, playQuizFeedbackAudio } from "./utils/quizSound";
import muslimKidsLogo from "./assets/images/muslim_kids_logo_1797934148201.jpg";
import { registerAudioOwner, claimAudioOwner, getActiveAudioOwner } from "./utils/audioCoordinator";
import {
  SCENERY_ART_MAP,
  resolveSafeSceneryArt,
  matchSceneryForText,
  SceneAtmosphereOverlay,
  getCameraClass,
  type SceneryFx,
  type CameraMotion,
} from "./utils/storyVisuals";
import { PWAInstallButton, OfflineIndicator, useOnlineStatus } from "./components/PWAControls";
import {
  makeAudioKey,
  getCachedAudioBlob,
  saveCachedAudioBlob,
  markStoryAudioSaved,
  getSavedAudioMetaMap,
  clearOfflineAudioCache,
  stitchAudioBlobsForDownload,
  getCachedLibraryPayload,
  saveCachedLibraryPayload,
  type SavedStoryAudioMeta,
} from "./utils/offlineStorage";

interface Story {
  id: string;
  category: 'quran' | 'hadith' | 'prophets' | 'dua' | 'parents' | 'friendsRelatives' | 'goodFriends';
  prophetName?: string;
  arabicText?: string;
  pronunciationBn?: string;
  meaningBn?: string;
  audioUrl?: string;
  audioSourceBn?: string;
  audioSourceEn?: string;
  titleBn: string;
  titleEn: string;
  referenceBn: string;
  referenceEn: string;
  summaryBn: string;
  summaryEn: string;
  contentBn: string[];
  contentEn: string[];
  moralBn: string;
  moralEn: string;
  ageGroup: string;
  hasGeneratedVisuals?: boolean;
  visualScenes?: VisualStageScene[];
  quiz: {
    questionBn: string;
    questionEn: string;
    optionsBn: string[];
    optionsEn: string[];
    correctIndex: number;
    explanationBn: string;
    explanationEn: string;
  };
}

interface Prophet {
  nameBn: string;
  nameEn: string;
  id: string;
}

const STORIES_CACHE_KEY = "stories_library_v5";

const DEFAULT_PROPHETS_LIST: Prophet[] = PROPHET_BIOGRAPHIES.map((p) => ({
  id: p.id,
  nameBn: p.nameBn,
  nameEn: p.nameEn,
}));

const getStorySceneryHeader = (story: Story, language: 'bn' | 'en', paraIdx: number = 0) => {
  if (Array.isArray(story.visualScenes) && story.visualScenes.length > 0) {
    const scene = story.visualScenes[paraIdx % story.visualScenes.length];
    const safeArt = resolveSafeSceneryArt(scene.art);
    return {
      img: SCENERY_ART_MAP[safeArt],
      art: safeArt,
      fx: (scene.fx || "sparkles") as SceneryFx,
      camera: (scene.camera || "zoom-in") as CameraMotion,
    };
  }
  const paras = language === 'bn' ? story.contentBn : story.contentEn;
  const activePara = paras[paraIdx] || paras[0] || '';
  const combined = `${story.titleBn} ${story.titleEn} ${story.summaryBn} ${activePara}`;
  const matched = matchSceneryForText(combined, paraIdx);
  return {
    img: SCENERY_ART_MAP[matched.art],
    ...matched,
  };
};

const buildStoryVisualScenes = (story: Story, language: 'bn' | 'en'): VisualStageScene[] => {
  const paras = language === 'bn' ? story.contentBn : story.contentEn;
  const safeParas = paras.length > 0 ? paras : [language === 'bn' ? story.summaryBn : story.summaryEn];
  if (Array.isArray(story.visualScenes) && story.visualScenes.length > 0) {
    return safeParas.map((para, idx) => {
      const custom = story.visualScenes![idx % story.visualScenes!.length];
      return {
        art: resolveSafeSceneryArt(custom.art),
        fx: (custom.fx || "sparkles") as SceneryFx,
        camera: (custom.camera || "zoom-in") as CameraMotion,
        captionBn: custom.captionBn || `${story.titleBn} • দৃশ্য ${idx + 1}`,
        captionEn: custom.captionEn || `${story.titleEn} • Scene ${idx + 1}`,
        narrationBn: story.contentBn[idx] || custom.narrationBn || para,
        narrationEn: story.contentEn[idx] || custom.narrationEn || para,
      };
    });
  }
  let prevArt = '';
  return safeParas.map((para, idx) => {
    const matched = matchSceneryForText(`${story.titleBn} ${para}`, idx, prevArt);
    prevArt = matched.art;
    return {
      art: matched.art,
      fx: matched.fx,
      camera: matched.camera,
      captionBn: `${story.titleBn} • দৃশ্য ${idx + 1}`,
      captionEn: `${story.titleEn} • Scene ${idx + 1}`,
      narrationBn: story.contentBn[idx] || para,
      narrationEn: story.contentEn[idx] || para,
    };
  });
};

export default function App() {
  const [stories, setStories] = useState<Story[]>([]);
  const [prophetsList, setProphetsList] = useState<Prophet[]>(() => DEFAULT_PROPHETS_LIST);
  const [loading, setLoading] = useState<boolean>(true);
  
  // Category dropdown state ('quran', 'hadith', 'prophets', 'favorites')
  const [selectedCategory, setSelectedCategory] = useState<string>("quran");
  const [selectedProphetId, setSelectedProphetId] = useState<string | null>(null);
  const [selectedSubTheme, setSelectedSubTheme] = useState<string>("all");
  
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [language, setLanguage] = useState<'bn' | 'en'>(() => {
    try { return localStorage.getItem("noorani_language") === "en" ? "en" : "bn"; } catch { return "bn"; }
  });
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isBedtime, setIsBedtime] = useState<boolean>(() => {
    try { return localStorage.getItem("noorani_bedtime_mode") === "true"; } catch { return false; }
  });
  
  // Audio Speech state & Voice selection
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isAudioLoading, setIsAudioLoading] = useState<boolean>(false);
  const [currentParagraph, setCurrentParagraph] = useState<number>(0);
  const [speechRate, setSpeechRate] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem("noorani_speech_rate"));
      return Number.isFinite(saved) && saved >= 0.5 && saved <= 2 ? saved : 0.9;
    } catch { return 0.9; }
  });
  const [voiceGender, setVoiceGender] = useState<'female' | 'male'>('female');
  const [voiceStyle, setVoiceStyle] = useState<'adult' | 'child'>('child');
  const [welcomeSoundEnabled, setWelcomeSoundEnabled] = useState<boolean>(() => {
    try { return localStorage.getItem("noorani_welcome_sound_enabled") !== "false"; } catch { return true; }
  });
  const [floatingCartoonsEnabled, setFloatingCartoonsEnabled] = useState<boolean>(() => {
    try { return localStorage.getItem("noorani_floating_cartoons_enabled") !== "false"; } catch { return true; }
  });
  const [cardPlayingId, setCardPlayingId] = useState<string | null>(null);
  const [audioStatus, setAudioStatus] = useState<string>("");
  const [backHintVisible, setBackHintVisible] = useState<boolean>(false);
  const [savedAudioMap, setSavedAudioMap] = useState<Record<string, SavedStoryAudioMeta>>({});
  const [isSavingOfflineAudio, setIsSavingOfflineAudio] = useState<boolean>(false);
  const [isDownloadingAudio, setIsDownloadingAudio] = useState<boolean>(false);
  // Real server-verified Admin session token (kept strictly in React memory — never localStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminEmail, setAdminEmail] = useState<string>("");
  const isAdminMode = Boolean(adminToken);

  const [appFontSize, setAppFontSize] = useState<"sm" | "md" | "lg" | "xl">(() => {
    try {
      const saved = localStorage.getItem("noorani_app_font_size");
      return saved === "sm" || saved === "lg" || saved === "xl" ? saved : "md";
    } catch {
      return "md";
    }
  });

  const [categories, setCategories] = useState<CategoryOptionConfig[]>(() => loadCategoryOptions());
  const [deletedStoryIds, setDeletedStoryIds] = useState<string[]>(() => {
    try {
      const p = JSON.parse(localStorage.getItem("noorani_deleted_story_ids") || "[]");
      return Array.isArray(p) ? p : [];
    } catch { return []; }
  });
  const [editedStoriesMap, setEditedStoriesMap] = useState<Record<string, Partial<Story>>>(() => {
    try {
      const p = JSON.parse(localStorage.getItem("noorani_edited_stories_map") || "{}");
      return p && typeof p === "object" ? p : {};
    } catch { return {}; }
  });
  const [customAdminStories, setCustomAdminStories] = useState<Story[]>(() => {
    try {
      const p = JSON.parse(localStorage.getItem("noorani_custom_admin_stories") || "[]");
      return Array.isArray(p) ? p : [];
    } catch { return []; }
  });
  const [editingStoryModal, setEditingStoryModal] = useState<{ isNew: boolean; initial: EditableStoryPayload } | null>(null);
  const isOnline = useOnlineStatus();

  // Reader UX & Progress Tracking states (font size, auto-play next, sleep timer, streak, badges)
  const [storyFontScale, setStoryFontScale] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem("noorani_font_scale"));
      return Number.isInteger(saved) && saved >= 0 && saved <= 3 ? saved : 1;
    } catch { return 1; }
  });
  const [autoPlayNext, setAutoPlayNext] = useState<boolean>(() => {
    try { return localStorage.getItem("noorani_auto_play_next") === "true"; } catch { return false; }
  });
  const [sleepTimerMinutes, setSleepTimerMinutes] = useState<number>(0);
  const [sleepRemainingSec, setSleepRemainingSec] = useState<number>(0);
  const [lastReadStoryId, setLastReadStoryId] = useState<string>(() => {
    try { return localStorage.getItem("noorani_last_read_story_id") || ""; } catch { return ""; }
  });
  const [readStoryIds, setReadStoryIds] = useState<string[]>(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem("noorani_read_story_ids") || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  });
  const [todayReadMeta, setTodayReadMeta] = useState<{ date: string; count: number }>(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem("noorani_today_read_meta") || "null");
      if (parsed && typeof parsed.date === "string" && typeof parsed.count === "number") return parsed;
    } catch {}
    return { date: "", count: 0 };
  });
  const [streakMeta, setStreakMeta] = useState<{ lastDate: string; days: number }>(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem("noorani_streak_meta") || "null");
      if (parsed && typeof parsed.lastDate === "string" && typeof parsed.days === "number") return parsed;
    } catch {}
    return { lastDate: "", days: 0 };
  });
  const [completedWuduSalahIds, setCompletedWuduSalahIds] = useState<string[]>(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem("noorani_wudu_salah_done") || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  });
  const [memorizedNameNums, setMemorizedNameNums] = useState<number[]>(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem("noorani_asmaul_husna_done") || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  });
  
  // AI Generator state
  const [showAiModal, setShowAiModal] = useState<boolean>(false);
  const [aiTopic, setAiTopic] = useState<string>("");
  const [aiCategory, setAiCategory] = useState<string>("hadith");
  const [aiGenerateVisuals, setAiGenerateVisuals] = useState<boolean>(true);
  const [generatedVideoStories, setGeneratedVideoStories] = useState<VideoStory[]>(() => {
    try {
      const saved = localStorage.getItem("noorani_generated_video_stories");
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  });
  const [latestGeneratedVideoId, setLatestGeneratedVideoId] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string>("");

  // Ask AI Story Finder state
  const [showAskAiModal, setShowAskAiModal] = useState<boolean>(false);
  const [askAiQuery, setAskAiQuery] = useState<string>("");
  const [askAiSubmittedQuery, setAskAiSubmittedQuery] = useState<string>("");
  const [askAiLoading, setAskAiLoading] = useState<boolean>(false);
  const [askAiError, setAskAiError] = useState<string>("");
  const [askAiAnswer, setAskAiAnswer] = useState<{ bn: string; en: string } | null>(null);
  const [askAiResults, setAskAiResults] = useState<Story[]>([]);

  // Quiz state
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [showQuizResult, setShowQuizResult] = useState<boolean>(false);

  // 500 Aqidah & Amal Quizzes + Reward Stars & Story Unlock System
  const [quizzes, setQuizzes] = useState<QuizQuestion[]>([]);
  const [rewardStars, setRewardStars] = useState<number>(0);
  const [correctQuizIds, setCorrectQuizIds] = useState<string[]>([]);
  const [rewardedStoryQuizIds, setRewardedStoryQuizIds] = useState<string[]>([]);
  const [unlockedStoryIds, setUnlockedStoryIds] = useState<string[]>([]);
  const [unlockedPageKeys, setUnlockedPageKeys] = useState<string[]>([]);
  const [pageQuizProgress, setPageQuizProgress] = useState<Record<string, number>>({});
  const [rewardToast, setRewardToast] = useState<string>("");
  const [unlockModalState, setUnlockModalState] = useState<{
    story?: Story;
    pageNumber: number;
    pageKey: string;
    rangeStart: number;
    rangeEnd: number;
    requiredQuizzes: number;
    title: string;
    quiz: QuizQuestion | null;
  } | null>(null);

  // Play Store Privacy Policy modal, Settings modal & mobile header menu
  const [showPrivacyModal, setShowPrivacyModal] = useState<boolean>(false);
  const [apkStatsRefresh, setApkStatsRefresh] = useState<number>(0);
  const [showSettingsModal, setShowSettingsModal] = useState<boolean>(false);
  const [showHeaderMenu, setShowHeaderMenu] = useState<boolean>(false);

  // Pull-down to refresh state
  const pullStartY = useRef<number | null>(null);
  const [pullDistance, setPullDistance] = useState<number>(0);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const PULL_THRESHOLD = 60;

  // Audio playback refs
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const welcomeAudioRef = useRef<HTMLAudioElement | null>(null);
  const welcomePlayedRef = useRef<boolean>(false);
  const lastHiddenAtRef = useRef<number | null>(null);
  const playbackSessionRef = useRef<number>(0);
  const ttsAbortRef = useRef<AbortController | null>(null);
  const ttsCacheRef = useRef<Map<string, string>>(new Map());
  const ttsPendingRef = useRef<Map<string, Promise<string | null>>>(new Map());
  const speechRateRef = useRef<number>(speechRate);
  const voiceGenderRef = useRef<'female' | 'male'>(voiceGender);
  const voiceStyleRef = useRef<'adult' | 'child'>(voiceStyle);
  const languageRef = useRef<'bn' | 'en'>(language);
  const welcomeSoundEnabledRef = useRef<boolean>(welcomeSoundEnabled);
  const speechHeartbeatRef = useRef<number | null>(null);

  const stopWelcomeAudio = () => {
    try {
      if (welcomeAudioRef.current) {
        welcomeAudioRef.current.pause();
        welcomeAudioRef.current.currentTime = 0;
      }
    } catch {}
  };

  const handleToggleWelcomeSound = (enabled: boolean) => {
    setWelcomeSoundEnabled(enabled);
    welcomeSoundEnabledRef.current = enabled;
    try { localStorage.setItem("noorani_welcome_sound_enabled", String(enabled)); } catch {}
    if (!enabled) {
      welcomePlayedRef.current = true;
      stopWelcomeAudio();
    } else {
      welcomePlayedRef.current = false;
    }
  };

  const handleToggleFloatingCartoons = (enabled: boolean) => {
    setFloatingCartoonsEnabled(enabled);
    try { localStorage.setItem("noorani_floating_cartoons_enabled", String(enabled)); } catch {}
  };

  // Navigation refs for reliable popstate handling
  const activeStoryRef = useRef<Story | null>(activeStory);
  const showAiModalRef = useRef<boolean>(showAiModal);
  const showAskAiModalRef = useRef<boolean>(showAskAiModal);
  const selectedCategoryRef = useRef<string>(selectedCategory);
  const selectedSubThemeRef = useRef<string>(selectedSubTheme);
  const autoPlayNextRef = useRef<boolean>(autoPlayNext);
  const storiesRef = useRef<Story[]>(stories);
  const backConfirmArmedRef = useRef<boolean>(false);
  const backTimeoutRef = useRef<number | null>(null);

  useEffect(() => { autoPlayNextRef.current = autoPlayNext; try { localStorage.setItem("noorani_auto_play_next", String(autoPlayNext)); } catch {} }, [autoPlayNext]);
  useEffect(() => { storiesRef.current = stories; }, [stories]);
  useEffect(() => { try { localStorage.setItem("noorani_font_scale", String(storyFontScale)); } catch {} }, [storyFontScale]);
  useEffect(() => {
    const scaleMap: Record<"sm" | "md" | "lg" | "xl", string> = {
      sm: "92%",
      md: "100%",
      lg: "112%",
      xl: "124%",
    };
    document.documentElement.style.fontSize = scaleMap[appFontSize] || "100%";
    try { localStorage.setItem("noorani_app_font_size", appFontSize); } catch {}
  }, [appFontSize]);

  const handleChangeCategories = (next: CategoryOptionConfig[]) => {
    setCategories(next);
    saveCategoryOptions(next);
  };

  const handleAdminLogout = async () => {
    const token = adminToken;
    setAdminToken(null);
    setAdminEmail("");
    if (token) {
      try {
        await fetch("/api/admin/logout", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch {}
    }
  };

  const handleSaveAdminStory = (payload: EditableStoryPayload) => {
    const isCustom = customAdminStories.some((s) => s.id === payload.id);
    if (editingStoryModal?.isNew) {
      const created: Story = {
        id: payload.id,
        category: payload.category,
        titleBn: payload.titleBn,
        titleEn: payload.titleEn,
        referenceBn: payload.referenceBn,
        referenceEn: payload.referenceEn,
        summaryBn: payload.summaryBn,
        summaryEn: payload.summaryEn,
        contentBn: payload.contentBn,
        contentEn: payload.contentEn,
        ageGroup: payload.ageGroup,
        moralBn: payload.summaryBn,
        moralEn: payload.summaryEn,
        audioUrl: "",
        quiz: {
          questionBn: "",
          questionEn: "",
          optionsBn: [],
          optionsEn: [],
          correctIndex: 0,
          explanationBn: "",
          explanationEn: "",
        },
      };
      const next = [created, ...customAdminStories];
      setCustomAdminStories(next);
      try { localStorage.setItem("noorani_custom_admin_stories", JSON.stringify(next)); } catch {}
    } else if (isCustom) {
      const next = customAdminStories.map((s) =>
        s.id === payload.id ? { ...s, ...payload } : s
      );
      setCustomAdminStories(next);
      try { localStorage.setItem("noorani_custom_admin_stories", JSON.stringify(next)); } catch {}
    } else {
      const next = { ...editedStoriesMap, [payload.id]: payload };
      setEditedStoriesMap(next);
      try { localStorage.setItem("noorani_edited_stories_map", JSON.stringify(next)); } catch {}
      if (activeStory && activeStory.id === payload.id) {
        setActiveStory({ ...activeStory, ...payload });
      }
    }
    setEditingStoryModal(null);
  };

  const handleDeleteAdminStory = (storyId: string) => {
    if (customAdminStories.some((s) => s.id === storyId)) {
      const next = customAdminStories.filter((s) => s.id !== storyId);
      setCustomAdminStories(next);
      try { localStorage.setItem("noorani_custom_admin_stories", JSON.stringify(next)); } catch {}
    } else {
      const next = Array.from(new Set([...deletedStoryIds, storyId]));
      setDeletedStoryIds(next);
      try { localStorage.setItem("noorani_deleted_story_ids", JSON.stringify(next)); } catch {}
    }
    if (activeStory?.id === storyId) {
      closeStory();
    }
  };

  // Sleep Timer countdown (stops audio gracefully when timer hits 0)
  useEffect(() => {
    if (sleepRemainingSec <= 0) return;
    const id = window.setInterval(() => {
      setSleepRemainingSec((prev) => {
        if (prev <= 1) {
          stopSpeech(false);
          setSleepTimerMinutes(0);
          setAudioStatus(
            languageRef.current === 'bn'
              ? '🌙 ঘুমের টাইমার শেষ—অডিও বন্ধ হয়েছে'
              : '🌙 Sleep timer ended—audio paused'
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [sleepRemainingSec > 0]);

  useEffect(() => {
    speechRateRef.current = speechRate;
    if (audioRef.current) audioRef.current.playbackRate = speechRate;
    try { localStorage.setItem("noorani_speech_rate", String(speechRate)); } catch {}
  }, [speechRate]);
  useEffect(() => {
    voiceGenderRef.current = voiceGender;
    try { localStorage.setItem("noorani_voice_gender", voiceGender); } catch {}
  }, [voiceGender]);
  useEffect(() => {
    voiceStyleRef.current = voiceStyle;
    try { localStorage.setItem("noorani_voice_style", voiceStyle); } catch {}
  }, [voiceStyle]);
  useEffect(() => {
    languageRef.current = language;
    try { localStorage.setItem("noorani_language", language); } catch {}
  }, [language]);
  useEffect(() => {
    try { localStorage.setItem("noorani_bedtime_mode", String(isBedtime)); } catch {}
  }, [isBedtime]);
  useEffect(() => {
    welcomeSoundEnabledRef.current = welcomeSoundEnabled;
  }, [welcomeSoundEnabled]);
  useEffect(() => { activeStoryRef.current = activeStory; }, [activeStory]);
  useEffect(() => { showAiModalRef.current = showAiModal; }, [showAiModal]);
  useEffect(() => { showAskAiModalRef.current = showAskAiModal; }, [showAskAiModal]);
  useEffect(() => { selectedCategoryRef.current = selectedCategory; }, [selectedCategory]);
  useEffect(() => { selectedSubThemeRef.current = selectedSubTheme; }, [selectedSubTheme]);

  // Initial load on mount only (instant offline cache hydration + network sync)
  useEffect(() => {
    try {
      const cachedStoriesStr = localStorage.getItem("noorani_stories_cache");
      const cachedProphetsStr = localStorage.getItem("noorani_prophets_cache");
      const savedGenStr = localStorage.getItem("noorani_generated_stories");
      const cachedServer: Story[] = cachedStoriesStr ? JSON.parse(cachedStoriesStr) : [];
      const cachedGen: Story[] = savedGenStr ? JSON.parse(savedGenStr) : [];
      const cachedServerIds = new Set(cachedServer.map((s) => s.id));
      const uniqueGen = cachedGen.filter((s) => s && s.id && !cachedServerIds.has(s.id));
      if (cachedServer.length > 0 || uniqueGen.length > 0) {
        setStories([...uniqueGen, ...cachedServer]);
        setLoading(false);
      }
      if (cachedProphetsStr) {
        setProphetsList(JSON.parse(cachedProphetsStr));
      }
    } catch (e) {}

    getSavedAudioMetaMap().then(setSavedAudioMap).catch(() => {});
    let cachedQuizzesCount = 0;
    try {
      const cachedQuizzes = localStorage.getItem("noorani_quizzes_cache");
      if (cachedQuizzes) {
        const parsedQ = JSON.parse(cachedQuizzes);
        if (Array.isArray(parsedQ) && parsedQ.length > 0) {
          setQuizzes(parsedQ);
          cachedQuizzesCount = parsedQ.length;
        }
      }
      const savedStars = Number(localStorage.getItem("noorani_reward_stars") || "0");
      if (Number.isFinite(savedStars) && savedStars >= 0) setRewardStars(savedStars);
      const savedCorrect = localStorage.getItem("noorani_correct_quiz_ids");
      if (savedCorrect) setCorrectQuizIds(JSON.parse(savedCorrect));
      const savedStoryQuiz = localStorage.getItem("noorani_rewarded_story_quiz_ids");
      if (savedStoryQuiz) setRewardedStoryQuizIds(JSON.parse(savedStoryQuiz));
      const savedUnlocked = localStorage.getItem("noorani_unlocked_story_ids");
      if (savedUnlocked) setUnlockedStoryIds(JSON.parse(savedUnlocked));
      const savedUnlockedPages = localStorage.getItem("noorani_unlocked_page_keys");
      if (savedUnlockedPages) setUnlockedPageKeys(JSON.parse(savedUnlockedPages));
      const savedPageProgress = localStorage.getItem("noorani_page_quiz_progress");
      if (savedPageProgress) {
        const parsedProgress = JSON.parse(savedPageProgress);
        if (parsedProgress && typeof parsedProgress === 'object') {
          setPageQuizProgress(parsedProgress);
        }
      }
    } catch (e) {}

    getCachedLibraryPayload<{ stories: Story[]; prophetsList: Prophet[] }>(STORIES_CACHE_KEY)
      .then(async (cached) => {
        const cachedCount = cached?.data?.stories?.length || 0;

        if (cachedCount >= 4300) {
          let localGen: Story[] = [];
          try {
            const rawGen = localStorage.getItem("noorani_generated_stories");
            if (rawGen) localGen = JSON.parse(rawGen);
          } catch {}
          const serverIds = new Set(cached!.data.stories.map((s) => s.id));
          const uniqueGen = localGen.filter((s) => s && s.id && !serverIds.has(s.id));
          setStories([...uniqueGen, ...cached!.data.stories]);
          if (Array.isArray(cached!.data.prophetsList)) {
            setProphetsList(cached!.data.prophetsList);
          }
          setLoading(false);
        }

        // Always sync with server in background to guarantee the full authentic stories library
        void fetchStories();

        if (cachedQuizzesCount === 0) {
          fetch("/api/quizzes")
            .then((r) => r.json())
            .then((d) => {
              if (d?.success && Array.isArray(d.quizzes)) {
                setQuizzes(d.quizzes);
                try { localStorage.setItem("noorani_quizzes_cache", JSON.stringify(d.quizzes)); } catch {}
              }
            })
            .catch(() => {});
        }
      })
      .catch(() => {
        void fetchStories();
      });

    const savedFavs = localStorage.getItem("noorani_favorites");
    if (savedFavs) {
      try { setFavorites(JSON.parse(savedFavs)); } catch (e) {}
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }

    return () => {
      playbackSessionRef.current += 1;
      if (ttsAbortRef.current) ttsAbortRef.current.abort();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
      stopWelcomeAudio();
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Invisible welcome greeting audio on every app entry (no UI shown anywhere)
  useEffect(() => {
    const WELCOME_AUDIO_SRC = "/assets/aistudio/output__1__cb6f2d1f.mp3";
    let disposed = false;
    let isAttempting = false;

    const getWelcomeEl = () => {
      if (!welcomeAudioRef.current) {
        const el = new Audio(WELCOME_AUDIO_SRC);
        el.preload = "auto";
        (el as any).playsInline = true;
        welcomeAudioRef.current = el;
      }
      return welcomeAudioRef.current;
    };

    const cleanupGestureListeners = () => {
      window.removeEventListener("pointerdown", handleFirstGesture, true);
      window.removeEventListener("keydown", handleFirstGesture, true);
    };

    const addGestureListeners = () => {
      cleanupGestureListeners();
      window.addEventListener("pointerdown", handleFirstGesture, { capture: true, passive: true });
      window.addEventListener("keydown", handleFirstGesture, { capture: true, passive: true });
    };

    const tryPlayWelcome = () => {
      if (disposed || !welcomeSoundEnabledRef.current || welcomePlayedRef.current || isAttempting) return;
      // Do not interrupt if story or video narration is already active
      const owner = getActiveAudioOwner();
      if (owner === "story" || owner === "video") {
        welcomePlayedRef.current = true;
        cleanupGestureListeners();
        return;
      }
      if (audioRef.current && !audioRef.current.paused && audioRef.current.src && !audioRef.current.src.startsWith("data:audio/wav")) {
        welcomePlayedRef.current = true;
        cleanupGestureListeners();
        return;
      }
      try {
        const el = getWelcomeEl();
        if (!el.paused && !el.ended) {
          welcomePlayedRef.current = true;
          cleanupGestureListeners();
          return;
        }
        claimAudioOwner("welcome");
        isAttempting = true;
        el.muted = false;
        el.currentTime = 0;
        const playPromise = el.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(() => {
              isAttempting = false;
              welcomePlayedRef.current = true;
              cleanupGestureListeners();
            })
            .catch(() => {
              isAttempting = false;
              // Browser blocked unmuted autoplay before user interaction; retry invisibly on first tap/key
            });
        } else {
          isAttempting = false;
          welcomePlayedRef.current = true;
          cleanupGestureListeners();
        }
      } catch {
        isAttempting = false;
      }
    };

    function handleFirstGesture() {
      if (!welcomeSoundEnabledRef.current) {
        cleanupGestureListeners();
        return;
      }
      if (!welcomePlayedRef.current) {
        tryPlayWelcome();
      } else {
        cleanupGestureListeners();
      }
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        lastHiddenAtRef.current = Date.now();
      } else if (document.visibilityState === "visible") {
        if (welcomeSoundEnabledRef.current && lastHiddenAtRef.current && Date.now() - lastHiddenAtRef.current > 3000) {
          welcomePlayedRef.current = false;
          addGestureListeners();
          tryPlayWelcome();
        }
        lastHiddenAtRef.current = null;
      }
    };

    const handlePageShow = (e: PageTransitionEvent) => {
      if (e.persisted && welcomeSoundEnabledRef.current) {
        welcomePlayedRef.current = false;
        addGestureListeners();
        tryPlayWelcome();
      }
    };

    const unregisterWelcome = registerAudioOwner("welcome", stopWelcomeAudio);
    const unregisterStory = registerAudioOwner("story", () => stopSpeech(false));

    if (welcomeSoundEnabledRef.current) {
      addGestureListeners();
      // Attempt immediate invisible playback on mount
      tryPlayWelcome();
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pageshow", handlePageShow);

    return () => {
      disposed = true;
      unregisterWelcome();
      unregisterStory();
      cleanupGestureListeners();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pageshow", handlePageShow);
      stopWelcomeAudio();
    };
  }, []);

  // Handle mobile back button / browser history navigation cleanly without exiting app prematurely
  useEffect(() => {
    if (!window.location.hash || window.location.hash === '#') {
      window.history.replaceState({ nooraniView: 'home' }, '', '#home');
    }

    const ensureHistoryEntryOnGesture = () => {
      if (
        window.location.hash === '#home' &&
        !activeStoryRef.current &&
        !showAiModalRef.current &&
        !showAskAiModalRef.current
      ) {
        window.history.pushState({ nooraniView: 'main' }, '', '#main');
      }
    };

    const handlePopState = () => {
      if (showAskAiModalRef.current) {
        setShowAskAiModal(false);
        return;
      }
      if (showAiModalRef.current) {
        setShowAiModal(false);
        return;
      }
      if (activeStoryRef.current) {
        stopSpeech(false);
        setActiveStory(null);
        return;
      }
      if (selectedSubThemeRef.current !== 'all') {
        setSelectedSubTheme('all');
        return;
      }
      if (selectedCategoryRef.current !== 'quran') {
        setSelectedCategory('quran');
        setSelectedProphetId(null);
        return;
      }

      if (window.location.hash === '#home') {
        if (!backConfirmArmedRef.current) {
          backConfirmArmedRef.current = true;
          setBackHintVisible(true);
          window.history.pushState({ nooraniView: 'main' }, '', '#main');
          if (backTimeoutRef.current) window.clearTimeout(backTimeoutRef.current);
          backTimeoutRef.current = window.setTimeout(() => {
            backConfirmArmedRef.current = false;
            setBackHintVisible(false);
          }, 2500);
        }
      }
    };

    window.addEventListener('pointerdown', ensureHistoryEntryOnGesture, { passive: true });
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('pointerdown', ensureHistoryEntryOnGesture);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const getLocalDateKey = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  const trackStoryRead = (story: Story) => {
    const today = getLocalDateKey();
    setLastReadStoryId(story.id);
    try { localStorage.setItem("noorani_last_read_story_id", story.id); } catch {}

    setReadStoryIds((prev) => {
      if (prev.includes(story.id)) return prev;
      const next = [story.id, ...prev].slice(0, 1000);
      try { localStorage.setItem("noorani_read_story_ids", JSON.stringify(next)); } catch {}
      return next;
    });

    setTodayReadMeta((prev) => {
      const next = prev.date === today ? { date: today, count: prev.count + 1 } : { date: today, count: 1 };
      try { localStorage.setItem("noorani_today_read_meta", JSON.stringify(next)); } catch {}
      return next;
    });

    setStreakMeta((prev) => {
      if (prev.lastDate === today) return prev;
      const y = new Date();
      y.setDate(y.getDate() - 1);
      const yesterday = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
      const nextDays = prev.lastDate === yesterday ? prev.days + 1 : 1;
      const next = { lastDate: today, days: nextDays };
      try { localStorage.setItem("noorani_streak_meta", JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const getAdjacentStories = (story: Story): { prev: Story | null; next: Story | null } => {
    const sameCat = storiesRef.current.filter((s) => s.category === story.category);
    const pool = sameCat.length > 1 ? sameCat : storiesRef.current;
    const idx = pool.findIndex((s) => s.id === story.id);
    if (idx === -1) return { prev: null, next: pool[0] || null };
    return {
      prev: idx > 0 ? pool[idx - 1] : null,
      next: idx < pool.length - 1 ? pool[idx + 1] : null,
    };
  };

  const openStory = (story: Story) => {
    stopSpeech(false);
    preloadQuizFeedbackAudio();
    setSelectedQuizOption(null);
    setShowQuizResult(false);
    setAudioStatus("");
    trackStoryRead(story);
    if (window.location.hash === '#home') {
      window.history.pushState({ nooraniView: 'main' }, '', '#main');
    }
    window.history.pushState(
      { nooraniView: 'story', id: story.id },
      '',
      `#story-${encodeURIComponent(story.id)}`
    );
    setActiveStory(story);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeStory = () => {
    stopSpeech(false);
    setActiveStory(null);
    if (window.location.hash.startsWith('#story-')) {
      window.history.back();
    }
  };

  const getProphetStory = (prophet: { id: string; nameBn: string; nameEn: string }): Story => {
    // 1. Try to find in loaded stories by any variation of ID or prophet name
    const matched = stories.find(s => 
      s.id === `${prophet.id}-bio` ||
      s.id === `prophet-bio-${prophet.id}` ||
      s.id === prophet.id ||
      s.prophetName === prophet.nameBn ||
      (s.category === 'prophets' && (s.titleBn.includes(prophet.nameBn) || (prophet.nameEn && s.titleEn?.toLowerCase().includes(prophet.nameEn.toLowerCase()))))
    );
    if (matched) return matched;

    // 2. Fallback to PROPHET_BIOGRAPHIES instant complete record so tapping NEVER fails
    const bio = PROPHET_BIOGRAPHIES.find(b => b.id === prophet.id || b.nameBn === prophet.nameBn || b.nameEn.toLowerCase().includes(prophet.nameEn.toLowerCase()));
    const parasBn = bio?.contentBn && bio.contentBn.length > 0 ? bio.contentBn : [`${prophet.nameBn}-এর বিস্তারিত পবিত্র জীবনী`];
    const parasEn = bio?.contentEn && bio.contentEn.length > 0 ? bio.contentEn : [`Detailed sacred biography of ${prophet.nameEn}`];
    
    return {
      id: `${prophet.id}-bio`,
      category: 'prophets',
      prophetName: prophet.nameBn,
      titleBn: `${prophet.nameBn} - পূর্ণাঙ্গ বিস্তারিত পবিত্র জীবনী`,
      titleEn: `${prophet.nameEn} - Comprehensive Sacred Biography`,
      referenceBn: 'আল-কুরআন ও সহিহ সুন্নাহর বিশুদ্ধ বর্ণনা',
      referenceEn: 'Noble Quran & Sahih Sunnah Authenticated Biographies',
      summaryBn: bio?.summaryBn || `${prophet.nameBn}-এর পবিত্র জীবনী`,
      summaryEn: bio?.summaryEn || `Sacred biography of ${prophet.nameEn}`,
      contentBn: parasBn,
      contentEn: parasEn,
      moralBn: bio?.moralBn || 'আল্লাহর প্রতি অবিচল ঈমান রাখা এবং সত্য ও ন্যায়ের পথে চলা।',
      moralEn: bio?.moralEn || 'Unwavering faith in Allah and staying steadfast upon truth and righteousness.',
      ageGroup: '6-12 years',
      hasGeneratedVisuals: true,
      quiz: {
        questionBn: `${prophet.nameBn} মানুষের নিকট কোন মূল বার্তা নিয়ে এসেছিলেন?`,
        questionEn: `What core message did ${prophet.nameEn} bring to humanity?`,
        optionsBn: ['একমাত্র আল্লাহর ইবাদতের দিকে আহ্বান ও সৎ চরিত্র', 'অহংকার করা', 'মূর্তিপূজা করা', 'মিথ্যা বলা'],
        optionsEn: ['Call to worship Allah Alone and noble character', 'Arrogance', 'Idol worship', 'Lying'],
        correctIndex: 0,
        explanationBn: `${bio?.moralBn || ''} (${prophet.nameBn})`,
        explanationEn: `${bio?.moralEn || ''} (${prophet.nameBn})`,
      }
    };
  };

  const openAiModal = () => {
    setAiError("");
    if (
      selectedCategory === 'quran' ||
      selectedCategory === 'hadith' ||
      selectedCategory === 'prophets' ||
      selectedCategory === 'parents' ||
      selectedCategory === 'friendsRelatives' ||
      selectedCategory === 'goodFriends' ||
      selectedCategory === 'video'
    ) {
      setAiCategory(selectedCategory);
    }
    if (window.location.hash === '#home') {
      window.history.pushState({ nooraniView: 'main' }, '', '#main');
    }
    window.history.pushState({ nooraniView: 'ai' }, '', '#ai-story');
    setShowAiModal(true);
  };

  const closeAiModal = () => {
    setShowAiModal(false);
    if (window.location.hash === '#ai-story') {
      window.history.back();
    }
  };

  const openAskAiModal = () => {
    setAskAiError("");
    if (window.location.hash === '#home') {
      window.history.pushState({ nooraniView: 'main' }, '', '#main');
    }
    if (window.location.hash !== '#ask-ai') {
      window.history.pushState({ nooraniView: 'ask-ai' }, '', '#ask-ai');
    }
    setShowAskAiModal(true);
  };

  const closeAskAiModal = () => {
    setShowAskAiModal(false);
    if (window.location.hash === '#ask-ai') {
      window.history.back();
    }
  };

  const handleAskAiSearch = async (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed || askAiLoading) return;
    if (!isOnline) {
      setAskAiError('You are offline. Please connect to the internet to use Ask AI.');
      return;
    }

    setAskAiQuery(trimmed);
    setAskAiSubmittedQuery(trimmed);
    setAskAiLoading(true);
    setAskAiError("");
    setAskAiAnswer(null);
    setAskAiResults([]);

    try {
      const res = await fetch('/api/stories/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: trimmed, language: 'en' })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to find stories.');
      }
      setAskAiAnswer({
        bn: data.answerEn || data.answerBn || '',
        en: data.answerEn || data.answerBn || ''
      });
      setAskAiResults(Array.isArray(data.stories) ? data.stories : []);
    } catch (err: any) {
      setAskAiError(
        err?.message || 'Could not reach the server. Please try again.'
      );
    } finally {
      setAskAiLoading(false);
    }
  };

  const handleAskAiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAskAiSearch(askAiQuery);
  };

  const openStoryFromAskAi = (story: Story) => {
    setShowAskAiModal(false);
    openStory(story);
  };

  const openGeneratorFromAskAi = () => {
    const topic = askAiQuery.trim() || askAiSubmittedQuery.trim();
    setShowAskAiModal(false);
    if (topic) setAiTopic(topic);
    setAiError("");
    window.history.pushState({ nooraniView: 'ai' }, '', '#ai-story');
    setShowAiModal(true);
  };

  const handleCategoryChange = (newCat: string) => {
    if (newCat === 'quiz') {
      preloadQuizFeedbackAudio();
    }
    setSelectedCategory(newCat);
    setSelectedProphetId(null);
    setSelectedSubTheme("all");
    if (window.location.hash === '#home') {
      window.history.pushState({ nooraniView: 'main' }, '', '#main');
    }
    if (newCat !== 'quran') {
      window.history.pushState({ nooraniView: 'category', category: newCat }, '', `#cat-${encodeURIComponent(newCat)}`);
    } else if (window.location.hash.startsWith('#cat-') || window.location.hash.startsWith('#theme-')) {
      window.history.pushState({ nooraniView: 'main' }, '', '#main');
    }
  };

  const handleSubThemeChange = (newTheme: string) => {
    setSelectedSubTheme(newTheme);
    if (window.location.hash === '#home') {
      window.history.pushState({ nooraniView: 'main' }, '', '#main');
    }
    if (newTheme !== 'all') {
      window.history.pushState({ nooraniView: 'theme', theme: newTheme }, '', `#theme-${encodeURIComponent(newTheme)}`);
    }
  };

  const fetchStories = async () => {
    let localGenerated: Story[] = [];
    try {
      const saved = localStorage.getItem("noorani_generated_stories");
      if (saved) localGenerated = JSON.parse(saved);
    } catch (e) {}

    try {
      const res = await fetch("/api/stories");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.success) {
        const serverStories: Story[] = data.stories || [];
        const serverProphets: Prophet[] = data.prophetsList || [];
        const serverIds = new Set(serverStories.map((s) => s.id));
        const uniqueLocal = localGenerated.filter((s) => s && s.id && !serverIds.has(s.id));

        // PERMANENT SAFEGUARD: Story count can NEVER drop or be overwritten with a smaller array!
        setStories((prev) => {
          const next = [...uniqueLocal, ...serverStories];
          if (prev.length > next.length) {
            const nextIds = new Set(next.map((s) => s.id));
            return [...next, ...prev.filter((s) => !nextIds.has(s.id))];
          }
          return next;
        });
        setProphetsList(serverProphets);

        void saveCachedLibraryPayload(STORIES_CACHE_KEY, {
          stories: serverStories,
          prophetsList: serverProphets,
        });
        try {
          localStorage.removeItem("noorani_stories_cache");
          localStorage.setItem("noorani_prophets_cache", JSON.stringify(serverProphets));
        } catch (e) {}
      }
    } catch (err) {
      // Offline fallback
      try {
        const cachedProphetsStr = localStorage.getItem("noorani_prophets_cache");
        if (cachedProphetsStr) {
          setProphetsList(JSON.parse(cachedProphetsStr));
        }
      } catch (e) {}
    } finally {
      setLoading(false);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (window.scrollY <= 2 && !isRefreshing && e.touches.length === 1) {
      pullStartY.current = e.touches[0].clientY;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (pullStartY.current === null || isRefreshing) return;
    if (window.scrollY > 2) {
      pullStartY.current = null;
      setPullDistance(0);
      return;
    }
    const delta = e.touches[0].clientY - pullStartY.current;
    if (delta > 0) {
      setPullDistance(Math.min(delta * 0.45, 85));
    } else {
      setPullDistance(0);
    }
  };

  const handleTouchEnd = async () => {
    if (pullStartY.current === null) return;
    pullStartY.current = null;
    if (pullDistance >= PULL_THRESHOLD) {
      setIsRefreshing(true);
      setPullDistance(48);
      await Promise.all([
        fetchStories(),
        new Promise((resolve) => setTimeout(resolve, 450))
      ]);
      setIsRefreshing(false);
      setPullDistance(0);
    } else {
      setPullDistance(0);
    }
  };

  const toggleFavorite = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    let updated: string[];
    if (favorites.includes(id)) {
      updated = favorites.filter(f => f !== id);
    } else {
      updated = [...favorites, id];
    }
    setFavorites(updated);
    localStorage.setItem("noorani_favorites", JSON.stringify(updated));
  };

  const playChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15); // A5
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch (e) {}
  };

  const stopSpeech = (showStoppedStatus: boolean = true) => {
    playbackSessionRef.current += 1;
    if (speechHeartbeatRef.current) {
      window.clearInterval(speechHeartbeatRef.current);
      speechHeartbeatRef.current = null;
    }
    if (ttsAbortRef.current) {
      ttsAbortRef.current.abort();
      ttsAbortRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.onplaying = null;
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsAudioLoading(false);
    setIsPlaying(false);
    setCardPlayingId(null);
    setAudioStatus(
      showStoppedStatus
        ? (languageRef.current === 'bn' ? 'অডিও বন্ধ করা হয়েছে' : 'Audio stopped')
        : ''
    );
  };

  const unlockAudioForMobile = () => {
    try {
      if (!audioRef.current) {
        const el = new Audio();
        el.preload = "auto";
        (el as any).playsInline = true;
        audioRef.current = el;
      }
      // 10ms tiny silent WAV unlocked synchronously on user tap for mobile Chrome/iOS autoplay
      const el = audioRef.current;
      el.pause();
      el.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=";
      el.muted = true;
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    } catch (e) {}
  };

  const base64ToBlob = (base64: string, mimeType: string = "audio/wav"): Blob => {
    const binary = window.atob(base64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new Blob([bytes], { type: mimeType });
  };

  const fetchParagraphAudioBlob = async (
    text: string,
    lang: 'bn' | 'en' | 'ar',
    gender: 'female' | 'male',
    signal?: AbortSignal,
    style: 'adult' | 'child' = 'adult'
  ): Promise<{ blob: Blob; mimeType: string } | null> => {
    const dbKey = makeAudioKey(lang, gender, text, style);
    const stored = await getCachedAudioBlob(dbKey);
    if (stored) return stored;

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      return null;
    }

    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, language: lang, voiceGender: gender, voiceStyle: style }),
        signal,
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (data.success && data.audioBase64) {
        const mimeType = data.mimeType || "audio/mpeg";
        const blob = base64ToBlob(data.audioBase64, mimeType);
        // Automatically save listened audio for offline replay
        await saveCachedAudioBlob(dbKey, blob, mimeType);
        return { blob, mimeType };
      }
      return null;
    } catch {
      return null;
    }
  };

  const fetchParagraphAudioUrl = async (
    text: string,
    lang: 'bn' | 'en' | 'ar',
    gender: 'female' | 'male',
    signal?: AbortSignal,
    style: 'adult' | 'child' = 'adult'
  ): Promise<string | null> => {
    const cleanKey = `${lang}:${gender}:${style}:${text.trim()}`;
    const cached = ttsCacheRef.current.get(cleanKey);
    if (cached) return cached;

    const existingPending = ttsPendingRef.current.get(cleanKey);
    if (existingPending) return existingPending;

    const reqPromise = (async () => {
      try {
        const result = await fetchParagraphAudioBlob(text, lang, gender, signal, style);
        if (result) {
          const objUrl = URL.createObjectURL(result.blob);
          ttsCacheRef.current.set(cleanKey, objUrl);
          return objUrl;
        }
        return null;
      } finally {
        ttsPendingRef.current.delete(cleanKey);
      }
    })();

    ttsPendingRef.current.set(cleanKey, reqPromise);
    return reqPromise;
  };

  const playNarrationSession = async (
    story: Story,
    startIndex: number,
    sessionId: number,
    singleOnly: boolean = false
  ) => {
    if (playbackSessionRef.current !== sessionId) return;
    welcomePlayedRef.current = true;
    stopWelcomeAudio();
    const lang = languageRef.current;
    const gender: 'female' | 'male' = 'female';
    const isDua = story.category === 'dua';
    const effectiveStyle: 'adult' | 'child' = 'child';
    const paragraphs = lang === 'bn' ? story.contentBn : story.contentEn;

    if (startIndex >= paragraphs.length) {
      setIsAudioLoading(false);
      setIsPlaying(false);
      setCardPlayingId(null);
      setCurrentParagraph(0);
      setAudioStatus(
        lang === 'bn'
          ? (isDua ? '✅ দুআ/সূরা পাঠ সম্পন্ন হয়েছে' : '✅ গল্প সম্পন্ন হয়েছে')
          : '✅ Completed'
      );
      return;
    }

    const rawText = paragraphs[startIndex];
    const hasArabic = /[\u0600-\u06FF]/.test(rawText);
    const segmentLang: 'bn' | 'en' | 'ar' = hasArabic ? 'ar' : lang;

    setCurrentParagraph(startIndex);
    setIsPlaying(true);

    // For Dua & Surah Arabic text with a verified real MP3 recording, stream it directly
    if (isDua && hasArabic && story.audioUrl) {
      setIsAudioLoading(true);
      const sourceLabel = lang === 'bn' ? (story.audioSourceBn || 'আসল তিলাওয়াত') : (story.audioSourceEn || 'Authentic Audio');
      setAudioStatus(
        lang === 'bn' ? `🎵 ${sourceLabel} লোড হচ্ছে...` : `🎵 Loading ${sourceLabel}...`
      );

      try {
        if (!audioRef.current) {
          const el = new Audio();
          el.preload = "auto";
          (el as any).playsInline = true;
          audioRef.current = el;
        }
        const el = audioRef.current;
        el.muted = false;
        el.src = story.audioUrl;
        el.playbackRate = speechRateRef.current;

        el.onplaying = () => {
          if (playbackSessionRef.current !== sessionId) return;
          setIsAudioLoading(false);
          setIsPlaying(true);
          setAudioStatus(
            lang === 'bn'
              ? `🔊 ${sourceLabel} চলছে`
              : `🔊 Playing ${sourceLabel}`
          );
          // Preload the next paragraph (Bengali pronunciation/meaning) while real audio plays
          if (!singleOnly && startIndex + 1 < paragraphs.length) {
            const nextText = paragraphs[startIndex + 1];
            const nextLang: 'bn' | 'en' | 'ar' = /[\u0600-\u06FF]/.test(nextText) ? 'ar' : lang;
            void fetchParagraphAudioUrl(nextText, nextLang, gender, undefined, 'child');
          }
        };

        el.onended = () => {
          if (playbackSessionRef.current !== sessionId) return;
          if (!singleOnly && startIndex + 1 < paragraphs.length) {
            playNarrationSession(story, startIndex + 1, sessionId, false);
          } else {
            setIsAudioLoading(false);
            setIsPlaying(false);
            setCardPlayingId(null);
            setCurrentParagraph(0);
            setAudioStatus(
              lang === 'bn' ? '✅ দুআ/সূরা পাঠ সম্পন্ন হয়েছে' : '✅ Recitation completed'
            );
          }
        };

        el.onerror = () => {
          if (playbackSessionRef.current !== sessionId) return;
          console.warn("Authentic audio stream failed, falling back to neural TTS:", story.audioUrl);
          // Clean error handler and fall through to natural neural TTS below
          el.onerror = null;
          void playViaNeuralTts();
        };

        const playViaNeuralTts = async () => {
          if (playbackSessionRef.current !== sessionId) return;
          if (ttsAbortRef.current) ttsAbortRef.current.abort();
          const abortController = new AbortController();
          ttsAbortRef.current = abortController;
          const fallbackUrl = await fetchParagraphAudioUrl(rawText, 'ar', gender, abortController.signal, 'child');
          if (playbackSessionRef.current !== sessionId) return;
          if (fallbackUrl && audioRef.current) {
            const audioEl = audioRef.current;
            audioEl.muted = false;
            audioEl.src = fallbackUrl;
            audioEl.playbackRate = speechRateRef.current;
            audioEl.onplaying = () => {
              if (playbackSessionRef.current !== sessionId) return;
              setIsAudioLoading(false);
              setIsPlaying(true);
              setAudioStatus(lang === 'bn' ? `🔊 বিশুদ্ধ আরবি অডিও চলছে` : `🔊 Playing Arabic audio`);
            };
            audioEl.onended = () => {
              if (playbackSessionRef.current !== sessionId) return;
              if (!singleOnly && startIndex + 1 < paragraphs.length) {
                playNarrationSession(story, startIndex + 1, sessionId, false);
              } else {
                setIsAudioLoading(false);
                setIsPlaying(false);
                setCardPlayingId(null);
                setCurrentParagraph(0);
                setAudioStatus(lang === 'bn' ? '✅ দুআ/সূরা পাঠ সম্পন্ন হয়েছে' : '✅ Recitation completed');
              }
            };
            audioEl.onerror = () => {
              if (playbackSessionRef.current !== sessionId) return;
              setIsAudioLoading(false);
              setIsPlaying(false);
              setCardPlayingId(null);
              setAudioStatus(lang === 'bn' ? 'অডিও বাজাতে সমস্যা হয়েছে' : 'Audio playback error');
            };
            await audioEl.play().catch(() => {
              setIsAudioLoading(false);
              setIsPlaying(false);
              setCardPlayingId(null);
              setAudioStatus(lang === 'bn' ? 'অডিও বাজাতে সমস্যা হয়েছে' : 'Audio playback error');
            });
          } else {
            setIsAudioLoading(false);
            setIsPlaying(false);
            setCardPlayingId(null);
            setAudioStatus(lang === 'bn' ? 'অডিও লোড করা যায়নি' : 'Could not load audio');
          }
        };

        await el.play();
        return;
      } catch (err) {
        console.warn("Authentic audio play error, falling back to neural TTS:", err);
      }
    }

    // Route ALL stories, prophets, and dua translations through reliable server neural MP3 audio
    setIsAudioLoading(true);
    setAudioStatus(
      lang === 'bn'
        ? `🎵 অডিও লোড হচ্ছে (${startIndex + 1}/${paragraphs.length})...`
        : `🎵 Loading audio (${startIndex + 1}/${paragraphs.length})...`
    );

    if (ttsAbortRef.current) ttsAbortRef.current.abort();
    const abortController = new AbortController();
    ttsAbortRef.current = abortController;

    const ttsStyle: 'adult' | 'child' = 'child';
    const audioUrl = await fetchParagraphAudioUrl(
      rawText,
      segmentLang,
      gender,
      abortController.signal,
      ttsStyle
    );

    if (playbackSessionRef.current !== sessionId) return;

    if (audioUrl) {
      try {
        if (!audioRef.current) {
          const el = new Audio();
          el.preload = "auto";
          (el as any).playsInline = true;
          audioRef.current = el;
        }
        const el = audioRef.current;
        el.muted = false;
        el.src = audioUrl;
        el.playbackRate = speechRateRef.current;

        el.onplaying = () => {
          if (playbackSessionRef.current !== sessionId) return;
          setIsAudioLoading(false);
          setIsPlaying(true);
          setAudioStatus(
            lang === 'bn'
              ? `🔊 ${isDua ? 'পাঠ চলছে' : 'গল্প চলছে'} (${startIndex + 1}/${paragraphs.length})`
              : `🔊 Playing (${startIndex + 1}/${paragraphs.length})`
          );
          // Background preload next paragraph for smooth gapless storytelling
          if (!singleOnly && startIndex + 1 < paragraphs.length) {
            const nextText = paragraphs[startIndex + 1];
            const nextLang: 'bn' | 'en' | 'ar' = /[\u0600-\u06FF]/.test(nextText) ? 'ar' : lang;
            void fetchParagraphAudioUrl(nextText, nextLang, gender, undefined, 'child');
          }
        };

        el.onended = () => {
          if (playbackSessionRef.current !== sessionId) return;
          if (!singleOnly && startIndex + 1 < paragraphs.length) {
            playNarrationSession(story, startIndex + 1, sessionId, false);
          } else {
            setIsAudioLoading(false);
            setIsPlaying(false);
            setCardPlayingId(null);
            setCurrentParagraph(0);
            if (!singleOnly && autoPlayNextRef.current && activeStoryRef.current?.id === story.id) {
              const { next } = getAdjacentStories(story);
              if (next) {
                setAudioStatus(lang === 'bn' ? '⏭️ পরের গল্প শুরু হচ্ছে...' : '⏭️ Playing next story...');
                window.setTimeout(() => {
                  if (autoPlayNextRef.current) {
                    openStory(next);
                    playStoryNarration(next, 0);
                  }
                }, 900);
                return;
              }
            }
            setAudioStatus(
              lang === 'bn'
                ? (isDua ? '✅ দুআ/সূরা পাঠ সম্পন্ন হয়েছে' : '✅ গল্প সম্পন্ন হয়েছে')
                : '✅ Completed'
            );
          }
        };

        el.onerror = () => {
          if (playbackSessionRef.current !== sessionId) return;
          setIsAudioLoading(false);
          setIsPlaying(false);
          setCardPlayingId(null);
          setAudioStatus(lang === 'bn' ? 'অডিও বাজাতে সমস্যা হয়েছে' : 'Audio playback error');
        };

        await el.play();
        return;
      } catch (err) {
        console.warn("HTMLAudioElement playback error, falling back to speechSynthesis:", err);
      }
    }

    setIsAudioLoading(false);
    setAudioStatus(
      lang === 'bn'
        ? `🔊 ${isDua && effectiveStyle === 'child' ? 'শিশু কণ্ঠে পাঠ' : 'গল্প শুনছেন'} (${startIndex + 1}/${paragraphs.length})`
        : `🔊 Listening (${startIndex + 1}/${paragraphs.length})`
    );

    const cleanText = rawText
      .replace(/[-–—]/g, ' ')
      .replace(/:/g, ' ')
      .replace(/[()[\]{}۝]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.lang = segmentLang === 'ar' ? 'ar-SA' : lang === 'bn' ? 'bn-BD' : 'en-US';
        utterance.rate = speechRateRef.current * (isDua ? 0.88 : 0.92);

        const voices = window.speechSynthesis.getVoices() || [];
        if (segmentLang === 'ar') {
          const arVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ar'));
          if (arVoice) utterance.voice = arVoice;
          utterance.pitch = 1.28;
        } else if (lang === 'bn') {
          const bnVoices = voices.filter(
            (v) =>
              v.lang &&
              (v.lang.toLowerCase().startsWith('bn') ||
                v.lang.toLowerCase().includes('bengali') ||
                v.name.toLowerCase().includes('bangla') ||
                v.name.toLowerCase().includes('bengali'))
          );
          const childBaseVoice =
            bnVoices.find((v) =>
              /female|woman|nabanita|tanishaa|sara|tithi|mitra|google|bangladesh/i.test(v.name)
            ) || bnVoices[0];
          if (childBaseVoice) utterance.voice = childBaseVoice;
          utterance.pitch = 1.32;
        } else {
          const enVoices = voices.filter(
            (v) => v.lang && v.lang.toLowerCase().startsWith('en')
          );
          const childBaseVoice =
            enVoices.find((v) =>
              /ana|female|samantha|zira|ava|karen|victoria|google/i.test(v.name)
            ) || enVoices[0];
          if (childBaseVoice) utterance.voice = childBaseVoice;
          utterance.pitch = 1.30;
        }

        if (speechHeartbeatRef.current) window.clearInterval(speechHeartbeatRef.current);
        speechHeartbeatRef.current = window.setInterval(() => {
          if (
            window.speechSynthesis &&
            window.speechSynthesis.speaking &&
            !window.speechSynthesis.paused
          ) {
            window.speechSynthesis.pause();
            window.speechSynthesis.resume();
          }
        }, 7000);

        utterance.onstart = () => {
          if (playbackSessionRef.current !== sessionId) return;
          setIsAudioLoading(false);
          setIsPlaying(true);
        };

        utterance.onend = () => {
          if (speechHeartbeatRef.current) {
            window.clearInterval(speechHeartbeatRef.current);
            speechHeartbeatRef.current = null;
          }
          if (playbackSessionRef.current !== sessionId) return;
          if (!singleOnly && startIndex + 1 < paragraphs.length) {
            playNarrationSession(story, startIndex + 1, sessionId, false);
          } else {
            setIsAudioLoading(false);
            setIsPlaying(false);
            setCardPlayingId(null);
            setCurrentParagraph(0);
            if (!singleOnly && autoPlayNextRef.current && activeStoryRef.current?.id === story.id) {
              const { next } = getAdjacentStories(story);
              if (next) {
                setAudioStatus(lang === 'bn' ? '⏭️ পরের গল্প শুরু হচ্ছে...' : '⏭️ Playing next story...');
                window.setTimeout(() => {
                  if (autoPlayNextRef.current) {
                    openStory(next);
                    playStoryNarration(next, 0);
                  }
                }, 900);
                return;
              }
            }
            setAudioStatus(lang === 'bn' ? '✅ গল্প সম্পন্ন হয়েছে' : '✅ Story completed');
          }
        };

        utterance.onerror = () => {
          if (speechHeartbeatRef.current) {
            window.clearInterval(speechHeartbeatRef.current);
            speechHeartbeatRef.current = null;
          }
          if (playbackSessionRef.current !== sessionId) return;
          setIsAudioLoading(false);
          setIsPlaying(false);
          setCardPlayingId(null);
          setAudioStatus(lang === 'bn' ? 'অডিও বাজাতে সমস্যা হয়েছে' : 'Audio playback error');
        };

        window.speechSynthesis.speak(utterance);
        return;
      } catch (e) {
        console.warn("SpeechSynthesis error:", e);
      }
    }

    setIsAudioLoading(false);
    setIsPlaying(false);
    setCardPlayingId(null);
    setAudioStatus(lang === 'bn' ? 'অডিও সমর্থিত নয়' : 'Speech synthesis not supported');
  };

  const playStoryNarration = (story: Story, startIndex: number = 0, singleOnly: boolean = false) => {
    claimAudioOwner("story");
    stopSpeech(false);
    unlockAudioForMobile();
    const nextSession = playbackSessionRef.current + 1;
    playbackSessionRef.current = nextSession;
    setCardPlayingId(story.id);
    playNarrationSession(story, startIndex, nextSession, singleOnly);
  };

  const togglePlayFromCard = (story: Story, e: React.MouseEvent) => {
    e.stopPropagation();
    if (cardPlayingId === story.id && (isPlaying || isAudioLoading)) {
      stopSpeech(false);
      return;
    }
    playStoryNarration(story, 0, false);
  };

  const saveStoryAudioOffline = async (story: Story) => {
    if (isSavingOfflineAudio || isDownloadingAudio) return;
    const lang = languageRef.current;
    const gender: 'female' | 'male' = 'female';
    const paragraphs = lang === 'bn' ? story.contentBn : story.contentEn;
    if (paragraphs.length === 0) return;

    setIsSavingOfflineAudio(true);
    try {
      let lastMime = "audio/mpeg";
      for (let i = 0; i < paragraphs.length; i++) {
        setAudioStatus(
          lang === 'bn'
            ? `📥 অফলাইনে সেভ হচ্ছে (${i + 1}/${paragraphs.length})...`
            : `📥 Saving offline (${i + 1}/${paragraphs.length})...`
        );
        const segLang: 'bn' | 'en' | 'ar' = /[\u0600-\u06FF]/.test(paragraphs[i]) ? 'ar' : lang;
        const segStyle: 'adult' | 'child' = 'child';
        const result = await fetchParagraphAudioBlob(paragraphs[i], segLang, gender, undefined, segStyle);
        if (!result) {
          setAudioStatus(
            lang === 'bn'
              ? 'অফলাইনে সেভ করতে ইন্টারনেট সংযোগ প্রয়োজন'
              : 'Internet connection required to save audio offline'
          );
          return;
        }
        lastMime = result.mimeType;
        const cleanKey = `${segLang}:${gender}:${segStyle}:${paragraphs[i].trim()}`;
        if (!ttsCacheRef.current.has(cleanKey)) {
          ttsCacheRef.current.set(cleanKey, URL.createObjectURL(result.blob));
        }
      }

      await markStoryAudioSaved(story.id, lang, gender, paragraphs.length, lastMime);
      const updatedMap = await getSavedAudioMetaMap();
      setSavedAudioMap(updatedMap);
      setAudioStatus(
        lang === 'bn'
          ? '✅ অডিও অফলাইনের জন্য সেভ হয়েছে! এখন নেট ছাড়াই শোনা যাবে'
          : '✅ Audio saved offline! You can listen anytime without internet'
      );
    } finally {
      setIsSavingOfflineAudio(false);
    }
  };

  const downloadStoryAudioFile = async (story: Story) => {
    if (isDownloadingAudio || isSavingOfflineAudio) return;
    const lang = languageRef.current;
    const gender: 'female' | 'male' = 'female';
    const paragraphs = lang === 'bn' ? story.contentBn : story.contentEn;
    if (paragraphs.length === 0) return;

    setIsDownloadingAudio(true);
    try {
      const blobs: Blob[] = [];
      let lastMime = "audio/mpeg";
      for (let i = 0; i < paragraphs.length; i++) {
        setAudioStatus(
          lang === 'bn'
            ? `⬇️ অডিও ফাইল তৈরি হচ্ছে (${i + 1}/${paragraphs.length})...`
            : `⬇️ Preparing download (${i + 1}/${paragraphs.length})...`
        );
        const segLang: 'bn' | 'en' | 'ar' = /[\u0600-\u06FF]/.test(paragraphs[i]) ? 'ar' : lang;
        const segStyle: 'adult' | 'child' = 'child';
        const result = await fetchParagraphAudioBlob(paragraphs[i], segLang, gender, undefined, segStyle);
        if (!result) {
          setAudioStatus(
            lang === 'bn'
              ? 'প্রথমবার ডাউনলোডের জন্য ইন্টারনেট প্রয়োজন'
              : 'Internet needed to download unsaved audio'
          );
          return;
        }
        lastMime = result.mimeType;
        blobs.push(result.blob);
      }

      await markStoryAudioSaved(story.id, lang, gender, paragraphs.length, lastMime);
      const updatedMap = await getSavedAudioMetaMap();
      setSavedAudioMap(updatedMap);

      const { blob: finalBlob, ext } = await stitchAudioBlobsForDownload(blobs);
      const downloadUrl = URL.createObjectURL(finalBlob);
      const rawTitle = (lang === 'bn' ? story.titleBn : story.titleEn)
        .replace(/[\\/:*?"<>|]/g, "")
        .trim()
        .slice(0, 50) || story.id;

      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = `${rawTitle}.${ext}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 4000);

      setAudioStatus(
        lang === 'bn'
          ? `✅ অডিও ফাইল (.${ext}) ডাউনলোড হয়েছে এবং অফলাইনে সেভ হয়েছে`
          : `✅ Audio (.${ext}) downloaded and saved offline`
      );
    } catch {
      setAudioStatus(
        lang === 'bn' ? 'অডিও ডাউনলোড করা যায়নি' : 'Failed to download audio'
      );
    } finally {
      setIsDownloadingAudio(false);
    }
  };

  const totalVideoCount = generatedVideoStories.length + VIDEO_STORIES.length;

  const handleGenerateAiStory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiTopic.trim()) return;
    setIsGenerating(true);
    setAiError("");
    const wantVisuals = aiCategory === 'video' ? true : aiGenerateVisuals;
    const excludeTitles = [
      ...(aiCategory === 'video'
        ? [
            ...generatedVideoStories.map((v) => v.titleBn),
            ...VIDEO_STORIES.slice(0, 60).map((v) => v.titleBn),
          ]
        : stories
            .filter((s) => s.category === aiCategory)
            .slice(0, 80)
            .map((s) => s.titleBn)),
    ];
    try {
      const res = await fetch("/api/stories/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: aiTopic,
          category: aiCategory,
          language,
          generateVisuals: wantVisuals,
          excludeTitles,
        })
      });
      const data = await res.json();
      if (data.success && data.isVideoStory && data.videoStory) {
        const newVideo: VideoStory = data.videoStory;
        const nextVideoList = [
          newVideo,
          ...generatedVideoStories.filter((v) => v.id !== newVideo.id),
        ];
        setGeneratedVideoStories(nextVideoList);
        try {
          localStorage.setItem("noorani_generated_video_stories", JSON.stringify(nextVideoList));
        } catch (e) {}

        setLatestGeneratedVideoId(newVideo.id);
        setSelectedCategory("video");
        setSelectedSubTheme("all");
        setSearchQuery("");
        setCurrentPage(1);
        setShowAiModal(false);
        setAiTopic("");
        stopSpeech(false);
        setActiveStory(null);

        const nextGrandTotal = stories.length + nextVideoList.length + VIDEO_STORIES.length + quizzes.length;
        showRewardBanner(
          language === 'bn'
            ? `🎬 নতুন ভিডিও গল্প ও ভিজুয়াল তৈরি হয়েছে! মোট সংগ্রহ এখন ${nextGrandTotal}টি`
            : `🎬 New video story & visuals created! Total library: ${nextGrandTotal}`
        );
      } else if (data.success && data.story) {
        const newStory: Story = data.story;
        try {
          const saved = localStorage.getItem("noorani_generated_stories");
          const existingLocal: Story[] = saved ? JSON.parse(saved) : [];
          const updatedLocal = [newStory, ...existingLocal.filter((s) => s.id !== newStory.id)];
          localStorage.setItem("noorani_generated_stories", JSON.stringify(updatedLocal));
        } catch (e) {}

        const nextStories = [newStory, ...stories.filter((s) => s.id !== newStory.id)];
        setStories(nextStories);
        void saveCachedLibraryPayload(STORIES_CACHE_KEY, {
          stories: nextStories,
          prophetsList,
        });

        if (newStory.category) {
          setSelectedCategory(newStory.category);
          setSelectedSubTheme("all");
        }
        setSearchQuery("");
        setCurrentPage(1);
        setShowAiModal(false);
        setAiTopic("");
        stopSpeech(false);
        setSelectedQuizOption(null);
        setShowQuizResult(false);
        setAudioStatus("");
        if (window.location.hash === '#ai-story') {
          window.history.replaceState(
            { nooraniView: 'story', id: newStory.id },
            '',
            `#story-${encodeURIComponent(newStory.id)}`
          );
        } else {
          window.history.pushState(
            { nooraniView: 'story', id: newStory.id },
            '',
            `#story-${encodeURIComponent(newStory.id)}`
          );
        }
        setActiveStory(newStory);

        const nextGrandTotal = nextStories.length + totalVideoCount + quizzes.length;
        showRewardBanner(
          language === 'bn'
            ? `✨ নতুন গল্প${wantVisuals ? ' ও কার্টুন ভিজুয়াল' : ''} যুক্ত হয়েছে! মোট সংগ্রহ এখন ${nextGrandTotal}টি`
            : `✨ New story${wantVisuals ? ' & visuals' : ''} added! Total library: ${nextGrandTotal}`
        );
      } else {
        setAiError(data.error || (language === 'bn' ? 'গল্প তৈরি করা যায়নি, আবার চেষ্টা করুন।' : 'Failed to generate story. Please try again.'));
      }
    } catch (err: any) {
      setAiError(err.message || (language === 'bn' ? 'নেটওয়ার্ক ত্রুটি হয়েছে।' : 'Network error occurred.'));
    } finally {
      setIsGenerating(false);
    }
  };

  const [currentPage, setCurrentPage] = useState<number>(1);
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedSubTheme, selectedProphetId, searchQuery]);

  const storyNumberMap = React.useMemo(() => {
    const counters: Record<string, number> = {};
    const map = new Map<string, number>();
    for (const s of stories) {
      const cat = s.category || "other";
      counters[cat] = (counters[cat] || 0) + 1;
      map.set(s.id, counters[cat]);
    }
    return map;
  }, [stories]);

  const effectiveStories = React.useMemo(() => {
    const deletedSet = new Set(deletedStoryIds);
    return [...customAdminStories, ...stories]
      .filter((s) => !deletedSet.has(s.id))
      .map((s) => (editedStoriesMap[s.id] ? { ...s, ...editedStoriesMap[s.id] } : s));
  }, [customAdminStories, stories, deletedStoryIds, editedStoriesMap]);

  const filteredStories = effectiveStories.filter(story => {
    const matchesCat = 
      selectedCategory === "favorites" ? favorites.includes(story.id) :
      story.category === selectedCategory;

    const matchesProphet = 
      selectedCategory !== "prophets" || !selectedProphetId ? true :
      story.id.startsWith(selectedProphetId);

    const matchesSubTheme = 
      selectedSubTheme === "all" ? true :
      story.titleBn.toLowerCase().includes(selectedSubTheme.toLowerCase()) || story.summaryBn.toLowerCase().includes(selectedSubTheme.toLowerCase()) || story.referenceBn.toLowerCase().includes(selectedSubTheme.toLowerCase());

    const q = searchQuery.toLowerCase();
    const matchesSearch = !q || story.titleBn.toLowerCase().includes(q) || story.titleEn.toLowerCase().includes(q) || story.summaryBn.toLowerCase().includes(q) || story.summaryEn.toLowerCase().includes(q);
    
    return matchesCat && matchesProphet && matchesSubTheme && matchesSearch;
  });

  const ITEMS_PER_PAGE = 15;
  const totalPages = Math.ceil(filteredStories.length / ITEMS_PER_PAGE) || 1;
  const paginatedStories = filteredStories.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const showRewardBanner = (msg: string) => {
    setRewardToast(msg);
    window.setTimeout(() => {
      setRewardToast((prev) => (prev === msg ? "" : prev));
    }, 3200);
  };

  const addRewardStars = (amount: number) => {
    setRewardStars((prev) => {
      const next = prev + amount;
      try { localStorage.setItem("noorani_reward_stars", String(next)); } catch {}
      return next;
    });
  };

  const handleQuizCorrectReward = (quizId: string) => {
    if (correctQuizIds.includes(quizId)) return;
    const nextIds = [...correctQuizIds, quizId];
    setCorrectQuizIds(nextIds);
    try { localStorage.setItem("noorani_correct_quiz_ids", JSON.stringify(nextIds)); } catch {}
    addRewardStars(10);
    playChime();
    showRewardBanner(
      language === 'bn'
        ? '🎉 মাশাআল্লাহ! +১০টি তারা রিওয়ার্ড পেয়েছেন!'
        : '🎉 MashaAllah! You earned +10 Stars!'
    );
  };

  const pickChallengeQuiz = (excludeId?: string): QuizQuestion | null => {
    if (quizzes.length === 0) return null;
    const solvedSet = new Set(correctQuizIds);
    const unsolved = quizzes.filter((q) => !solvedSet.has(q.id) && q.id !== excludeId);
    const pool = unsolved.length > 0 ? unsolved : quizzes.filter((q) => q.id !== excludeId);
    if (pool.length === 0) return quizzes[0];
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const FREE_OPEN_COUNT = 15;

  const getRequiredQuizzesForPage = (pageNum: number): number => {
    if (pageNum <= 1) return 0; // প্রথম ১৫টি (#১–#১৫) সম্পূর্ণ ফ্রি
    const schedule = [0, 1, 3, 5, 7, 8]; // ১৬-৩০: ১, ৩১-৪৫: ৩, ৪৬-৬০: ৫, ৬১-৭৫: ৭, ৭৬-৯০: ৮
    if (pageNum - 1 < schedule.length) return schedule[pageNum - 1];
    return 8 + (pageNum - 6); // ৯১+: ৯, ১০, ১১... ক্রমান্বয়ে বাড়বে
  };

  const getBatchPageKey = (pageNum: number) => `${selectedCategory}:${selectedSubTheme}:${pageNum}`;

  const isStoryUnlocked = (story: Story, globalIndex: number): boolean => {
    if (selectedCategory === 'favorites' || story.category === 'prophets') return true;
    const pageNum = Math.floor(globalIndex / ITEMS_PER_PAGE) + 1;
    if (pageNum <= 1 || globalIndex < FREE_OPEN_COUNT) return true;
    if (unlockedStoryIds.includes(story.id)) return true;
    return unlockedPageKeys.includes(getBatchPageKey(pageNum));
  };

  const openLockedBatchModal = (pageNum: number, story?: Story) => {
    preloadQuizFeedbackAudio();
    const pKey = getBatchPageKey(pageNum);
    const rangeStart = (pageNum - 1) * ITEMS_PER_PAGE + 1;
    const rangeEnd = Math.min(filteredStories.length, pageNum * ITEMS_PER_PAGE);
    const requiredQuizzes = getRequiredQuizzesForPage(pageNum);
    setUnlockModalState({
      story,
      pageNumber: pageNum,
      pageKey: pKey,
      rangeStart,
      rangeEnd,
      requiredQuizzes,
      title: story
        ? (language === 'bn' ? story.titleBn : story.titleEn)
        : (language === 'bn'
            ? `#${rangeStart}–#${rangeEnd} নং গল্পের ১৫টি গল্প একসাথে খুলুন`
            : `Unlock stories #${rangeStart}–#${rangeEnd}`),
      quiz: pickChallengeQuiz(),
    });
  };

  const unlockBatchPageKey = (pKey: string, pageNum: number, requiredQuizzes: number) => {
    if (!unlockedPageKeys.includes(pKey)) {
      const nextPages = [...unlockedPageKeys, pKey];
      setUnlockedPageKeys(nextPages);
      try { localStorage.setItem("noorani_unlocked_page_keys", JSON.stringify(nextPages)); } catch {}
    }
    playChime();
    showRewardBanner(
      language === 'bn'
        ? `🎉 মাশাআল্লাহ! ${requiredQuizzes}টি কুইজ সম্পন্ন — পৃষ্ঠা ${pageNum}-এর ১৫টি গল্প আনলক হয়েছে!`
        : `🎉 MashaAllah! ${requiredQuizzes} quizzes done — Page ${pageNum} (15 stories) unlocked!`
    );
  };

  const handleBatchQuizSolved = (quizId: string) => {
    if (!correctQuizIds.includes(quizId)) {
      const nextIds = [...correctQuizIds, quizId];
      setCorrectQuizIds(nextIds);
      try { localStorage.setItem("noorani_correct_quiz_ids", JSON.stringify(nextIds)); } catch {}
    }
    if (!unlockModalState) return;
    const { pageKey, pageNumber, requiredQuizzes } = unlockModalState;
    const nextSolved = Math.min(requiredQuizzes, (pageQuizProgress[pageKey] || 0) + 1);
    const nextProgress = { ...pageQuizProgress, [pageKey]: nextSolved };
    setPageQuizProgress(nextProgress);
    try { localStorage.setItem("noorani_page_quiz_progress", JSON.stringify(nextProgress)); } catch {}

    if (nextSolved >= requiredQuizzes) {
      unlockBatchPageKey(pageKey, pageNumber, requiredQuizzes);
    } else {
      playChime();
      showRewardBanner(
        language === 'bn'
          ? `✨ সঠিক উত্তর! অগ্রগতি: ${nextSolved} / ${requiredQuizzes} টি কুইজ`
          : `✨ Correct! Progress: ${nextSolved} / ${requiredQuizzes} quizzes`
      );
    }
  };

  const handleSpendStarsToUnlockBatch = (cost: number) => {
    if (!unlockModalState || rewardStars < cost) return;
    const remaining = rewardStars - cost;
    setRewardStars(remaining);
    try { localStorage.setItem("noorani_reward_stars", String(remaining)); } catch {}
    const { pageKey, pageNumber, requiredQuizzes } = unlockModalState;
    const nextProgress = { ...pageQuizProgress, [pageKey]: requiredQuizzes };
    setPageQuizProgress(nextProgress);
    try { localStorage.setItem("noorani_page_quiz_progress", JSON.stringify(nextProgress)); } catch {}
    unlockBatchPageKey(pageKey, pageNumber, requiredQuizzes);
  };

  const handlePageNavigation = (targetPage: number) => {
    const clamped = Math.max(1, Math.min(targetPage, totalPages));
    setCurrentPage(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getCategoryLabel = (cat: string) => {
    switch(cat) {
      case 'quran': return language === 'bn' ? '📖 কুরআনের গল্প' : '📖 Quran Tales';
      case 'hadith': return language === 'bn' ? '🌟 সহিহ হাদিসের গল্প' : '🌟 Hadith Stories';
      case 'prophets': return language === 'bn' ? '👑 ২৫ জন নবীর জীবনী' : '👑 Biographies of 25 Prophets';
      case 'dua': return language === 'bn' ? '🤲 দুআ ও সূরা' : '🤲 Dua & Surah';
      case 'parents': return language === 'bn' ? '👨‍👩‍👧 পিতা-মাতার সাথে আচরণ' : '👨‍👩‍👧 Behavior with Parents';
      case 'friendsRelatives': return language === 'bn' ? '🤝 বন্ধু-বান্ধব ও আত্মীয়দের সঙ্গে আচরণ' : '🤝 Friends & Relatives';
      case 'goodFriends': return language === 'bn' ? '💡 কাকে বন্ধু বানাব' : '💡 Who to Befriend';
      case 'video': return language === 'bn' ? '🎬 ভিডিও গল্প' : '🎬 Video Stories';
      case 'quiz': return language === 'bn' ? '🏆 কুইজ খেলুন' : '🏆 Play Quiz';
      case 'wuduSalah': return language === 'bn' ? '🕌 ওজু ও নামাজ' : '🕌 Wudu & Salah';
      case 'asmaulHusna': return language === 'bn' ? '✨ আল্লাহর ৯৯টি নাম' : '✨ 99 Names of Allah';
      case 'badges': return language === 'bn' ? '🏅 ব্যাজ ও রিপোর্ট' : '🏅 Badges & Report';
      case 'favorites': return language === 'bn' ? '❤️ প্রিয় গল্পসমূহ' : '❤️ Favorites';
      default: return cat;
    }
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`min-h-screen font-sans transition-colors duration-300 relative overflow-x-hidden ${isBedtime ? 'bg-gradient-to-b from-slate-950 via-indigo-950/70 to-slate-900 text-slate-100' : 'bg-gradient-to-b from-sky-50 via-amber-50/60 to-emerald-50/80 text-slate-800'}`}
    >
      {/* Playful Kids Background Elements (Soft clouds, smiling crescent moon, gentle stars) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none opacity-45 dark:opacity-20">
        <div className="absolute top-16 right-10 text-amber-400 hidden sm:block animate-pulse">
          <Moon className="w-14 h-14 fill-amber-300/30" />
        </div>
        <div className="absolute top-36 left-8 text-sky-400/40 hidden md:block">
          <Cloud className="w-16 h-16 fill-sky-200/40" />
        </div>
        <div className="absolute top-80 right-20 text-emerald-400/30 hidden lg:block">
          <Cloud className="w-20 h-20 fill-emerald-100/30" />
        </div>
        <div className="absolute top-64 left-1/4 text-amber-400/60 animate-ping">
          <Star className="w-5 h-5 fill-amber-300" />
        </div>
        <div className="absolute bottom-48 right-1/4 text-teal-400/50 animate-pulse">
          <Sparkles className="w-6 h-6" />
        </div>
        <div className="absolute bottom-96 left-12 text-rose-300/40 hidden sm:block">
          <Flower2 className="w-9 h-9" />
        </div>
      </div>

      {/* Pull-Down to Refresh Indicator */}
      {(pullDistance > 8 || isRefreshing) && (
        <div
          className={`w-full flex items-center justify-center overflow-hidden bg-emerald-50/90 dark:bg-slate-900/90 border-b border-emerald-100 dark:border-slate-800 transition-all duration-150 ${isRefreshing ? 'h-12' : pullDistance >= PULL_THRESHOLD ? 'h-14' : 'h-10'}`}
        >
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
            <RotateCcw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : pullDistance >= PULL_THRESHOLD ? 'rotate-180 transition-transform' : 'transition-transform'}`} />
            <span>
              {isRefreshing
                ? (language === 'bn' ? 'রিফ্রেশ হচ্ছে...' : 'Refreshing...')
                : pullDistance >= PULL_THRESHOLD
                  ? (language === 'bn' ? 'রিফ্রেশ করতে ছেড়ে দিন' : 'Release to refresh')
                  : (language === 'bn' ? 'রিফ্রেশ করতে নিচে টানুন' : 'Pull down to refresh')}
            </span>
          </div>
        </div>
      )}
      
      {/* Top Navigation Header — Clean, Spacious & Mobile-First */}
      <header
        className={`sticky top-0 z-30 backdrop-blur-lg border-b transition-colors ${
          isBedtime
            ? 'bg-slate-900/95 border-slate-800 shadow-sm'
            : 'bg-white/95 border-emerald-100/90 shadow-xs'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Brand Logo & Title */}
          <button
            type="button"
            onClick={() => {
              stopSpeech(false);
              setActiveStory(null);
              setShowHeaderMenu(false);
              setSelectedCategory("quran");
              setSelectedProphetId(null);
              setSelectedSubTheme("all");
              if (window.location.hash !== '#main' && window.location.hash !== '#home') {
                window.history.pushState({ nooraniView: 'main' }, '', '#main');
              }
            }}
            className="flex items-center gap-2.5 cursor-pointer group min-w-0 text-left"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-emerald-400/80 bg-emerald-50 shadow-sm shrink-0 group-hover:scale-105 transition">
              <img
                src={muslimKidsLogo}
                alt="Muslim Kids Cartoon Logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="min-w-0 leading-tight">
              <h1 className="text-[15px] sm:text-lg font-black tracking-tight bg-gradient-to-r from-emerald-700 to-teal-600 dark:from-emerald-300 dark:to-teal-300 bg-clip-text text-transparent truncate">
                MUSLIM KIDS
              </h1>
              <p className={`text-[10px] font-bold hidden sm:block truncate ${isBedtime ? 'text-slate-400' : 'text-emerald-700/70'}`}>
                {language === 'bn' ? 'কুরআন ও সহিহ হাদিসের আলোকে' : 'Quran & Sahih Sunnah'}
              </p>
            </div>
          </button>

          {/* Right: Clean, Uniform Toolbar */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Live Reward Stars Counter */}
            <button
              type="button"
              onClick={() => {
                stopSpeech(false);
                setActiveStory(null);
                setShowHeaderMenu(false);
                handleCategoryChange('quiz');
              }}
              className={`h-9 inline-flex items-center gap-1.5 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-black border transition cursor-pointer whitespace-nowrap tabular-nums ${
                isBedtime
                  ? 'bg-amber-950/60 text-amber-200 border-amber-700/70 hover:bg-amber-900/60'
                  : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
              }`}
              title={language === 'bn' ? 'কুইজ খেলে আরও তারা অর্জন করুন' : 'Play quizzes to earn Stars'}
            >
              <Star className="w-4 h-4 fill-amber-400 text-amber-500 shrink-0" />
              <span>{rewardStars}</span>
            </button>

            {/* Desktop Controls (uniform h-9 spacing, zero clutter) */}
            <div className="hidden md:flex items-center gap-2">
              <PWAInstallButton language={language} />

              <button
                type="button"
                onClick={() => {
                  setLanguage(l => l === 'bn' ? 'en' : 'bn');
                  stopSpeech(false);
                }}
                className={`h-9 inline-flex items-center gap-1.5 px-3 rounded-xl border text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                  isBedtime
                    ? 'bg-slate-800 text-emerald-200 border-slate-700 hover:bg-slate-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-200'
                }`}
              >
                <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{language === 'bn' ? 'English' : 'বাংলা'}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsBedtime(!isBedtime)}
                className={`h-9 w-9 inline-flex items-center justify-center rounded-xl border transition cursor-pointer ${
                  isBedtime
                    ? 'bg-indigo-950/90 text-amber-300 border-indigo-700 hover:bg-indigo-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200'
                }`}
                aria-label={isBedtime ? "Switch to Light Mode" : "Switch to Night Mode"}
                title={isBedtime ? "Light Mode" : "Night Mode"}
              >
                {isBedtime ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowSettingsModal(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`h-9 inline-flex items-center gap-1.5 px-3 rounded-xl border text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                  isBedtime
                    ? 'bg-slate-800 text-slate-100 border-slate-700 hover:bg-slate-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-200'
                }`}
                aria-label={language === 'bn' ? 'সেটিংস' : 'Settings'}
                title={language === 'bn' ? 'সেটিংস' : 'Settings'}
              >
                <Settings className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{language === 'bn' ? 'সেটিংস' : 'Settings'}</span>
              </button>
            </div>

            {/* Mobile Direct Settings Button */}
            <button
              type="button"
              onClick={() => {
                setShowHeaderMenu(false);
                setShowSettingsModal(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`md:hidden h-9 w-9 inline-flex items-center justify-center rounded-xl border transition cursor-pointer ${
                isBedtime
                  ? 'bg-slate-800 text-slate-100 border-slate-700 hover:bg-slate-700'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700'
              }`}
              aria-label={language === 'bn' ? 'সেটিংস' : 'Settings'}
              title={language === 'bn' ? 'সেটিংস' : 'Settings'}
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Mobile Menu Toggle (keeps mobile header spotless) */}
            <button
              type="button"
              onClick={() => setShowHeaderMenu(v => !v)}
              className={`md:hidden h-9 w-9 inline-flex items-center justify-center rounded-xl border transition cursor-pointer ${
                showHeaderMenu
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : isBedtime
                    ? 'bg-slate-800 text-slate-100 border-slate-700 hover:bg-slate-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50'
              }`}
              aria-label={language === 'bn' ? 'মেনু' : 'Menu'}
              aria-expanded={showHeaderMenu}
            >
              {showHeaderMenu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Quick-Actions Dropdown Panel */}
        {showHeaderMenu && (
          <>
            <div
              className="fixed inset-0 z-20 md:hidden bg-slate-900/20 backdrop-blur-[1px]"
              onClick={() => setShowHeaderMenu(false)}
            />
            <div
              className={`md:hidden absolute right-3.5 top-full mt-2 w-60 rounded-2xl border shadow-2xl p-2 z-30 space-y-1 ${
                isBedtime
                  ? 'bg-slate-900 border-slate-700 text-slate-100'
                  : 'bg-white border-emerald-100 text-slate-800'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  setShowHeaderMenu(false);
                  setShowSettingsModal(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                  isBedtime ? 'hover:bg-slate-800' : 'hover:bg-emerald-50'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Settings className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{language === 'bn' ? 'অ্যাপ সেটিংস' : 'App Settings'}</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setLanguage(l => l === 'bn' ? 'en' : 'bn');
                  stopSpeech(false);
                  setShowHeaderMenu(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                  isBedtime ? 'hover:bg-slate-800' : 'hover:bg-emerald-50'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{language === 'bn' ? 'ভাষা পরিবর্তন' : 'Language'}</span>
                </span>
                <span className="text-xs font-black text-emerald-700 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-900/60 px-2 py-0.5 rounded-lg">
                  {language === 'bn' ? 'English' : 'বাংলা'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsBedtime(!isBedtime);
                  setShowHeaderMenu(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                  isBedtime ? 'hover:bg-slate-800' : 'hover:bg-amber-50'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {isBedtime ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
                  <span>{isBedtime ? (language === 'bn' ? 'দিনের আলো মোড' : 'Light Mode') : (language === 'bn' ? 'রাতের মোড' : 'Night Mode')}</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowHeaderMenu(false);
                  setShowPrivacyModal(true);
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                  isBedtime ? 'hover:bg-slate-800' : 'hover:bg-slate-100'
                }`}
              >
                <Shield className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{language === 'bn' ? 'গোপনীয়তা নীতি' : 'Privacy Policy'}</span>
              </button>

              <div className="pt-1 border-t border-slate-100 dark:border-slate-800 empty:hidden px-1">
                <PWAInstallButton language={language} />
              </div>
            </div>
          </>
        )}
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {showSettingsModal ? (
          <SettingsPage
            language={language}
            isBedtime={isBedtime}
            welcomeSoundEnabled={welcomeSoundEnabled}
            floatingCartoonsEnabled={floatingCartoonsEnabled}
            speechRate={speechRate}
            appFontSize={appFontSize}
            savedOfflineAudioCount={Object.keys(savedAudioMap).length}
            isAdmin={isAdminMode}
            adminEmail={adminEmail}
            adminToken={adminToken}
            categories={categories}
            onBack={() => setShowSettingsModal(false)}
            onToggleWelcomeSound={handleToggleWelcomeSound}
            onToggleFloatingCartoons={handleToggleFloatingCartoons}
            onChangeLanguage={(nextLang) => {
              setLanguage(nextLang);
              stopSpeech(false);
            }}
            onToggleBedtime={(nextBedtime) => setIsBedtime(nextBedtime)}
            onChangeSpeechRate={(rate) => setSpeechRate(rate)}
            onChangeAppFontSize={setAppFontSize}
            onClearOfflineAudio={async () => {
              await clearOfflineAudioCache();
              setSavedAudioMap({});
            }}
            onOpenPrivacyPolicy={() => setShowPrivacyModal(true)}
            onApkStatsUpdated={() => setApkStatsRefresh((n) => n + 1)}
            onAdminAuthenticated={(token, email) => {
              setAdminToken(token);
              setAdminEmail(email);
            }}
            onAdminLogout={handleAdminLogout}
            onChangeCategories={handleChangeCategories}
          />
        ) : activeStory ? (
          /* =================== STORY / BIOGRAPHY DETAIL VIEW =================== */
          <>
            {/* Full-Screen-Width Top Bar + Animated Hijab Girls & Books Banner */}
            <div className="w-screen relative left-1/2 -translate-x-1/2 -mt-8 mb-6 shadow-md">
              {/* Top Bar inside Story */}
              <div className="bg-gradient-to-r from-emerald-600 to-teal-700 px-4 sm:px-6 py-3 text-white flex items-center justify-between">
                <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
                  <button
                    onClick={closeStory}
                    className="flex items-center gap-2 text-sm font-bold bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl transition cursor-pointer"
                  >
                    ← {language === 'bn' ? 'তালিকায় ফিরে যান' : 'Back to List'}
                  </button>

                  <button
                    onClick={() => toggleFavorite(activeStory.id)}
                    className={`p-2.5 rounded-xl transition cursor-pointer ${favorites.includes(activeStory.id) ? 'bg-rose-500 text-white shadow-md' : 'bg-white/20 text-white hover:bg-white/30'}`}
                  >
                    <Heart className={`w-5 h-5 ${favorites.includes(activeStory.id) ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Animated 16:9 Pure-Scenery Visual Theater (Zero Prophets/Companions/Human Figures) */}
              <div className="bg-white dark:bg-slate-900">
                <StoryVisualStage
                  storyId={activeStory.id}
                  language={language}
                  scenes={buildStoryVisualScenes(activeStory, language)}
                  sceneIdx={cardPlayingId === activeStory.id ? currentParagraph : 0}
                  isPlaying={isPlaying && cardPlayingId === activeStory.id}
                  isLoadingAudio={isAudioLoading && cardPlayingId === activeStory.id}
                  moralBn={activeStory.moralBn}
                  moralEn={activeStory.moralEn}
                  referenceBn={activeStory.referenceBn}
                  referenceEn={activeStory.referenceEn}
                  isBedtime={isBedtime}
                  onTogglePlay={() => {
                    if (isPlaying && cardPlayingId === activeStory.id) {
                      stopSpeech(true);
                    } else {
                      playStoryNarration(
                        activeStory,
                        cardPlayingId === activeStory.id ? currentParagraph : 0
                      );
                    }
                  }}
                  onSelectScene={(idx) => playStoryNarration(activeStory, idx)}
                />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-emerald-100 dark:border-slate-800 overflow-hidden mb-12 transition-all">

            {/* Story / Biography Header */}
            <div className="relative bg-gradient-to-br from-emerald-50 via-teal-50/70 to-amber-50/50 dark:from-slate-800 dark:to-slate-900 px-3.5 py-3.5 sm:px-5 sm:py-4 text-center overflow-hidden border-b border-emerald-100 dark:border-slate-800">
              <div className="absolute top-2.5 left-3 text-emerald-400/25 pointer-events-none"><Flower2 className="w-5 h-5" /></div>
              <div className="absolute bottom-2.5 right-3 text-amber-400/25 pointer-events-none"><Star className="w-5 h-5" /></div>

              <div className="flex items-center justify-center flex-wrap gap-1.5 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-600 text-white shadow-xs tabular-nums">
                  #{storyNumberMap.get(activeStory.id) || 1}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 dark:bg-emerald-900/70 text-emerald-800 dark:text-emerald-200">
                  {getCategoryLabel(activeStory.category)}
                </span>
                {activeStory.prophetName && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-100 dark:bg-cyan-900/70 text-cyan-900 dark:text-cyan-200">
                    👑 {activeStory.prophetName}
                  </span>
                )}
                {isAdminMode && (
                  <div className="inline-flex items-center gap-1 ml-1">
                    <button
                      type="button"
                      onClick={() =>
                        setEditingStoryModal({
                          isNew: false,
                          initial: {
                            id: activeStory.id,
                            category: activeStory.category,
                            titleBn: activeStory.titleBn,
                            titleEn: activeStory.titleEn,
                            referenceBn: activeStory.referenceBn,
                            referenceEn: activeStory.referenceEn,
                            summaryBn: activeStory.summaryBn,
                            summaryEn: activeStory.summaryEn,
                            contentBn: activeStory.contentBn,
                            contentEn: activeStory.contentEn,
                            ageGroup: activeStory.ageGroup,
                          },
                        })
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-black cursor-pointer"
                    >
                      <Pencil className="w-3 h-3" />
                      <span>{language === 'bn' ? 'এডিট' : 'Edit'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteAdminStory(activeStory.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300 text-[11px] font-black cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>{language === 'bn' ? 'ডিলিট' : 'Delete'}</span>
                    </button>
                  </div>
                )}
              </div>

              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 dark:text-white mb-1.5 leading-snug">
                {language === 'bn' ? activeStory.titleBn : activeStory.titleEn}
              </h2>

              <p className="text-[11px] sm:text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-3 bg-white/80 dark:bg-emerald-950/60 inline-block px-3 py-1 rounded-lg border border-emerald-200/80 dark:border-emerald-800/70">
                📚 {language === 'bn' ? activeStory.referenceBn : activeStory.referenceEn}
              </p>

              {/* Compact Audio Controls Box */}
              <div className="bg-white/95 dark:bg-slate-800/95 px-3 py-2.5 rounded-xl shadow-sm max-w-lg mx-auto border border-emerald-200/80 dark:border-slate-700">
                {(audioStatus || (activeStory.category === 'dua' && activeStory.audioSourceBn)) && (
                  <div className="flex flex-wrap items-center justify-center gap-1.5 mb-2">
                    {audioStatus && (
                      <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 py-0.5 px-2 rounded-md">
                        {audioStatus}
                      </div>
                    )}
                    {activeStory.category === 'dua' && activeStory.audioSourceBn && (
                      <div className="text-[11px] font-bold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 py-0.5 px-2 rounded-md border border-teal-200/70 dark:border-teal-800/70">
                        🎧 {language === 'bn' ? activeStory.audioSourceBn : (activeStory.audioSourceEn || activeStory.audioSourceBn)}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-center gap-2">
                  {!isPlaying ? (
                    <button
                      onClick={() => playStoryNarration(activeStory, 0)}
                      className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-4 py-2 rounded-xl font-bold text-xs sm:text-sm shadow-sm shadow-emerald-500/25 transition active:scale-95 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      {language === 'bn' ? 'অডিও শুনুন' : 'Play Audio'}
                    </button>
                  ) : (
                    <button
                      onClick={() => stopSpeech(true)}
                      className="flex items-center gap-1.5 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white px-4 py-2 rounded-xl font-bold text-xs sm:text-sm shadow-sm shadow-rose-500/25 transition cursor-pointer"
                    >
                      <VolumeX className="w-4 h-4" />
                      {language === 'bn' ? 'অডিও থামান' : 'Stop'}
                    </button>
                  )}

                  {(() => {
                    const offlineKey = `${activeStory.id}:${language}:storyteller`;
                    const isSavedOffline = Boolean(savedAudioMap[offlineKey] || savedAudioMap[`${activeStory.id}:${language}:female`]);
                    return (
                      <button
                        onClick={() => saveStoryAudioOffline(activeStory)}
                        disabled={isSavingOfflineAudio}
                        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition shadow-xs cursor-pointer disabled:opacity-60 ${
                          isSavedOffline
                            ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700'
                            : 'bg-slate-100 dark:bg-slate-700 hover:bg-emerald-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600'
                        }`}
                      >
                        {isSavedOffline ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <HardDriveDownload className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        )}
                        <span>
                          {isSavingOfflineAudio
                            ? (language === 'bn' ? 'সেভ হচ্ছে...' : 'Saving...')
                            : isSavedOffline
                              ? (language === 'bn' ? 'অফলাইনে সেভ আছে' : 'Saved Offline')
                              : (language === 'bn' ? 'অফলাইনে সেভ করুন' : 'Save Offline')}
                        </span>
                      </button>
                    );
                  })()}

                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300">
                    <span>{language === 'bn' ? 'গতি:' : 'Speed:'}</span>
                    <select
                      value={speechRate}
                      onChange={(e) => {
                        const newRate = parseFloat(e.target.value);
                        setSpeechRate(newRate);
                        if (audioRef.current) audioRef.current.playbackRate = newRate;
                      }}
                      className="bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl px-2.5 py-1.5 text-xs font-bold focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                    >
                      <option value="0.75">0.75x</option>
                      <option value="0.9">0.9x</option>
                      <option value="1.0">1.0x</option>
                      <option value="1.1">1.1x</option>
                    </select>
                  </div>
                </div>

                {/* Compact Reader Comfort Row: Font Size A-/A+, Auto-Play Next, Sleep Timer */}
                <div className="flex flex-wrap items-center justify-center gap-2 mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-700/80 text-[11px] font-bold">
                  <div className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-700/80 rounded-lg px-1.5 py-0.5">
                    <button
                      type="button"
                      onClick={() => setStoryFontScale((v) => Math.max(0, v - 1))}
                      disabled={storyFontScale === 0}
                      className="px-1.5 py-0.5 rounded hover:bg-white dark:hover:bg-slate-600 disabled:opacity-35 cursor-pointer font-black"
                      title={language === 'bn' ? 'লেখা ছোট করুন' : 'Smaller text'}
                    >
                      A-
                    </button>
                    <button
                      type="button"
                      onClick={() => setStoryFontScale((v) => Math.min(3, v + 1))}
                      disabled={storyFontScale === 3}
                      className="px-1.5 py-0.5 rounded hover:bg-white dark:hover:bg-slate-600 disabled:opacity-35 cursor-pointer font-black"
                      title={language === 'bn' ? 'লেখা বড় করুন' : 'Larger text'}
                    >
                      A+
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAutoPlayNext((v) => !v)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border transition cursor-pointer ${
                      autoPlayNext
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-slate-100 dark:bg-slate-700/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600'
                    }`}
                  >
                    <Repeat className="w-3 h-3" />
                    <span>{language === 'bn' ? 'অটো-প্লে' : 'Auto-Next'}</span>
                  </button>

                  <div className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300">
                    <Timer className="w-3.5 h-3.5 text-emerald-600" />
                    <select
                      value={sleepTimerMinutes}
                      onChange={(e) => {
                        const mins = Number(e.target.value);
                        setSleepTimerMinutes(mins);
                        setSleepRemainingSec(mins > 0 ? mins * 60 : 0);
                      }}
                      className="bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1 text-[11px] font-bold cursor-pointer"
                      aria-label={language === 'bn' ? 'ঘুমের টাইমার' : 'Sleep Timer'}
                    >
                      <option value={0}>{language === 'bn' ? 'টাইমার বন্ধ' : 'Timer Off'}</option>
                      <option value={5}>{language === 'bn' ? '৫ মিনিট' : '5 min'}</option>
                      <option value={10}>{language === 'bn' ? '১০ মিনিট' : '10 min'}</option>
                      <option value={15}>{language === 'bn' ? '১৫ মিনিট' : '15 min'}</option>
                      <option value={20}>{language === 'bn' ? '২০ মিনিট' : '20 min'}</option>
                      <option value={30}>{language === 'bn' ? '৩০ মিনিট' : '30 min'}</option>
                    </select>
                    {sleepRemainingSec > 0 && (
                      <span className="text-[10px] font-black text-emerald-700 dark:text-emerald-300 tabular-nums">
                        {Math.floor(sleepRemainingSec / 60)}:{String(sleepRemainingSec % 60).padStart(2, '0')}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Content & Paragraphs */}
            <div className="p-6 md:p-12 max-w-4xl mx-auto space-y-6">
              <div className="bg-amber-50 dark:bg-amber-950/40 border-l-4 border-amber-500 p-5 rounded-r-2xl text-slate-700 dark:text-slate-300 italic shadow-sm">
                <p className="font-medium text-base md:text-lg text-justify">
                  "{language === 'bn' ? activeStory.summaryBn : activeStory.summaryEn}"
                </p>
              </div>

              <div
                className={`space-y-6 leading-relaxed text-slate-800 dark:text-slate-200 ${
                  storyFontScale === 0
                    ? 'text-sm sm:text-base'
                    : storyFontScale === 1
                      ? 'text-base sm:text-lg'
                      : storyFontScale === 2
                        ? 'text-lg sm:text-xl'
                        : 'text-xl sm:text-2xl'
                }`}
              >
                {(language === 'bn' ? activeStory.contentBn : activeStory.contentEn).map((paragraph, idx) => {
                  const isArabicPara = /[\u0600-\u06FF]/.test(paragraph);
                  return (
                    <div
                      key={idx}
                      className={`p-5 rounded-2xl transition duration-300 flex gap-4 items-start ${
                        currentParagraph === idx && isPlaying
                          ? 'bg-emerald-100/80 dark:bg-emerald-900/50 border-2 border-emerald-500 shadow-lg scale-[1.01]'
                          : isArabicPara
                            ? 'bg-gradient-to-br from-emerald-50 to-amber-50/60 dark:from-emerald-950/50 dark:to-slate-800 border-2 border-emerald-200 dark:border-emerald-700'
                            : 'bg-slate-50/50 dark:bg-slate-800/40 hover:bg-slate-100/80 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800'
                      }`}
                    >
                      <span className="flex-shrink-0 w-9 h-9 rounded-2xl bg-emerald-600 text-white font-black text-base flex items-center justify-center shadow-md">
                        {idx + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p
                          dir={isArabicPara ? "rtl" : undefined}
                          className={`mb-2 ${
                            isArabicPara
                              ? 'text-2xl sm:text-3xl leading-loose font-serif text-emerald-950 dark:text-emerald-100 text-right'
                              : 'text-justify'
                          }`}
                        >
                          {paragraph}
                        </p>
                        <button
                          onClick={() => playStoryNarration(activeStory, idx, isArabicPara)}
                          className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-lg w-fit cursor-pointer"
                        >
                          <Volume1 className="w-3.5 h-3.5" />
                          {isArabicPara
                            ? (language === 'bn'
                              ? (activeStory.audioUrl ? 'আসল তিলাওয়াত / দুআ শুনুন' : 'বিশুদ্ধ আরবি শুনুন')
                              : (activeStory.audioUrl ? 'Play Authentic Audio' : 'Play Arabic Audio'))
                            : (language === 'bn' ? 'এখান থেকে শুনুন' : 'Listen from here')}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Moral Takeaway Box (Single Line / Compact) */}
              <div className="mt-6 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center gap-3 shadow-sm">
                <Award className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <p className="text-slate-800 dark:text-slate-200 font-bold text-xs sm:text-sm">
                  <span className="text-emerald-700 dark:text-emerald-400 mr-2">{language === 'bn' ? '✨ প্রধান শিক্ষা:' : '✨ Moral:'}</span>
                  {language === 'bn' ? activeStory.moralBn : activeStory.moralEn}
                </p>
              </div>

              {/* In-app content reporting (Play Store Generative AI & Families compliance) */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <ReportContentButton
                  key={activeStory.id}
                  storyId={activeStory.id}
                  language={language}
                  isBedtime={isBedtime}
                />
                {activeStory.id.startsWith("gen-") && (
                  <p className="mt-3 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                    {language === 'bn'
                      ? 'AI তৈরি গল্প — মূল কুরআন বা সহীহ হাদিসের সাথে রেফারেন্স মিলিয়ে নিন।'
                      : 'AI-generated story — please verify exact references with an authentic source.'}
                  </p>
                )}
              </div>

              {/* Quiz Section (Compact) */}
              {activeStory.quiz && (
                <div className="mt-8 p-4 sm:p-6 rounded-2xl bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-700 shadow-md">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 mb-3">
                  <HelpCircle className="w-5 h-5" />
                  <h3 className="text-base sm:text-lg font-black">
                    {language === 'bn' ? 'মজার কুইজ • যাচাই করো' : 'Fun Quiz'}
                  </h3>
                </div>

                <p className="font-bold text-sm sm:text-base text-slate-800 dark:text-white mb-4">
                  {language === 'bn' ? activeStory.quiz.questionBn : activeStory.quiz.questionEn}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  {(language === 'bn' ? activeStory.quiz.optionsBn : activeStory.quiz.optionsEn).map((opt, oIdx) => {
                    const isSelected = selectedQuizOption === oIdx;
                    const isCorrect = oIdx === activeStory.quiz.correctIndex;
                    let btnStyle = "bg-slate-50 dark:bg-slate-700/80 hover:bg-emerald-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-600 cursor-pointer text-xs sm:text-sm";
                    if (showQuizResult) {
                      if (isCorrect) btnStyle = "bg-emerald-600 text-white font-bold border-emerald-600 shadow scale-[1.01] text-xs sm:text-sm";
                      else if (isSelected && !isCorrect) btnStyle = "bg-rose-600 text-white font-bold border-rose-600 text-xs sm:text-sm";
                    } else if (isSelected) {
                      btnStyle = "bg-teal-600 text-white font-bold border-teal-600 shadow text-xs sm:text-sm";
                    }

                    return (
                      <button
                        key={oIdx}
                        disabled={showQuizResult}
                        onClick={() => setSelectedQuizOption(oIdx)}
                        className={`p-3 rounded-xl text-left font-semibold transition flex items-center justify-between ${btnStyle}`}
                      >
                        <span>{opt}</span>
                        {showQuizResult && isCorrect && <CheckCircle className="w-4 h-4 text-white" />}
                      </button>
                    );
                  })}
                </div>

                {!showQuizResult ? (
                  <button
                    disabled={selectedQuizOption === null}
                    onClick={() => {
                      setShowQuizResult(true);
                      const isRight = selectedQuizOption === activeStory.quiz.correctIndex;
                      void playQuizFeedbackAudio(isRight ? 'correct' : 'wrong');
                      if (
                        isRight &&
                        !rewardedStoryQuizIds.includes(activeStory.id)
                      ) {
                        const nextList = [...rewardedStoryQuizIds, activeStory.id];
                        setRewardedStoryQuizIds(nextList);
                        try { localStorage.setItem("noorani_rewarded_story_quiz_ids", JSON.stringify(nextList)); } catch {}
                        addRewardStars(5);
                        playChime();
                        showRewardBanner(
                          language === 'bn'
                            ? '🎉 মাশাআল্লাহ! গল্পের কুইজে +৫টি তারা!'
                            : '🎉 MashaAllah! +5 Stars earned!'
                        );
                      }
                    }}
                    className={`px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white shadow transition ${selectedQuizOption === null ? 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 cursor-pointer shadow-emerald-500/30'}`}
                  >
                    {language === 'bn' ? 'উত্তর জমা দিন (Submit)' : 'Submit Answer'}
                  </button>
                ) : (
                  <div className={`p-4 rounded-xl border space-y-2 text-xs sm:text-sm ${
                    selectedQuizOption === activeStory.quiz.correctIndex
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800'
                      : 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800'
                  }`}>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className={`font-black ${
                          selectedQuizOption === activeStory.quiz.correctIndex
                            ? 'text-emerald-800 dark:text-emerald-300'
                            : 'text-rose-800 dark:text-rose-300'
                        }`}>
                          {selectedQuizOption === activeStory.quiz.correctIndex
                            ? (language === 'bn' ? '🎉 মাশাআল্লাহ! সঠিক উত্তর হয়েছে!' : '🎉 MashaAllah! Correct Answer!')
                            : (language === 'bn' ? '❌ কোনো চিন্তা নেই, ইনশাআল্লাহ আবার চেষ্টা করো!' : '❌ No worries, InshaAllah try again!')}
                        </p>
                        <p dir="rtl" className="font-serif text-base font-bold mt-0.5 text-slate-800 dark:text-slate-100">
                          {selectedQuizOption === activeStory.quiz.correctIndex
                            ? 'مَا شَاءَ اللَّهُ'
                            : 'لَا بَأْسَ، إِنْ شَاءَ اللَّهُ'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void playQuizFeedbackAudio(selectedQuizOption === activeStory.quiz.correctIndex ? 'correct' : 'wrong')}
                        className="p-2 rounded-lg bg-white/80 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 cursor-pointer shrink-0"
                        title={language === 'bn' ? 'আরবি অডিও শুনুন' : 'Replay Arabic audio'}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 font-medium">
                      {language === 'bn' ? activeStory.quiz.explanationBn : activeStory.quiz.explanationEn}
                    </p>
                    <button
                      onClick={() => { setSelectedQuizOption(null); setShowQuizResult(false); }}
                      className="mt-1 px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition shadow cursor-pointer"
                    >
                      {language === 'bn' ? 'পুনরায় কুইজ দিন' : 'Try Again'}
                    </button>
                  </div>
                )}
              </div>
              )}

              {/* Previous / Next Story Navigation Bar */}
              {(() => {
                const { prev, next } = getAdjacentStories(activeStory);
                if (!prev && !next) return null;
                return (
                  <div className="mt-6 pt-5 border-t border-emerald-100 dark:border-slate-800 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={!prev}
                      onClick={() => prev && openStory(prev)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-emerald-50 dark:hover:bg-slate-700 disabled:opacity-35 transition cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>{language === 'bn' ? 'আগের গল্প' : 'Previous'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={!next}
                      onClick={() => next && openStory(next)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm disabled:opacity-35 transition cursor-pointer"
                    >
                      <span>{language === 'bn' ? 'পরবর্তী গল্প' : 'Next Story'}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                );
              })()}

            </div>
          </div>
          </>
        ) : (
          /* =================== STORY CATALOG VIEW WITH COMPACT HERO & DROPDOWNS =================== */
          <div>
            {/* UNIFIED COMPACT HERO + CATEGORY / THEME / SEARCH BAR */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-slate-800 shadow-sm overflow-hidden mb-4">
              {/* Slim Top Banner Row (Full readable text, zero truncation) */}
              <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 text-white px-3 py-2.5 sm:px-4 sm:py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="text-sm sm:text-base font-black leading-snug">
                  {language === 'bn'
                    ? 'সোনামণিদের জন্য কোরআন ও সহীহ হাদিসের গল্প'
                    : 'Quran & Sahih Hadith Stories for Kids'}
                </h2>

                <div className="flex flex-wrap items-center justify-between sm:justify-end gap-1.5 shrink-0">
                  <button
                    onClick={openAiModal}
                    className="bg-white text-emerald-800 px-3 py-1.5 rounded-lg font-extrabold text-[11px] sm:text-xs shadow-xs hover:bg-emerald-50 transition inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>
                      {language === 'bn'
                        ? 'AI দিয়ে নতুন গল্প তৈরি করুন'
                        : 'Generate New Story with AI'}
                    </span>
                  </button>

                  <div
                    className="bg-emerald-900/55 backdrop-blur-sm px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-black text-emerald-50 border border-emerald-300/30 whitespace-nowrap tabular-nums"
                    title={
                      language === 'bn'
                        ? `গল্প/দুআ/নবী: ${Math.max(4373, stories.length)} + ভিডিও গল্প: ${Math.max(2000, totalVideoCount)} + কুইজ: ${Math.max(500, quizzes.length)}`
                        : `Stories/Duas/Prophets: ${Math.max(4373, stories.length)} + Video Stories: ${Math.max(2000, totalVideoCount)} + Quizzes: ${Math.max(500, quizzes.length)}`
                    }
                  >
                    📚 {language === 'bn' ? `মোট গল্প: ${Math.max(6873, stories.length + totalVideoCount + quizzes.length)}` : `Total Stories: ${Math.max(6873, stories.length + totalVideoCount + quizzes.length)}`}
                  </div>
                </div>
              </div>

              {/* Compact Controls Row: Category + Sub-Theme + Search */}
              <div
                className={`p-2 sm:p-2.5 grid gap-1.5 sm:gap-2 ${
                  selectedCategory === 'quran' || selectedCategory === 'hadith'
                    ? 'grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.9fr]'
                    : 'grid-cols-1 sm:grid-cols-[1.3fr_1fr]'
                }`}
              >
                {/* CATEGORY DROPDOWN */}
                <div className="relative min-w-0">
                  <select
                    aria-label={language === 'bn' ? 'ক্যাটাগরি নির্বাচন' : 'Select category'}
                    value={selectedCategory}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full pl-2.5 pr-7 py-1.5 sm:py-2 rounded-xl bg-emerald-50/60 dark:bg-slate-800 border border-emerald-200 dark:border-emerald-700 text-[11px] sm:text-xs font-black focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer appearance-none text-emerald-950 dark:text-emerald-200 truncate"
                  >
                    {categories
                      .filter((c) => !c.hidden)
                      .map((cat) => {
                        let countSuffix = "";
                        if (cat.id === "quran") countSuffix = ` (${Math.max(2000, effectiveStories.filter(s => s.category === 'quran').length)})`;
                        else if (cat.id === "hadith") countSuffix = ` (${Math.max(2000, effectiveStories.filter(s => s.category === 'hadith').length)})`;
                        else if (cat.id === "video") countSuffix = ` (${Math.max(2000, totalVideoCount)})`;
                        else if (cat.id === "prophets") countSuffix = ` (${effectiveStories.filter(s => s.category === 'prophets').length || 25})`;
                        else if (cat.id === "dua") countSuffix = ` (${effectiveStories.filter(s => s.category === 'dua').length})`;
                        else if (cat.id === "parents") countSuffix = ` (${effectiveStories.filter(s => s.category === 'parents').length})`;
                        else if (cat.id === "friendsRelatives") countSuffix = ` (${effectiveStories.filter(s => s.category === 'friendsRelatives').length})`;
                        else if (cat.id === "goodFriends") countSuffix = ` (${effectiveStories.filter(s => s.category === 'goodFriends').length})`;
                        else if (cat.id === "quiz") countSuffix = ` (${quizzes.length})`;
                        else if (cat.id === "favorites") countSuffix = ` (${favorites.length})`;
                        return (
                          <option key={cat.id} value={cat.id}>
                            {`${cat.icon} ${language === 'bn' ? cat.labelBn : cat.labelEn}${countSuffix}`}
                          </option>
                        );
                      })}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-emerald-600 pointer-events-none" />
                </div>

                {/* SUB-THEME DROPDOWN FOR QURAN OR HADITH */}
                {(selectedCategory === 'quran' || selectedCategory === 'hadith') && (
                  <div className="relative min-w-0">
                    <select
                      aria-label={language === 'bn' ? 'বিষয়বস্তু নির্বাচন' : 'Select theme'}
                      value={selectedSubTheme}
                      onChange={(e) => handleSubThemeChange(e.target.value)}
                      className="w-full pl-2.5 pr-7 py-1.5 sm:py-2 rounded-xl bg-teal-50/60 dark:bg-slate-800 border border-teal-200 dark:border-teal-700 text-[11px] sm:text-xs font-black focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer appearance-none text-teal-950 dark:text-teal-200 truncate"
                    >
                      <option value="all">{language === 'bn' ? '🎯 সকল বিষয়' : '🎯 All Themes'}</option>
                      {selectedCategory === 'quran' ? (
                        <>
                          <option value="বনি ইসরাইল">{language === 'bn' ? 'বনি ইসরাইল ও ঐতিহাসিক ঘটনা' : 'Bani Israel History'}</option>
                          <option value="কাহাফ">{language === 'bn' ? 'আসহাবে কাহাফ ও গুহা' : 'Ashab al-Kahf'}</option>
                          <option value="মূসা">{language === 'bn' ? 'হযরত মূসা ও খিজির (আ.)' : 'Musa & Khidr'}</option>
                          <option value="লোকমান">{language === 'bn' ? 'লোকমান হাকিমের উপদেশ' : 'Luqman Wisdom'}</option>
                          <option value="অহংকার">{language === 'bn' ? 'অহংকার ও পরিণাম (কারূন)' : 'Arrogance & Consequences'}</option>
                          <option value="ইউনুস">{language === 'bn' ? 'ইউনুস (আ.) ও মাছের পেট' : 'Yunus & Fish'}</option>
                          <option value="আইয়ুব">{language === 'bn' ? 'আইয়ুব (আ.) ও চরম ধৈর্য' : 'Aiyub & Patience'}</option>
                          <option value="ইব্রাহিম">{language === 'bn' ? 'ইব্রাহিম (আ.) ও মোজেজা' : 'Ibrahim Miracles'}</option>
                          <option value="হস্তী">{language === 'bn' ? 'হস্তীবাহিনী ও আবাবিল পাখি' : 'Elephant Army'}</option>
                        </>
                      ) : (
                        <>
                          <option value="ব্যবসায়">{language === 'bn' ? 'ব্যবসা ও সততা (ওজন ও মাপ)' : 'Business & Honesty'}</option>
                          <option value="মিথ্যা">{language === 'bn' ? 'মিথ্যা বর্জন ও সত্যবাদিতা' : 'Truthfulness'}</option>
                          <option value="পিতা">{language === 'bn' ? 'পিতা-মাতার সেবা ও অধিকার' : 'Parents & Family'}</option>
                          <option value="প্রতিবেশী">{language === 'bn' ? 'প্রতিবেশীর হক ও ব্যবহার' : 'Neighbors & Manners'}</option>
                          <option value="সালাত">{language === 'bn' ? 'সালাত ও ইবাদত' : 'Salah & Worship'}</option>
                          <option value="রাগ">{language === 'bn' ? 'রাগ সংবরণ ও ধৈর্য' : 'Patience & Anger Control'}</option>
                          <option value="সদকা">{language === 'bn' ? 'দানশীলতা ও সদকা' : 'Charity & Sadaqah'}</option>
                          <option value="আমানত">{language === 'bn' ? 'আমানত রক্ষা ও খেয়ানত বর্জন' : 'Trusts & Honesty'}</option>
                          <option value="হিংসা">{language === 'bn' ? 'হিংসা ও পরনিন্দা বর্জন' : 'Avoiding Envy'}</option>
                          <option value="হালাল">{language === 'bn' ? 'হালাল রিজিক ও উপার্জন' : 'Halal Provisions'}</option>
                          <option value="সময়">{language === 'bn' ? 'সময় ও সুস্বাস্থ্যের কদর' : 'Valuing Time'}</option>
                        </>
                      )}
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-teal-600 pointer-events-none" />
                  </div>
                )}

                {/* COMPACT SEARCH INPUT */}
                <div
                  className={`relative min-w-0 ${
                    selectedCategory === 'quran' || selectedCategory === 'hadith'
                      ? 'col-span-2 lg:col-span-1'
                      : ''
                  }`}
                >
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                  <input
                    type="text"
                    placeholder={language === 'bn' ? 'গল্প খুঁজুন...' : 'Search stories...'}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 sm:py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] sm:text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>

            {/* IF 25 PROPHETS CATEGORY IS SELECTED -> SHOW THE 25 PROPHETS LIST (TAPPING OPENS THEIR BIOGRAPHY PAGE) */}
            {selectedCategory === 'prophets' && (
              <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-emerald-100 dark:border-slate-800 mb-8 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-emerald-600 text-white rounded-2xl shadow">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black">
                      {language === 'bn' ? '২৫ জন নবীর তালিকা (নবীর নামে ট্যাপ করুন)' : 'List of 25 Prophets (Tap a Prophet)'}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {language === 'bn' ? 'বাচ্চাদের উপযোগী প্রামাণিক নবী জীবনী পড়তে যেকোনো নামের উপর ট্যাপ করুন' : 'Tap any prophet name to read their kid-friendly biography'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {prophetsList.map((prophet, pIdx) => {
                    const matchedStory = getProphetStory(prophet);
                    const prophetNum = storyNumberMap.get(matchedStory.id) || (pIdx + 1);
                    return (
                      <button
                        key={prophet.id}
                        type="button"
                        onClick={() => openStory(matchedStory)}
                        className="p-4 rounded-2xl text-sm font-bold text-center transition shadow-sm cursor-pointer border bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-slate-800 dark:to-slate-800/80 text-slate-800 dark:text-slate-100 border-emerald-200 dark:border-slate-700 hover:scale-105 hover:bg-emerald-600 hover:text-white flex flex-col items-center gap-1"
                      >
                        <span className="text-[11px] font-black px-2 py-0.5 rounded-md bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 tabular-nums">
                          #{prophetNum}
                        </span>
                        <span>{language === 'bn' ? prophet.nameBn : prophet.nameEn}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* QUIZ CATEGORY VIEW (500 Aqidah & Amal Quizzes + Reward Stars) */}
            {selectedCategory === 'quiz' && (
              <QuizCatalog
                quizzes={quizzes}
                language={language}
                searchQuery={searchQuery}
                rewardStars={rewardStars}
                correctQuizIds={correctQuizIds}
                isBedtime={isBedtime}
                onQuizCorrect={handleQuizCorrectReward}
              />
            )}

            {/* VIDEO STORIES CATEGORY VIEW (16:9 Animated Visual Story Theater) */}
            {selectedCategory === 'video' && (
              <VideoStoryCatalog
                language={language}
                searchQuery={searchQuery}
                isBedtime={isBedtime}
                voiceGender={voiceGender}
                speechRate={speechRate}
                extraVideos={generatedVideoStories}
                initialActiveVideoId={latestGeneratedVideoId}
                isAdminMode={isAdminMode}
                fetchAudioUrl={fetchParagraphAudioUrl}
                onStartPlayback={() => {
                  welcomePlayedRef.current = true;
                  stopWelcomeAudio();
                  stopSpeech(false);
                }}
              />
            )}

            {/* WUDU & SALAH GUIDE (BASED ON QURAN & SAHIH SUNNAH) */}
            {selectedCategory === 'wuduSalah' && (
              <WuduSalahGuide
                language={language}
                isBedtime={isBedtime}
                isAdminMode={isAdminMode}
                completedStepIds={completedWuduSalahIds}
                onToggleStepCompleted={(stepId) => {
                  setCompletedWuduSalahIds((prev) => {
                    const next = prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId];
                    try { localStorage.setItem("noorani_wudu_salah_done", JSON.stringify(next)); } catch {}
                    return next;
                  });
                }}
                fetchAudioUrl={fetchParagraphAudioUrl}
              />
            )}

            {/* 99 NAMES OF ALLAH (ASMAUL HUSNA) */}
            {selectedCategory === 'asmaulHusna' && (
              <AsmaulHusnaCatalog
                language={language}
                isBedtime={isBedtime}
                isAdminMode={isAdminMode}
                memorizedNumbers={memorizedNameNums}
                onToggleMemorized={(num) => {
                  setMemorizedNameNums((prev) => {
                    const next = prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num];
                    try { localStorage.setItem("noorani_asmaul_husna_done", JSON.stringify(next)); } catch {}
                    return next;
                  });
                }}
                fetchAudioUrl={fetchParagraphAudioUrl}
              />
            )}

            {/* BADGES & PARENT PROGRESS REPORT */}
            {selectedCategory === 'badges' && (
              <BadgesProgressView
                language={language}
                isBedtime={isBedtime}
                isAdminMode={isAdminMode}
                rewardStars={rewardStars}
                streakDays={streakMeta.days}
                totalStoriesRead={readStoryIds.length}
                todayStoriesRead={todayReadMeta.date === getLocalDateKey() ? todayReadMeta.count : 0}
                quizzesSolved={correctQuizIds.length}
                savedOfflineAudioCount={Object.keys(savedAudioMap).length}
                memorizedNamesCount={memorizedNameNums.length}
                completedWuduSalahCount={completedWuduSalahIds.length}
                prophetsReadCount={readStoryIds.filter((id) => id.startsWith("prophet-")).length}
                lastReadDate={streakMeta.lastDate}
              />
            )}

            {/* Stories Grid (for Quran, Hadith, Dua, Favorites) */}
            {selectedCategory !== 'prophets' && selectedCategory !== 'quiz' && selectedCategory !== 'video' && selectedCategory !== 'wuduSalah' && selectedCategory !== 'asmaulHusna' && selectedCategory !== 'badges' && (
              <div>
                <div className="mb-5 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-emerald-200/80 dark:border-slate-800 shadow-xs px-4 py-3 flex flex-wrap items-center justify-between gap-2.5 text-xs sm:text-sm font-extrabold text-emerald-800 dark:text-emerald-300 tabular-nums">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 inline-flex items-center justify-center shrink-0">
                      ✨
                    </span>
                    <span>
                      {language === 'bn'
                        ? `এই ক্যাটাগরিতে মোট গল্পের সংখ্যা ${filteredStories.length} টি`
                        : `Total stories in this category: ${filteredStories.length}`}
                    </span>
                  </div>
                  {isAdminMode && (
                    <button
                      type="button"
                      onClick={() => {
                        const allowedCat: EditableStoryPayload["category"] =
                          selectedCategory === "hadith" ||
                          selectedCategory === "prophets" ||
                          selectedCategory === "dua" ||
                          selectedCategory === "parents" ||
                          selectedCategory === "friendsRelatives" ||
                          selectedCategory === "goodFriends"
                            ? selectedCategory
                            : "quran";
                        setEditingStoryModal({
                          isNew: true,
                          initial: {
                            id: "",
                            category: allowedCat,
                            titleBn: "",
                            titleEn: "",
                            referenceBn: "",
                            referenceEn: "",
                            summaryBn: "",
                            summaryEn: "",
                            contentBn: [],
                            contentEn: [],
                            ageGroup: "4–12",
                          },
                        });
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{language === 'bn' ? 'নতুন গল্প যোগ করুন' : 'Add Story'}</span>
                    </button>
                  )}
                </div>

              {filteredStories.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
                  <Book className="w-16 h-16 text-emerald-400 mx-auto mb-4 animate-bounce" />
                  <h3 className="text-xl font-bold mb-2">
                    {language === 'bn' ? 'কোনো গল্প পাওয়া যায়নি' : 'No stories found'}
                  </h3>
                  <p className="text-sm text-slate-500 mb-6">
                    {language === 'bn' ? 'অন্য ক্যাটাগরি নির্বাচন করো অথবা AI দিয়ে নতুন গল্প তৈরি করো।' : 'Try another category or generate with AI.'}
                  </p>
                  <button
                    onClick={openAiModal}
                    className="px-7 py-3 rounded-2xl bg-emerald-600 text-white font-bold text-sm shadow-lg hover:bg-emerald-700 transition cursor-pointer"
                  >
                    {language === 'bn' ? 'নতুন গল্প তৈরি করুন' : 'Generate New Story'}
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {paginatedStories.map((story, sIdx) => {
                      const globalIndex = (currentPage - 1) * ITEMS_PER_PAGE + sIdx;
                      const storyPageNum = Math.floor(globalIndex / ITEMS_PER_PAGE) + 1;
                      const reqQuizzes = getRequiredQuizzesForPage(storyPageNum);
                      const solvedQuizzes = pageQuizProgress[getBatchPageKey(storyPageNum)] || 0;
                      const unlocked = isStoryUnlocked(story, globalIndex);
                      const isFav = favorites.includes(story.id);
                      const isCardActive = cardPlayingId === story.id && (isPlaying || isAudioLoading);
                      const hasOfflineAudio = Boolean(
                        savedAudioMap[`${story.id}:${language}:storyteller`] ||
                        savedAudioMap[`${story.id}:${language}:female`] ||
                        savedAudioMap[`${story.id}:${language}:male`]
                      );
                      const activeParaIdx = isCardActive ? currentParagraph : 0;
                      const storyVisual = getStorySceneryHeader(story, language, activeParaIdx);
                      const activeCardSubtitle =
                        isCardActive
                          ? ((language === 'bn' ? story.contentBn : story.contentEn)[activeParaIdx] || '')
                          : '';
                      const totalParaCount = (language === 'bn' ? story.contentBn : story.contentEn).length || 1;
                      return (
                        <div
                          key={story.id}
                          onClick={() => {
                            if (!unlocked) {
                              openLockedBatchModal(storyPageNum, story);
                            } else {
                              openStory(story);
                            }
                          }}
                          className={`group bg-white dark:bg-slate-900 rounded-3xl border-2 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col cursor-pointer transform hover:-translate-y-1.5 ${
                            isCardActive
                              ? 'border-emerald-500 ring-2 ring-emerald-400/50'
                              : !unlocked
                                ? 'border-amber-300/90 dark:border-amber-700/70'
                                : 'border-emerald-100/90 dark:border-slate-800'
                          }`}
                        >
                          {/* 16:9 Pure-Scenery Animated Story Visual Header */}
                          <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                            <img
                              src={storyVisual.img}
                              alt={language === 'bn' ? story.titleBn : story.titleEn}
                              referrerPolicy="no-referrer"
                              className={`w-full h-full object-cover object-center transition-transform duration-500 ${
                                isCardActive
                                  ? getCameraClass(storyVisual.camera)
                                  : unlocked
                                    ? 'animate-banner-float group-hover:scale-105'
                                    : 'brightness-75'
                              }`}
                            />
                            {unlocked && <SceneAtmosphereOverlay fx={storyVisual.fx} />}
                            {!unlocked && (
                              <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-[1px] flex flex-col items-center justify-center text-white p-3 text-center">
                                <span className="p-2.5 rounded-full shadow-lg mb-1.5 bg-amber-500">
                                  <Lock className="w-5 h-5" />
                                </span>
                                <span className="text-xs font-black bg-slate-900/85 px-3 py-1 rounded-full border border-amber-400/50">
                                  {language === 'bn'
                                    ? `#${globalIndex + 1} • ${reqQuizzes}টি কুইজ খেলে খুলুন`
                                    : `#${globalIndex + 1} • ${reqQuizzes} ${reqQuizzes === 1 ? 'Quiz' : 'Quizzes'} to Unlock`}
                                </span>
                              </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/15 pointer-events-none" />

                            {/* Top Controls */}
                            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5 min-w-0">
                                <span className="px-2.5 py-1 rounded-xl text-xs font-black bg-emerald-600 text-white shadow-md tabular-nums shrink-0">
                                  #{storyNumberMap.get(story.id) || (globalIndex + 1)}
                                </span>
                                <span className="px-2.5 py-1 rounded-xl text-xs font-black bg-white/95 dark:bg-slate-900/95 text-emerald-800 dark:text-emerald-300 shadow-md backdrop-blur-sm truncate">
                                  {getCategoryLabel(story.category)}
                                </span>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                {hasOfflineAudio && (
                                  <span
                                    className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-600 text-white shadow-sm"
                                    title={language === 'bn' ? 'অফলাইনে অডিও সংরক্ষিত' : 'Offline Audio Saved'}
                                  >
                                    ✓ {language === 'bn' ? 'অফলাইন' : 'Offline'}
                                  </span>
                                )}
                                <button
                                  onClick={(e) => toggleFavorite(story.id, e)}
                                  className={`p-2 rounded-full transition cursor-pointer ${isFav ? 'bg-rose-500 text-white shadow-md' : 'bg-white/90 dark:bg-slate-800 text-slate-400 hover:text-rose-500 shadow-sm'}`}
                                >
                                  <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                                </button>
                              </div>
                            </div>

                            {/* Center Visual Play Button (Play directly inside card like Video Stories) */}
                            {unlocked && !isCardActive && (
                              <button
                                type="button"
                                onClick={(e) => togglePlayFromCard(story, e)}
                                aria-label={language === 'bn' ? 'ভিজ্যুয়াল ও অডিও চালান' : 'Play story visual'}
                                className="absolute inset-0 flex items-center justify-center pointer-events-auto cursor-pointer"
                              >
                                <span className="w-11 h-11 rounded-full bg-emerald-600/95 group-hover:bg-emerald-500 text-white shadow-lg flex items-center justify-center transition-transform group-hover:scale-110">
                                  <Play className="w-5 h-5 fill-current ml-0.5" />
                                </span>
                              </button>
                            )}

                            {/* Live Synchronized Subtitle or Age/Scene Count at bottom */}
                            {isCardActive && activeCardSubtitle ? (
                              <div className="absolute bottom-2.5 left-3 right-3 text-center pointer-events-none">
                                <div className="inline-block max-w-full px-3 py-1.5 rounded-xl bg-black/70 backdrop-blur-sm text-white text-[11px] font-bold leading-snug line-clamp-2 shadow-lg">
                                  <span className="text-emerald-300 mr-1.5 tabular-nums">
                                    ({activeParaIdx + 1}/{totalParaCount})
                                  </span>
                                  {activeCardSubtitle}
                                </div>
                              </div>
                            ) : (
                              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-[11px] font-bold pointer-events-none">
                                <span className="bg-black/55 backdrop-blur-sm px-2.5 py-1 rounded-lg tabular-nums">
                                  {language === 'bn' ? `${totalParaCount}টি দৃশ্য ও পাঠ` : `${totalParaCount} Scenes`}
                                </span>
                                <span className="bg-amber-500/95 px-2.5 py-1 rounded-lg shadow-sm text-slate-900 font-extrabold">
                                  {story.ageGroup}
                                </span>
                              </div>
                            )}
                          </div>

                          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 truncate">
                                  📚 {language === 'bn' ? story.referenceBn : story.referenceEn}
                                </p>
                                <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[11px] font-black tabular-nums shrink-0">
                                  #{storyNumberMap.get(story.id) || (globalIndex + 1)}
                                </span>
                              </div>
                              <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-emerald-600 transition line-clamp-2">
                                {language === 'bn' ? story.titleBn : story.titleEn}
                              </h3>
                              {isAdminMode && (
                                <div className="flex items-center gap-1.5 mt-2">
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setEditingStoryModal({
                                        isNew: false,
                                        initial: {
                                          id: story.id,
                                          category: story.category,
                                          titleBn: story.titleBn,
                                          titleEn: story.titleEn,
                                          referenceBn: story.referenceBn,
                                          referenceEn: story.referenceEn,
                                          summaryBn: story.summaryBn,
                                          summaryEn: story.summaryEn,
                                          contentBn: story.contentBn,
                                          contentEn: story.contentEn,
                                          ageGroup: story.ageGroup,
                                        },
                                      });
                                    }}
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 border border-amber-300 dark:border-amber-700 text-[11px] font-black cursor-pointer"
                                  >
                                    <Pencil className="w-3 h-3" />
                                    <span>{language === 'bn' ? 'এডিট' : 'Edit'}</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDeleteAdminStory(story.id);
                                    }}
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-200 border border-rose-300 dark:border-rose-700 text-[11px] font-black cursor-pointer"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                    <span>{language === 'bn' ? 'ডিলিট' : 'Delete'}</span>
                                  </button>
                                </div>
                              )}
                              {story.category === 'dua' && story.arabicText && (
                                <p
                                  dir="rtl"
                                  className="mt-2 px-3 py-2 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-serif text-base leading-loose text-right line-clamp-2 border border-emerald-100 dark:border-emerald-800"
                                >
                                  {story.arabicText}
                                </p>
                              )}
                            </div>

                            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                              {!unlocked ? (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openLockedBatchModal(storyPageNum, story);
                                  }}
                                  className="flex items-center gap-1.5 text-xs font-black px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white transition cursor-pointer shadow-sm"
                                >
                                  <Lock className="w-3.5 h-3.5" />
                                  <span>{language === 'bn' ? 'কুইজ খেলে খুলুন' : 'Play Quiz to Unlock'}</span>
                                </button>
                              ) : story.category === 'dua' ? (
                                <button
                                  onClick={(e) => togglePlayFromCard(story, e)}
                                  className={`flex items-center gap-1.5 text-xs font-black px-3.5 py-2 rounded-xl transition cursor-pointer shadow-sm ${
                                    isCardActive
                                      ? 'bg-rose-600 text-white animate-pulse'
                                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                                  }`}
                                >
                                  {isCardActive ? (
                                    <>
                                      <Pause className="w-3.5 h-3.5" />
                                      <span>{isAudioLoading ? (language === 'bn' ? 'লোড হচ্ছে...' : 'Loading...') : (language === 'bn' ? 'থামান' : 'Stop')}</span>
                                    </>
                                  ) : (
                                    <>
                                      <Play className="w-3.5 h-3.5 fill-current" />
                                      <span>{language === 'bn' ? (story.audioUrl ? 'তিলাওয়াত শুনুন' : 'অডিও শুনুন') : 'Play Audio'}</span>
                                    </>
                                  )}
                                </button>
                              ) : (
                                <button
                                  onClick={(e) => togglePlayFromCard(story, e)}
                                  className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl transition cursor-pointer ${
                                    isCardActive
                                      ? 'bg-rose-600 text-white animate-pulse'
                                      : 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100'
                                  }`}
                                >
                                  {isCardActive ? <Pause className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-600" />}
                                  {isCardActive
                                    ? (isAudioLoading ? (language === 'bn' ? 'লোড হচ্ছে...' : 'Loading...') : (language === 'bn' ? 'থামান' : 'Stop'))
                                    : (language === 'bn' ? 'অডিও শুনুন' : 'Play Audio')}
                                </button>
                              )}
                              <span className={`flex items-center gap-1 text-xs sm:text-sm font-bold group-hover:translate-x-1 transition tabular-nums ${!unlocked ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                                {!unlocked
                                  ? (language === 'bn' ? `${solvedQuizzes}/${reqQuizzes} কুইজ` : `${solvedQuizzes}/${reqQuizzes} Quiz`)
                                  : story.category === 'dua'
                                    ? (language === 'bn' ? 'বিস্তারিত' : 'Open')
                                    : (language === 'bn' ? 'গল্প শুনুন' : 'Listen')}{' '}
                                <ChevronRight className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Progressive Page Unlock Banner for #16+ (1 -> 3 -> 5 -> 7 -> 8 -> 9... quizzes per 15 stories) */}
                  {selectedCategory !== 'favorites' && currentPage > 1 && !unlockedPageKeys.includes(getBatchPageKey(currentPage)) && (() => {
                    const req = getRequiredQuizzesForPage(currentPage);
                    const solved = pageQuizProgress[getBatchPageKey(currentPage)] || 0;
                    const rangeStart = (currentPage - 1) * ITEMS_PER_PAGE + 1;
                    const rangeEnd = Math.min(filteredStories.length, currentPage * ITEMS_PER_PAGE);
                    return (
                      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200">
                          <Lock className="w-4 h-4 text-amber-600 shrink-0" />
                          <span>
                            {language === 'bn'
                              ? `#${rangeStart}–#${rangeEnd} নং ১৫টি গল্প খুলতে ${req}টি কুইজের সঠিক উত্তর দিন (সম্পন্ন: ${solved}/${req})।`
                              : `Answer ${req} ${req === 1 ? 'quiz' : 'quizzes'} to unlock #${rangeStart}–#${rangeEnd} (Progress: ${solved}/${req}).`}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => openLockedBatchModal(currentPage)}
                          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-black shadow flex items-center gap-1.5 cursor-pointer shrink-0"
                        >
                          <Trophy className="w-3.5 h-3.5" />
                          {language === 'bn'
                            ? `কুইজ খেলে আনলক করুন (${solved}/${req})`
                            : `Unlock via Quiz (${solved}/${req})`}
                        </button>
                      </div>
                    );
                  })()}

                  {/* Pagination Controls (15 items per page) */}
                  {totalPages > 1 && (
                    <div className="flex flex-col items-center gap-2 mt-8 py-4">
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400 text-center">
                        {language === 'bn'
                          ? `পৃষ্ঠা ${currentPage} / ${totalPages} (প্রথম ১৫টি ফ্রি • এরপর প্রতি ১৫টির জন্য ১, ৩, ৫, ৭, ৮... কুইজ)`
                          : `Page ${currentPage} of ${totalPages} (1–15 Free • Then 1, 3, 5, 7, 8... quizzes per 15)`}
                      </span>
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <button
                          onClick={() => handlePageNavigation(currentPage - 1)}
                          disabled={currentPage === 1}
                          className="px-3.5 py-2 rounded-xl bg-emerald-100 dark:bg-slate-800 text-emerald-800 dark:text-emerald-300 font-bold text-xs disabled:opacity-40 disabled:cursor-not-allowed hover:bg-emerald-200 transition cursor-pointer"
                        >
                          {language === 'bn' ? '← পূর্ববর্তী' : '← Prev'}
                        </button>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                          if (
                            page === 1 ||
                            page === totalPages ||
                            (page >= currentPage - 1 && page <= currentPage + 1)
                          ) {
                            const isPageLocked =
                              selectedCategory !== 'favorites' &&
                              page > 1 &&
                              !unlockedPageKeys.includes(`${selectedCategory}:${selectedSubTheme}:${page}`);
                            return (
                              <button
                                key={page}
                                onClick={() => handlePageNavigation(page)}
                                className={`min-w-9 h-9 px-2 rounded-xl font-black text-xs transition cursor-pointer inline-flex items-center justify-center gap-1 ${
                                  currentPage === page
                                    ? 'bg-emerald-600 text-white shadow-md'
                                    : isPageLocked
                                      ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700 hover:bg-amber-100'
                                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-emerald-200 dark:border-slate-700 hover:bg-emerald-50'
                                }`}
                              >
                                {isPageLocked ? <Lock className="w-2.5 h-2.5" /> : null}
                                <span>{page}</span>
                              </button>
                            );
                          } else if (
                            page === currentPage - 2 ||
                            page === currentPage + 2
                          ) {
                            return <span key={page} className="text-slate-400 font-bold px-1">...</span>;
                          }
                          return null;
                        })}

                        <button
                          onClick={() => handlePageNavigation(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className="px-3.5 py-2 rounded-xl bg-emerald-100 dark:bg-slate-800 text-emerald-800 dark:text-emerald-300 font-bold text-xs disabled:opacity-40 disabled:cursor-not-allowed hover:bg-emerald-200 transition cursor-pointer"
                        >
                          {language === 'bn' ? 'পরবর্তী →' : 'Next →'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Neat, Compact Bottom Quick Learning Shortcuts & Daily Highlights */}
          {stories.length > 0 && (() => {
            const now = new Date();
            const daySeed = now.getFullYear() * 366 + (now.getMonth() + 1) * 31 + now.getDate();
            const storyPool = stories.filter((s) => s.category === 'quran' || s.category === 'hadith');
            const duaPool = stories.filter((s) => s.category === 'dua');
            const dailyStory = storyPool.length > 0 ? storyPool[daySeed % storyPool.length] : stories[0];
            const dailyDua = duaPool.length > 0 ? duaPool[daySeed % duaPool.length] : null;
            const lastReadStory = lastReadStoryId ? stories.find((s) => s.id === lastReadStoryId) || null : null;

            return (
              <HomeBottomExtras
                language={language}
                isBedtime={isBedtime}
                isAdminMode={isAdminMode}
                selectedCategory={selectedCategory}
                streakDays={streakMeta.days}
                dailyStory={dailyStory ? { id: dailyStory.id, titleBn: dailyStory.titleBn, titleEn: dailyStory.titleEn } : null}
                dailyDua={dailyDua ? { id: dailyDua.id, titleBn: dailyDua.titleBn, titleEn: dailyDua.titleEn } : null}
                lastReadStory={lastReadStory ? { id: lastReadStory.id, titleBn: lastReadStory.titleBn, titleEn: lastReadStory.titleEn } : null}
                onOpenCategory={(cat) => {
                  handleCategoryChange(cat);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenStoryId={(id) => {
                  const found = stories.find((s) => s.id === id);
                  if (found) openStory(found);
                }}
              />
            );
          })()}
        </div>
      )}

    </main>

      {/* AI Story Generator Modal */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-emerald-100 dark:border-slate-800 max-w-lg w-full p-6 md:p-8 relative">
            <button
              onClick={closeAiModal}
              className="absolute top-5 right-5 p-2.5 rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition font-bold cursor-pointer"
            >
              ✕
            </button>

            <div className="flex items-center gap-3.5 mb-6">
              <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-lg">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="text-xl font-black">
                  {language === 'bn' ? 'AI দিয়ে নতুন গল্প তৈরি করুন' : 'Generate Authentic AI Story'}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {language === 'bn' ? 'সহিহ হাদিস ও কুরআনের আলোকে' : 'Quran & Sahih Sunnah Methodology'}
                </p>
              </div>
            </div>

            <form onSubmit={handleGenerateAiStory} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                  {language === 'bn' ? 'গল্পের বিষয় বা টপিক' : 'Story Topic'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={language === 'bn' ? 'যেমন: সত্যবাদিতা, সালাত, ধৈর্য...' : 'e.g., Honesty, Salah, Patience...'}
                  maxLength={150}
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  className="w-full px-4.5 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
                />
                <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {language === 'bn'
                    ? 'দয়া করে কোনো নাম, ফোন নম্বর, ঠিকানা বা ব্যক্তিগত তথ্য লিখবেন না।'
                    : 'Please do not enter any name, phone number, address, or personal info.'}
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                  {language === 'bn' ? 'ক্যাটাগরি নির্বাচন করুন' : 'Category'}
                </label>
                <select
                  value={aiCategory}
                  onChange={(e) => setAiCategory(e.target.value)}
                  className="w-full px-4.5 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm cursor-pointer"
                >
                  <option value="quran">{language === 'bn' ? '📖 কুরআনের গল্প' : '📖 Quran Story'}</option>
                  <option value="hadith">{language === 'bn' ? '📚 সহিহ হাদিসের গল্প' : '📚 Hadith Story'}</option>
                  <option value="video">{language === 'bn' ? '🎬 ভিডিও গল্প (বাচ্চাদের কার্টুন ভিডিও ও অডিও)' : '🎬 Video Story (Animated Cartoon + Audio)'}</option>
                  <option value="prophets">{language === 'bn' ? '👑 ২৫ জন নবীর জীবনী' : '👑 Biographies of 25 Prophets'}</option>
                  <option value="parents">{language === 'bn' ? '👨‍👩‍👧 পিতা-মাতার সাথে আচরণ' : '👨‍👩‍👧 Behavior with Parents'}</option>
                  <option value="friendsRelatives">{language === 'bn' ? '🤝 বন্ধু-বান্ধব ও আত্মীয়দের সঙ্গে আচরণ' : '🤝 Friends & Relatives'}</option>
                  <option value="goodFriends">{language === 'bn' ? '💡 কাকে বন্ধু বানাব' : '💡 Who to Befriend'}</option>
                </select>
              </div>

              {/* Automatic Kids Cartoon Visual Generation Toggle (ON by default) */}
              <div className="p-3.5 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/40 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-black text-emerald-900 dark:text-emerald-200">
                    {language === 'bn'
                      ? '🎬 গল্পের কার্টুন ভিজুয়াল তৈরি করুন'
                      : '🎬 Create Animated Story Visuals'}
                  </p>
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-400 leading-snug mt-0.5">
                    {language === 'bn'
                      ? 'গল্পের প্রতিটি অংশের জন্য বাচ্চাদের অ্যানিমেটেড কার্টুন দৃশ্য তৈরি হবে এবং সাথে সাথেই মোট সংখ্যায় যুক্ত হবে।'
                      : 'Builds kids cartoon scenes for every part of the story and adds it immediately to your total count.'}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={aiCategory === 'video' ? true : aiGenerateVisuals}
                  disabled={aiCategory === 'video'}
                  onClick={() => setAiGenerateVisuals((prev) => !prev)}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer disabled:opacity-80 ${
                    aiCategory === 'video' || aiGenerateVisuals
                      ? 'bg-emerald-600'
                      : 'bg-slate-300 dark:bg-slate-600'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                      aiCategory === 'video' || aiGenerateVisuals ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {!isOnline && (
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-semibold">
                  {language === 'bn'
                    ? 'অফলাইনে নতুন AI গল্প তৈরি করা যায় না; তবে সংরক্ষিত সব গল্প পড়া ও সেভ করা অডিও শোনা যাবে।'
                    : 'Internet is required to generate a new AI story, while all cached stories and saved audio work offline.'}
                </div>
              )}

              {aiError && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold">
                  {aiError}
                </div>
              )}

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeAiModal}
                  className="px-6 py-3 rounded-2xl font-bold text-sm text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  {language === 'bn' ? 'বাতিল' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={isGenerating || !isOnline}
                  className="px-7 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-extrabold text-sm shadow-lg shadow-emerald-500/30 hover:from-emerald-700 hover:to-teal-700 transition flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      {language === 'bn' ? 'তৈরি হচ্ছে...' : 'Generating...'}
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      {language === 'bn' ? 'গল্প তৈরি করুন' : 'Create Story'}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Ask AI Corner Floating Button */}
      {!showAskAiModal && !showAiModal && (
        <button
          type="button"
          onClick={openAskAiModal}
          className="fixed bottom-4 right-4 z-40 flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-extrabold text-sm shadow-xl shadow-emerald-900/25 border border-emerald-400/50 hover:scale-105 active:scale-95 transition cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-amber-200 shrink-0" />
          <span>Ask AI</span>
        </button>
      )}

      {/* Ask AI Story Finder Modal / Bottom Sheet */}
      {showAskAiModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-sm p-0 sm:p-4"
          onClick={closeAskAiModal}
        >
          <div
            className={`w-full sm:max-w-2xl max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-3xl border shadow-2xl overflow-hidden ${isBedtime ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-emerald-100 text-slate-800'}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className={`px-5 py-4 border-b flex items-center justify-between gap-3 ${isBedtime ? 'border-slate-800 bg-slate-900' : 'border-emerald-100 bg-emerald-50/70'}`}>
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-md shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-black truncate">
                    Ask AI — Find a Story
                  </h3>
                  <p className={`text-xs font-medium truncate ${isBedtime ? 'text-slate-400' : 'text-slate-600'}`}>
                    Ask about any topic to discover authentic stories & duas
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeAskAiModal}
                aria-label="Close"
                className={`p-2 rounded-full transition cursor-pointer shrink-0 ${isBedtime ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-emerald-100 text-slate-500'}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 overflow-y-auto flex-1 space-y-4">
              <form onSubmit={handleAskAiSubmit} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={askAiQuery}
                    onChange={(e) => setAskAiQuery(e.target.value)}
                    maxLength={300}
                    autoFocus
                    placeholder="e.g., honesty, Prophet Yunus, bedtime dua..."
                    className={`w-full pl-10 pr-4 py-3 rounded-2xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 ${isBedtime ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-400'}`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={askAiLoading || !askAiQuery.trim() || !isOnline}
                  className="px-4 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-sm shadow-md hover:from-emerald-700 hover:to-teal-700 transition flex items-center gap-1.5 disabled:opacity-50 cursor-pointer shrink-0"
                >
                  {askAiLoading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span className="hidden sm:inline">Find</span>
                </button>
              </form>

              {/* Quick Topic Suggestions */}
              <div className="flex flex-wrap gap-2">
                {['Honesty', 'Respecting Parents', 'Prophet Yunus', 'Bedtime Dua', 'Controlling Anger', 'Importance of Salah'].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    disabled={askAiLoading || !isOnline}
                    onClick={() => handleAskAiSearch(chip)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer disabled:opacity-50 ${isBedtime ? 'bg-slate-800 border-slate-700 text-emerald-300 hover:bg-slate-700' : 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'}`}
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {!isOnline && (
                <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-semibold">
                  Ask AI requires an internet connection. Please go online and try again.
                </div>
              )}

              {askAiError && (
                <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold">
                  {askAiError}
                </div>
              )}

              {askAiLoading && (
                <div className="py-10 flex flex-col items-center justify-center gap-3 text-center">
                  <div className="w-9 h-9 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                  <p className={`text-sm font-bold ${isBedtime ? 'text-slate-300' : 'text-slate-600'}`}>
                    Searching authentic stories for you...
                  </p>
                </div>
              )}

              {!askAiLoading && askAiAnswer && (
                <div className="space-y-3">
                  <div className={`p-3.5 rounded-2xl border text-sm font-semibold leading-relaxed ${isBedtime ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-200' : 'bg-emerald-50 border-emerald-200 text-emerald-900'}`}>
                    {askAiAnswer.en || askAiAnswer.bn}
                  </div>

                  {askAiResults.length > 0 && (
                    <div className="space-y-2.5">
                      {askAiResults.map((story) => {
                        const catBadge =
                          story.category === 'quran'
                            ? (language === 'bn' ? '📖 কুরআন' : '📖 Quran')
                            : story.category === 'hadith'
                              ? (language === 'bn' ? '📚 সহিহ হাদিস' : '📚 Hadith')
                              : story.category === 'prophets'
                                ? (language === 'bn' ? '👑 নবীর জীবনী' : '👑 Prophet')
                                : story.category === 'parents'
                                  ? (language === 'bn' ? '👨‍👩‍👧 পিতা-মাতার সাথে আচরণ' : '👨‍👩‍👧 Parents')
                                  : story.category === 'friendsRelatives'
                                    ? (language === 'bn' ? '🤝 বন্ধু ও আত্মীয়' : '🤝 Friends & Relatives')
                                    : story.category === 'goodFriends'
                                      ? (language === 'bn' ? '💡 কাকে বন্ধু বানাব' : '💡 Who to Befriend')
                                      : (language === 'bn' ? '🤲 দুআ ও সূরা' : '🤲 Dua & Surah');
                        return (
                          <button
                            key={story.id}
                            type="button"
                            onClick={() => openStoryFromAskAi(story)}
                            className={`w-full text-left p-4 rounded-2xl border transition flex items-start justify-between gap-3 group cursor-pointer ${isBedtime ? 'bg-slate-800/80 border-slate-700 hover:border-emerald-500' : 'bg-white border-emerald-100 hover:border-emerald-400 hover:shadow-md'}`}
                          >
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${isBedtime ? 'bg-emerald-900/70 text-emerald-300' : 'bg-emerald-100 text-emerald-800'}`}>
                                  {catBadge}
                                </span>
                                <span className={`text-[11px] font-semibold truncate ${isBedtime ? 'text-slate-400' : 'text-slate-500'}`}>
                                  {language === 'bn' ? story.referenceBn : story.referenceEn}
                                </span>
                              </div>
                              <h4 className="font-extrabold text-sm sm:text-base group-hover:text-emerald-600 transition">
                                {language === 'bn' ? story.titleBn : story.titleEn}
                              </h4>
                              <p className={`text-xs line-clamp-2 ${isBedtime ? 'text-slate-400' : 'text-slate-600'}`}>
                                {language === 'bn' ? story.summaryBn : story.summaryEn}
                              </p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-emerald-500 shrink-0 mt-1 group-hover:translate-x-0.5 transition" />
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-emerald-100/70 dark:border-slate-800">
                    <span className={`text-xs font-medium ${isBedtime ? 'text-slate-400' : 'text-slate-500'}`}>
                      {language === 'bn' ? 'একদম নতুন একটি গল্প চান?' : 'Want a brand-new story on this topic?'}
                    </span>
                    <button
                      type="button"
                      onClick={openGeneratorFromAskAi}
                      className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {language === 'bn' ? 'নতুন AI গল্প তৈরি করুন' : 'Create New AI Story'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Offline Mode Indicator */}
      <OfflineIndicator language={language} />

      {/* Unlock Story Batch (#16+) Progressive Quiz Challenge Modal */}
      {unlockModalState && (
        <UnlockStoryModal
          targetTitle={unlockModalState.title}
          pageNumber={unlockModalState.pageNumber}
          rangeStart={unlockModalState.rangeStart}
          rangeEnd={unlockModalState.rangeEnd}
          requiredQuizzes={unlockModalState.requiredQuizzes}
          solvedQuizzes={pageQuizProgress[unlockModalState.pageKey] || 0}
          isUnlockedNow={unlockedPageKeys.includes(unlockModalState.pageKey)}
          hasTargetStory={Boolean(unlockModalState.story)}
          rewardStars={rewardStars}
          quiz={unlockModalState.quiz}
          language={language}
          isBedtime={isBedtime}
          onClose={() => setUnlockModalState(null)}
          onOpenUnlockedTarget={() => {
            const target = unlockModalState.story;
            const targetPage = unlockModalState.pageNumber;
            setUnlockModalState(null);
            if (target) {
              openStory(target);
            } else {
              setCurrentPage(targetPage);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          onSpendStarsToUnlockBatch={handleSpendStarsToUnlockBatch}
          onBatchQuizSolved={handleBatchQuizSolved}
          onNextQuiz={() => {
            setUnlockModalState((prev) =>
              prev ? { ...prev, quiz: pickChallengeQuiz(prev.quiz?.id) } : null
            );
          }}
        />
      )}

      {/* Admin Story Add / Edit Modal */}
      {editingStoryModal && (
        <AdminStoryModal
          language={language}
          isNew={editingStoryModal.isNew}
          initial={editingStoryModal.initial}
          onClose={() => setEditingStoryModal(null)}
          onSave={handleSaveAdminStory}
        />
      )}

      {/* Privacy Policy Modal (required for Google Play Store) */}
      {showPrivacyModal && (
        <PrivacyPolicyModal
          language={language}
          isBedtime={isBedtime}
          onClose={() => setShowPrivacyModal(false)}
        />
      )}

      {/* Celebratory Reward Toast */}
      {rewardToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-emerald-600 text-white text-xs sm:text-sm font-black shadow-2xl border border-amber-200/70 whitespace-nowrap animate-bounce">
          {rewardToast}
        </div>
      )}

      {/* Mobile Back Exit Toast */}
      {backHintVisible && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900/95 text-white text-xs font-bold shadow-lg border border-emerald-500/40 whitespace-nowrap">
          {language === 'bn' ? 'বের হতে চাইলে আবার ব্যাক বাটন চাপুন' : 'Press Back again to exit'}
        </div>
      )}

      {/* Footer */}
      <footer className={`border-t pt-8 pb-24 mt-16 text-center text-xs transition-colors ${isBedtime ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white/90 border-emerald-100 text-slate-500'}`}>
        <div className="max-w-7xl mx-auto px-4 space-y-2.5">
          <p className="font-extrabold text-emerald-700 dark:text-emerald-400 text-sm">
            {language === 'bn' ? 'MUSLIM KIDS • পবিত্র কুরআন ও সহিহ সুন্নাহর আলোকে নির্মল বিনোদন' : 'MUSLIM KIDS • Pure Entertainment in Light of Quran & Sunnah'}
          </p>
          <p className="font-medium">
            {language === 'bn' ? 'সকল অধিকার সংরক্ষিত © ২০২৬ • শিশু ও অভিভাবকদের জন্য বিশ্বস্ত মাধ্যম' : 'All Rights Reserved © 2026 • Trusted Platform for Kids & Parents'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setShowPrivacyModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-200 dark:border-slate-700 text-emerald-700 dark:text-emerald-300 font-bold hover:bg-emerald-50 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'গোপনীয়তা নীতি (Privacy Policy)' : 'Privacy Policy'}</span>
            </button>
          </div>
          <ApkDownloadCounter
            language={language}
            isBedtime={isBedtime}
            refreshSignal={apkStatsRefresh}
          />
        </div>
      </footer>

      {/* Mobile One-Handed Bottom Navigation Bar */}
      <MobileBottomNav
        language={language}
        isBedtime={isBedtime}
        selectedCategory={selectedCategory}
        hasActiveStory={Boolean(activeStory)}
        favoritesCount={favorites.length}
        onSelectTab={(cat) => {
          setShowSettingsModal(false);
          if (activeStory) {
            stopSpeech(false);
            setActiveStory(null);
          }
          handleCategoryChange(cat);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Floating Quiz Celebration Stars */}
      <QuizStarBurstOverlay />

      {/* Floating Muslim Cartoon Characters (every 3s, tap laugh, hold speech, drag dismiss) */}
      <FloatingMuslimCartoons enabled={floatingCartoonsEnabled} />

    </div>
  );
}
