import React, { useState } from "react";
import { Pencil, Trash2, RotateCcw, X } from "lucide-react";

interface SimpleStoryRef {
  id: string;
  titleBn: string;
  titleEn: string;
}

interface HomeBottomExtrasProps {
  language: "bn" | "en";
  isBedtime: boolean;
  isAdminMode: boolean;
  selectedCategory: string;
  streakDays: number;
  dailyStory: SimpleStoryRef | null;
  dailyDua: SimpleStoryRef | null;
  lastReadStory: SimpleStoryRef | null;
  onOpenCategory: (cat: string) => void;
  onOpenStoryId: (id: string) => void;
}

interface ShortcutItem {
  id: string;
  icon: string;
  labelBn: string;
  labelEn: string;
  category: string;
  hidden?: boolean;
}

interface HighlightConfig {
  id: "dailyStory" | "dailyDua" | "lastRead";
  icon: string;
  labelBn: string;
  labelEn: string;
  hidden?: boolean;
}

const SHORTCUTS_KEY = "noorani_bottom_shortcuts_v1";
const HIGHLIGHTS_KEY = "noorani_bottom_highlights_v1";

const DEFAULT_SHORTCUTS: ShortcutItem[] = [
  { id: "wuduSalah", icon: "🕌", labelBn: "ওজু ও নামাজ", labelEn: "Wudu & Salah", category: "wuduSalah" },
  { id: "asmaulHusna", icon: "✨", labelBn: "৯৯টি নাম", labelEn: "99 Names", category: "asmaulHusna" },
  { id: "badges", icon: "🏅", labelBn: "ব্যাজ ও রিপোর্ট", labelEn: "Badges", category: "badges" },
];

const DEFAULT_HIGHLIGHTS: HighlightConfig[] = [
  { id: "dailyStory", icon: "☀️", labelBn: "আজকের গল্প", labelEn: "Today's Story" },
  { id: "dailyDua", icon: "🤲", labelBn: "আজকের দোয়া", labelEn: "Today's Dua" },
  { id: "lastRead", icon: "🔖", labelBn: "সর্বশেষ পড়া", labelEn: "Last Read" },
];

const loadJson = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as T;
    }
  } catch {}
  return fallback;
};

