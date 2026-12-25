import React, { useState } from "react";
import { Award, Flame, Star, BookOpen, CheckCircle2, HardDriveDownload, Sparkles, Trophy, Pencil, Trash2, Plus, RotateCcw, X } from "lucide-react";

interface BadgesProgressViewProps {
  language: "bn" | "en";
  isBedtime: boolean;
  isAdminMode: boolean;
  rewardStars: number;
  streakDays: number;
  totalStoriesRead: number;
  todayStoriesRead: number;
  quizzesSolved: number;
  savedOfflineAudioCount: number;
  memorizedNamesCount: number;
  completedWuduSalahCount: number;
  prophetsReadCount: number;
  lastReadDate: string;
}

type BadgeMetric = "stories" | "prophets" | "quizzes" | "wuduSalah" | "names" | "streak";

interface BadgeConfig {
  id: string;
  icon: string;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
  metric: BadgeMetric;
  target: number;
}

const STORAGE_KEY = "noorani_custom_badges";

const DEFAULT_BADGES: BadgeConfig[] = [
  { id: "first-story", icon: "📖", titleBn: "প্রথম গল্প পাঠক", titleEn: "First Story Reader", descBn: "১টি গল্প পড়ুন", descEn: "Read 1 story", metric: "stories", target: 1 },
  { id: "story-lover", icon: "🌟", titleBn: "গল্পপ্রেমী বন্ধু", titleEn: "Story Lover", descBn: "১০টি গল্প পড়ুন", descEn: "Read 10 stories", metric: "stories", target: 10 },
  { id: "prophet-lover", icon: "👑", titleBn: "নবী-প্রেমিক", titleEn: "Prophet Lover", descBn: "৫ জন নবীর জীবনী পড়ুন", descEn: "Read 5 prophet biographies", metric: "prophets", target: 5 },
  { id: "quiz-star", icon: "🎯", titleBn: "কুইজ তারকা", titleEn: "Quiz Star", descBn: "৫টি কুইজ সমাধান করুন", descEn: "Solve 5 quizzes", metric: "quizzes", target: 5 },
  { id: "truthful-star", icon: "💎", titleBn: "সত্যবাদী তারা", titleEn: "Bright Scholar", descBn: "২০টি কুইজ সমাধান করুন", descEn: "Solve 20 quizzes", metric: "quizzes", target: 20 },
  { id: "namaji-bondhu", icon: "🕌", titleBn: "নামাজী বন্ধু", titleEn: "Salah Learner", descBn: "ওজু-নামাজের ৮টি ধাপ শিখুন", descEn: "Learn 8 Wudu/Salah steps", metric: "wuduSalah", target: 8 },
  { id: "asmaul-husna", icon: "✨", titleBn: "আসমাউল হুসনা শিক্ষার্থী", titleEn: "99 Names Learner", descBn: "আল্লাহর ১০টি নাম মুখস্থ করুন", descEn: "Memorize 10 Names of Allah", metric: "names", target: 10 },
  { id: "streak-hero", icon: "🔥", titleBn: "নিয়মিত পাঠক", titleEn: "Daily Streak Hero", descBn: "টানা ৩ দিন অ্যাপে পড়ুন", descEn: "Read 3 days in a row", metric: "streak", target: 3 },
];

const loadBadges = (): BadgeConfig[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}
  return DEFAULT_BADGES;
};

