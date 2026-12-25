import React from "react";
import { Home, PlayCircle, Trophy, Heart, Sparkles } from "lucide-react";

interface MobileBottomNavProps {
  language: "bn" | "en";
  isBedtime: boolean;
  selectedCategory: string;
  hasActiveStory: boolean;
  favoritesCount: number;
  onSelectTab: (cat: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  language,
  isBedtime,
  selectedCategory,
  hasActiveStory,
  favoritesCount,
  onSelectTab,
}) => {
  const tabs = [
    {
      id: "quran",
      labelBn: "হোম",
      labelEn: "Home",
      icon: Home,
      active: !hasActiveStory && ["quran", "hadith", "prophets", "dua", "parents", "friendsRelatives", "goodFriends"].includes(selectedCategory),
    },
    {
      id: "wuduSalah",
      labelBn: "ওজু-নামাজ",
      labelEn: "Salah",
      icon: Sparkles,
      active: !hasActiveStory && selectedCategory === "wuduSalah",
    },
    {
      id: "video",
      labelBn: "ভিডিও",
      labelEn: "Video",
      icon: PlayCircle,
      active: !hasActiveStory && selectedCategory === "video",
    },
    {
      id: "quiz",
      labelBn: "কুইজ",
      labelEn: "Quiz",
      icon: Trophy,
      active: !hasActiveStory && selectedCategory === "quiz",
    },
    {
      id: "favorites",
      labelBn: "প্রিয়",
      labelEn: "Saved",
      icon: Heart,
      badge: favoritesCount > 0 ? favoritesCount : undefined,
      active: !hasActiveStory && selectedCategory === "favorites",
    },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className={`md:hidden fixed bottom-0 inset-x-0 z-40 border-t backdrop-blur-lg transition-colors ${
        isBedtime
          ? "bg-slate-900/95 border-slate-800 text-slate-300"
          : "bg-white/95 border-emerald-100 text-slate-600 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
      }`}
    >
      <div className="grid grid-cols-5 h-16 px-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-black transition cursor-pointer ${
                tab.active
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "hover:text-emerald-600 dark:hover:text-emerald-400"
              }`}
            >
              <div
                className={`relative p-1 rounded-xl transition ${
                  tab.active ? "bg-emerald-100 dark:bg-emerald-900/50" : ""
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.badge !== undefined && (
                  <span className="absolute -top-1 -right-1.5 min-w-[14px] h-[14px] px-0.5 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center tabular-nums">
                    {tab.badge > 99 ? "99+" : tab.badge}
                  </span>
                )}
              </div>
              <span className="leading-none truncate max-w-full">
                {language === "bn" ? tab.labelBn : tab.labelEn}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