export const HomeBottomExtras: React.FC<HomeBottomExtrasProps> = ({
  language,
  isBedtime,
  isAdminMode,
  selectedCategory,
  streakDays,
  dailyStory,
  dailyDua,
  lastReadStory,
  onOpenCategory,
  onOpenStoryId,
}) => {
  const [shortcuts, setShortcuts] = useState<ShortcutItem[]>(() => loadJson(SHORTCUTS_KEY, DEFAULT_SHORTCUTS));
  const [highlights, setHighlights] = useState<HighlightConfig[]>(() => loadJson(HIGHLIGHTS_KEY, DEFAULT_HIGHLIGHTS));
  const [editingShortcut, setEditingShortcut] = useState<ShortcutItem | null>(null);
  const [editingHighlight, setEditingHighlight] = useState<HighlightConfig | null>(null);

  const saveShortcuts = (next: ShortcutItem[]) => {
    setShortcuts(next);
    try { localStorage.setItem(SHORTCUTS_KEY, JSON.stringify(next)); } catch {}
  };

  const saveHighlights = (next: HighlightConfig[]) => {
    setHighlights(next);
    try { localStorage.setItem(HIGHLIGHTS_KEY, JSON.stringify(next)); } catch {}
  };

  const resetAll = () => {
    try {
      localStorage.removeItem(SHORTCUTS_KEY);
      localStorage.removeItem(HIGHLIGHTS_KEY);
    } catch {}
    setShortcuts(DEFAULT_SHORTCUTS);
    setHighlights(DEFAULT_HIGHLIGHTS);
  };

  const visibleShortcuts = shortcuts.filter((s) => !s.hidden);
  const visibleHighlights = highlights.filter((h) => {
    if (h.hidden) return false;
    if (h.id === "dailyStory") return Boolean(dailyStory);
    if (h.id === "dailyDua") return Boolean(dailyDua);
    return Boolean(lastReadStory);
  });

  if (visibleShortcuts.length === 0 && visibleHighlights.length === 0 && !isAdminMode) {
    return null;
  }

  const getStoryForHighlight = (id: HighlightConfig["id"]): SimpleStoryRef | null => {
    if (id === "dailyStory") return dailyStory;
    if (id === "dailyDua") return dailyDua;
    return lastReadStory;
  };

  return (
    <section
      className={`mt-8 rounded-2xl border p-3.5 sm:p-4 shadow-sm space-y-3 ${
        isBedtime
          ? "bg-slate-900/90 border-slate-800"
          : "bg-white/95 border-emerald-100"
      }`}
    >
      {/* Compact Header Row only when Admin Mode is ON */}
      {isAdminMode && (
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800 text-[11px]">
          <span className="font-black text-emerald-700 dark:text-emerald-400">
            {language === "bn" ? "অ্যাডমিন: নিচের অপশন এডিট / ডিলিট করুন" : "Admin: Edit / Delete bottom items"}
          </span>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 font-bold cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{language === "bn" ? "সব ফিরিয়ে আনুন" : "Reset"}</span>
          </button>
        </div>
      )}

      {/* Row 1: 3 Simple Neat Shortcut Buttons */}
      {visibleShortcuts.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {visibleShortcuts.map((item) => {
            const active = selectedCategory === item.category;
            return (
              <div key={item.id} className="relative group">
                <button
                  type="button"
                  onClick={() => onOpenCategory(item.category)}
                  className={`w-full px-2 py-2.5 rounded-xl border text-xs font-black transition flex flex-col sm:flex-row items-center justify-center gap-1 cursor-pointer ${
                    active
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                      : isBedtime
                        ? "bg-slate-800/80 text-slate-100 border-slate-700 hover:border-emerald-600"
                        : "bg-slate-50/80 text-slate-800 border-slate-200 hover:bg-emerald-50 hover:border-emerald-300"
                  }`}
                >
                  <span className="text-sm leading-none">{item.icon}</span>
                  <span className="truncate max-w-full">
                    {language === "bn" ? item.labelBn : item.labelEn}
                    {item.id === "badges" && streakDays > 0 ? ` (${streakDays}🔥)` : ""}
                  </span>
                </button>
                {isAdminMode && (
                  <div className="absolute -top-2 -right-1 flex gap-0.5 z-10">
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setEditingShortcut({ ...item }); }}
                      className="p-1 rounded-md bg-amber-100 text-amber-800 border border-amber-300 cursor-pointer"
                      title="Edit"
                    >
                      <Pencil className="w-2.5 h-2.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        saveShortcuts(shortcuts.map((s) => (s.id === item.id ? { ...s, hidden: true } : s)));
                      }}
                      className="p-1 rounded-md bg-rose-100 text-rose-700 border border-rose-300 cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-2.5 h-2.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Row 2: Compact, Neat 3-Column Daily Picks & Last Read Strip */}
      {visibleHighlights.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
          {visibleHighlights.map((h) => {
            const target = getStoryForHighlight(h.id);
            if (!target) return null;
            return (
              <div key={h.id} className="relative">
                <button
                  type="button"
                  onClick={() => onOpenStoryId(target.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl border transition flex items-center gap-2.5 cursor-pointer ${
                    isBedtime
                      ? "bg-slate-800/70 border-slate-700 hover:border-emerald-600"
                      : "bg-slate-50/70 border-slate-200/80 hover:bg-emerald-50/60 hover:border-emerald-200"
                  }`}
                >
                  <span className="text-base shrink-0 leading-none">{h.icon}</span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 leading-tight">
                      {language === "bn" ? h.labelBn : h.labelEn}
                    </div>
                    <div className="text-xs font-black text-slate-800 dark:text-slate-100 truncate mt-0.5">
                      {language === "bn" ? target.titleBn : target.titleEn}
                    </div>
                  </div>
                </button>
                {isAdminMode && (
                  <div className="absolute top-1.5 right-1.5 flex gap-0.5 z-10">
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setEditingHighlight({ ...h }); }}
                      className="p-1 rounded-md bg-amber-100 text-amber-800 border border-amber-300 cursor-pointer"
                      title="Edit"
                    >
                      <Pencil className="w-2.5 h-2.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        saveHighlights(highlights.map((x) => (x.id === h.id ? { ...x, hidden: true } : x)));
                      }}
                      className="p-1 rounded-md bg-rose-100 text-rose-700 border border-rose-300 cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-2.5 h-2.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Edit Shortcut Modal */}
      {editingShortcut && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-emerald-200 dark:border-slate-700 max-w-sm w-full p-4 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black">{language === "bn" ? "বাটন এডিট করুন" : "Edit Shortcut"}</h4>
              <button type="button" onClick={() => setEditingShortcut(null)} className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              <input
                type="text"
                value={editingShortcut.icon}
                onChange={(e) => setEditingShortcut({ ...editingShortcut, icon: e.target.value })}
                className="col-span-1 px-2 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-center"
              />
              <input
                type="text"
                value={editingShortcut.labelBn}
                onChange={(e) => setEditingShortcut({ ...editingShortcut, labelBn: e.target.value })}
                placeholder="বাংলা নাম"
                className="col-span-3 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditingShortcut(null)} className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 cursor-pointer">
                {language === "bn" ? "বাতিল" : "Cancel"}
              </button>
              <button
                type="button"
                onClick={() => {
                  saveShortcuts(shortcuts.map((s) => (s.id === editingShortcut.id ? editingShortcut : s)));
                  setEditingShortcut(null);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-black bg-emerald-600 text-white cursor-pointer"
              >
                {language === "bn" ? "সেভ করুন" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Highlight Modal */}
      {editingHighlight && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-emerald-200 dark:border-slate-700 max-w-sm w-full p-4 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black">{language === "bn" ? "কার্ড এডিট করুন" : "Edit Card"}</h4>
              <button type="button" onClick={() => setEditingHighlight(null)} className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              <input
                type="text"
                value={editingHighlight.icon}
                onChange={(e) => setEditingHighlight({ ...editingHighlight, icon: e.target.value })}
                className="col-span-1 px-2 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-center"
              />
              <input
                type="text"
                value={editingHighlight.labelBn}
                onChange={(e) => setEditingHighlight({ ...editingHighlight, labelBn: e.target.value })}
                placeholder="বাংলা শিরোনাম"
                className="col-span-3 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditingHighlight(null)} className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 cursor-pointer">
                {language === "bn" ? "বাতিল" : "Cancel"}
              </button>
              <button
                type="button"
                onClick={() => {
                  saveHighlights(highlights.map((x) => (x.id === editingHighlight.id ? editingHighlight : x)));
                  setEditingHighlight(null);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-black bg-emerald-600 text-white cursor-pointer"
              >
                {language === "bn" ? "সেভ করুন" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