export const BadgesProgressView: React.FC<BadgesProgressViewProps> = ({
  language,
  isBedtime,
  isAdminMode,
  rewardStars,
  streakDays,
  totalStoriesRead,
  todayStoriesRead,
  quizzesSolved,
  savedOfflineAudioCount,
  memorizedNamesCount,
  completedWuduSalahCount,
  prophetsReadCount,
  lastReadDate,
}) => {
  const [badges, setBadges] = useState<BadgeConfig[]>(loadBadges);
  const [editingBadge, setEditingBadge] = useState<BadgeConfig | null>(null);
  const [isNewBadge, setIsNewBadge] = useState(false);

  const persistBadges = (next: BadgeConfig[]) => {
    setBadges(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };

  const getMetricValue = (m: BadgeMetric): number => {
    switch (m) {
      case "stories": return totalStoriesRead;
      case "prophets": return prophetsReadCount;
      case "quizzes": return quizzesSolved;
      case "wuduSalah": return completedWuduSalahCount;
      case "names": return memorizedNamesCount;
      case "streak": return streakDays;
    }
  };

  const handleSaveBadge = () => {
    if (!editingBadge || !editingBadge.titleBn.trim()) return;
    if (isNewBadge) {
      persistBadges([...badges, { ...editingBadge, id: `badge-${Date.now()}` }]);
    } else {
      persistBadges(badges.map((b) => (b.id === editingBadge.id ? editingBadge : b)));
    }
    setEditingBadge(null);
  };

  const handleDeleteBadge = (id: string) => {
    persistBadges(badges.filter((b) => b.id !== id));
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setBadges(DEFAULT_BADGES);
  };

  const unlockedCount = badges.filter((b) => getMetricValue(b.metric) >= b.target).length;

  return (
    <div className="space-y-5">
      {/* Top Stats Summary */}
      <div
        className={`rounded-3xl p-4 sm:p-6 border shadow-md ${
          isBedtime
            ? "bg-gradient-to-br from-emerald-950/80 via-slate-900 to-amber-950/40 border-emerald-800/60"
            : "bg-gradient-to-br from-amber-50 via-emerald-50/70 to-teal-50 border-emerald-200"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-500 text-white mb-1.5">
              <Trophy className="w-3 h-3" />
              {language === "bn" ? "ব্যাজ ও অভিভাবক রিপোর্ট" : "Badges & Parent Report"}
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              {language === "bn" ? "তোমার অর্জন ও পড়ার অগ্রগতি" : "Your Rewards & Reading Progress"}
            </h3>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="text-xs font-black px-3 py-1.5 rounded-xl bg-white/90 dark:bg-slate-800 border border-emerald-200 dark:border-slate-700 text-emerald-700 dark:text-emerald-300">
              🏅 {unlockedCount}/{badges.length} {language === "bn" ? "ব্যাজ অর্জিত" : "Unlocked"}
            </div>
            {isAdminMode && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setIsNewBadge(true);
                    setEditingBadge({
                      id: "",
                      icon: "🏅",
                      titleBn: "",
                      titleEn: "",
                      descBn: "",
                      descEn: "",
                      metric: "stories",
                      target: 5,
                    });
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-black cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  {language === "bn" ? "নতুন ব্যাজ" : "Add Badge"}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-1.5 rounded-xl bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 border border-amber-300 cursor-pointer"
                  title={language === "bn" ? "ডিফল্ট ফিরিয়ে আনুন" : "Reset defaults"}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-2xl p-3 bg-white/90 dark:bg-slate-800/90 border border-amber-200 dark:border-slate-700 text-center">
            <Star className="w-5 h-5 text-amber-500 fill-amber-400 mx-auto mb-1" />
            <div className="text-xl font-black text-slate-900 dark:text-white tabular-nums">{rewardStars}</div>
            <div className="text-[11px] font-bold text-slate-500">{language === "bn" ? "মোট তারা" : "Total Stars"}</div>
          </div>
          <div className="rounded-2xl p-3 bg-white/90 dark:bg-slate-800/90 border border-orange-200 dark:border-slate-700 text-center">
            <Flame className="w-5 h-5 text-orange-500 mx-auto mb-1" />
            <div className="text-xl font-black text-slate-900 dark:text-white tabular-nums">{streakDays}</div>
            <div className="text-[11px] font-bold text-slate-500">{language === "bn" ? "দিনের স্ট্রিক" : "Day Streak"}</div>
          </div>
          <div className="rounded-2xl p-3 bg-white/90 dark:bg-slate-800/90 border border-emerald-200 dark:border-slate-700 text-center">
            <BookOpen className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
            <div className="text-xl font-black text-slate-900 dark:text-white tabular-nums">{totalStoriesRead}</div>
            <div className="text-[11px] font-bold text-slate-500">{language === "bn" ? "মোট পঠিত গল্প" : "Stories Read"}</div>
          </div>
          <div className="rounded-2xl p-3 bg-white/90 dark:bg-slate-800/90 border border-teal-200 dark:border-slate-700 text-center">
            <CheckCircle2 className="w-5 h-5 text-teal-600 mx-auto mb-1" />
            <div className="text-xl font-black text-slate-900 dark:text-white tabular-nums">{quizzesSolved}</div>
            <div className="text-[11px] font-bold text-slate-500">{language === "bn" ? "কুইজ সমাধান" : "Quizzes Solved"}</div>
          </div>
        </div>
      </div>

      {/* Parent Progress Report */}
      <div
        className={`rounded-3xl p-4 sm:p-5 border shadow-sm space-y-3 ${
          isBedtime ? "bg-slate-900 border-slate-800" : "bg-white border-emerald-100"
        }`}
      >
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h4 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>{language === "bn" ? "অভিভাবকদের জন্য অগ্রগতি রিপোর্ট" : "Parent Progress Report"}</span>
          </h4>
          {lastReadDate && (
            <span className="text-[11px] font-bold text-slate-500">
              {language === "bn" ? `সর্বশেষ পড়া: ${lastReadDate}` : `Last read: ${lastReadDate}`}
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-slate-800 border border-emerald-200/70 dark:border-slate-700 flex items-center justify-between">
            <span className="font-bold opacity-80">{language === "bn" ? "আজকের পড়া" : "Read Today"}</span>
            <span className="font-black text-emerald-700 dark:text-emerald-300 tabular-nums">{todayStoriesRead}</span>
          </div>
          <div className="p-3 rounded-xl bg-teal-50/70 dark:bg-slate-800 border border-teal-200/70 dark:border-slate-700 flex items-center justify-between">
            <span className="font-bold opacity-80">{language === "bn" ? "ওজু-নামাজ ধাপ" : "Wudu/Salah"}</span>
            <span className="font-black text-teal-700 dark:text-teal-300 tabular-nums">{completedWuduSalahCount}</span>
          </div>
          <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-slate-800 border border-amber-200/70 dark:border-slate-700 flex items-center justify-between">
            <span className="font-bold opacity-80">{language === "bn" ? "মুখস্থ নাম" : "Names Done"}</span>
            <span className="font-black text-amber-700 dark:text-amber-300 tabular-nums">{memorizedNamesCount}</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
            <span className="font-bold opacity-80 flex items-center gap-1">
              <HardDriveDownload className="w-3.5 h-3.5 text-emerald-600" />
              {language === "bn" ? "অফলাইন" : "Offline"}
            </span>
            <span className="font-black text-slate-800 dark:text-white tabular-nums">{savedOfflineAudioCount}</span>
          </div>
        </div>
      </div>

      {/* Badge Shelf Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {badges.map((b) => {
          const current = getMetricValue(b.metric);
          const unlocked = current >= b.target;
          const pct = Math.min(100, Math.round((current / Math.max(1, b.target)) * 100));
          return (
            <div
              key={b.id}
              className={`relative rounded-2xl p-4 border text-center transition space-y-2 ${
                unlocked
                  ? isBedtime
                    ? "bg-emerald-950/60 border-emerald-600 shadow-md"
                    : "bg-gradient-to-br from-emerald-50 to-amber-50 border-emerald-300 shadow-md"
                  : isBedtime
                    ? "bg-slate-900/70 border-slate-800 opacity-75"
                    : "bg-white border-slate-200 opacity-85"
              }`}
            >
              {isAdminMode && (
                <div className="absolute top-2 right-2 flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNewBadge(false);
                      setEditingBadge({ ...b });
                    }}
                    className="p-1 rounded-lg bg-amber-100 text-amber-800 cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteBadge(b.id)}
                    className="p-1 rounded-lg bg-rose-100 text-rose-700 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              )}

              <div className={`text-3xl mx-auto ${unlocked ? "" : "grayscale opacity-60"}`}>{b.icon}</div>
              <div>
                <h5 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
                  {language === "bn" ? b.titleBn : b.titleEn}
                </h5>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {language === "bn" ? b.descBn : b.descEn}
                </p>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${unlocked ? "bg-emerald-500" : "bg-amber-400"}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="text-[10px] font-black tabular-nums text-emerald-700 dark:text-emerald-400">
                {unlocked ? (language === "bn" ? "অর্জিত ✓" : "Unlocked ✓") : `${Math.min(current, b.target)}/${b.target}`}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-2 text-xs text-slate-500 font-semibold">
        <Award className="w-4 h-4 text-emerald-600" />
        <span>
          {language === "bn"
            ? "প্রতিদিন একটু একটু পড়লে ও কুইজ খেললে সব ব্যাজ খুলে যাবে!"
            : "Read a little and solve quizzes every day to unlock every badge!"}
        </span>
      </div>

      {/* Admin Badge Editor Modal */}
      {editingBadge && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-200 dark:border-slate-700 max-w-md w-full p-5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-black text-slate-900 dark:text-white">
                {isNewBadge ? (language === "bn" ? "নতুন ব্যাজ যোগ করুন" : "Add Badge") : (language === "bn" ? "ব্যাজ এডিট করুন" : "Edit Badge")}
              </h4>
              <button
                type="button"
                onClick={() => setEditingBadge(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              <input
                type="text"
                value={editingBadge.icon}
                onChange={(e) => setEditingBadge({ ...editingBadge, icon: e.target.value })}
                placeholder="Emoji"
                className="col-span-1 px-2 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-center font-bold"
              />
              <input
                type="text"
                value={editingBadge.titleBn}
                onChange={(e) => setEditingBadge({ ...editingBadge, titleBn: e.target.value })}
                placeholder="ব্যাজের নাম"
                className="col-span-3 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
              />
            </div>
            <input
              type="text"
              value={editingBadge.descBn}
              onChange={(e) => setEditingBadge({ ...editingBadge, descBn: e.target.value })}
              placeholder="শর্ত / বিবরণ"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={editingBadge.metric}
                onChange={(e) => setEditingBadge({ ...editingBadge, metric: e.target.value as BadgeMetric })}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
              >
                <option value="stories">{language === "bn" ? "পঠিত গল্প" : "Stories"}</option>
                <option value="prophets">{language === "bn" ? "নবী জীবনী" : "Prophets"}</option>
                <option value="quizzes">{language === "bn" ? "কুইজ সমাধান" : "Quizzes"}</option>
                <option value="wuduSalah">{language === "bn" ? "ওজু-নামাজ ধাপ" : "Wudu/Salah"}</option>
                <option value="names">{language === "bn" ? "আল্লাহর নাম" : "Names"}</option>
                <option value="streak">{language === "bn" ? "দিনের স্ট্রিক" : "Streak"}</option>
              </select>
              <input
                type="number"
                min={1}
                value={editingBadge.target}
                onChange={(e) => setEditingBadge({ ...editingBadge, target: Math.max(1, Number(e.target.value) || 1) })}
                placeholder="লক্ষ্য সংখ্যা"
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingBadge(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 cursor-pointer"
              >
                {language === "bn" ? "বাতিল" : "Cancel"}
              </button>
              <button
                type="button"
                onClick={handleSaveBadge}
                className="px-4 py-2 rounded-xl text-xs font-black bg-emerald-600 text-white cursor-pointer"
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
