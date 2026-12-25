import React, { useState } from "react";
import { Pencil, Trash2, Plus, RotateCcw, Eye, EyeOff, X, Check } from "lucide-react";

export interface CategoryOptionConfig {
  id: string;
  icon: string;
  labelBn: string;
  labelEn: string;
  isCustom?: boolean;
  hidden?: boolean;
}

export const CATEGORIES_STORAGE_KEY = "noorani_custom_categories_v1";

export const DEFAULT_CATEGORY_OPTIONS: CategoryOptionConfig[] = [
  { id: "quran", icon: "📖", labelBn: "কুরআনের গল্প", labelEn: "Quran Stories" },
  { id: "hadith", icon: "🌟", labelBn: "সহিহ হাদিসের গল্প", labelEn: "Hadith Stories" },
  { id: "video", icon: "🎬", labelBn: "ভিডিও গল্প", labelEn: "Video Stories" },
  { id: "prophets", icon: "👑", labelBn: "২৫ জন নবীর জীবনী", labelEn: "25 Prophets" },
  { id: "dua", icon: "🤲", labelBn: "দুআ ও সূরা", labelEn: "Dua & Surah" },
  { id: "parents", icon: "👨‍👩‍👧", labelBn: "পিতা-মাতার সাথে আচরণ", labelEn: "Behavior with Parents" },
  { id: "friendsRelatives", icon: "🤝", labelBn: "বন্ধু-বান্ধব ও আত্মীয়দের সঙ্গে আচরণ", labelEn: "Friends & Relatives" },
  { id: "goodFriends", icon: "💡", labelBn: "কাকে বন্ধু বানাব", labelEn: "Who to Befriend" },
  { id: "quiz", icon: "🏆", labelBn: "কুইজ খেলুন", labelEn: "Play Quiz" },
  { id: "wuduSalah", icon: "🕌", labelBn: "ওজু ও নামাজ গাইড", labelEn: "Wudu & Salah Guide" },
  { id: "asmaulHusna", icon: "✨", labelBn: "আল্লাহর ৯৯টি নাম (আসমাউল হুসনা)", labelEn: "99 Names of Allah" },
  { id: "badges", icon: "🏅", labelBn: "ব্যাজ ও অভিভাবক রিপোর্ট", labelEn: "Badges & Parent Report" },
  { id: "favorites", icon: "❤️", labelBn: "প্রিয় গল্পসমূহ", labelEn: "Favorites" },
];

export function loadCategoryOptions(): CategoryOptionConfig[] {
  try {
    const raw = localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as CategoryOptionConfig[];
      }
    }
  } catch {}
  return DEFAULT_CATEGORY_OPTIONS;
}

export function saveCategoryOptions(next: CategoryOptionConfig[]): void {
  try {
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(next));
  } catch {}
}

interface AdminCategoryManagerProps {
  language: "bn" | "en";
  isBedtime: boolean;
  categories: CategoryOptionConfig[];
  onChangeCategories: (next: CategoryOptionConfig[]) => void;
}

export const AdminCategoryManager: React.FC<AdminCategoryManagerProps> = ({
  language,
  isBedtime,
  categories,
  onChangeCategories,
}) => {
  const [editing, setEditing] = useState<CategoryOptionConfig | null>(null);
  const [isNew, setIsNew] = useState(false);

  const handleSave = () => {
    if (!editing || !editing.labelBn.trim()) return;
    if (isNew) {
      const slug = `custom_${Date.now()}`;
      const created: CategoryOptionConfig = {
        ...editing,
        id: slug,
        labelEn: editing.labelEn.trim() || editing.labelBn.trim(),
        isCustom: true,
        hidden: false,
      };
      onChangeCategories([...categories, created]);
    } else {
      onChangeCategories(
        categories.map((c) =>
          c.id === editing.id
            ? { ...editing, labelEn: editing.labelEn.trim() || editing.labelBn.trim() }
            : c
        )
      );
    }
    setEditing(null);
  };

  const handleDelete = (cat: CategoryOptionConfig) => {
    if (cat.isCustom) {
      onChangeCategories(categories.filter((c) => c.id !== cat.id));
    } else {
      onChangeCategories(categories.map((c) => (c.id === cat.id ? { ...c, hidden: true } : c)));
    }
  };

  const handleRestore = (id: string) => {
    onChangeCategories(categories.map((c) => (c.id === id ? { ...c, hidden: false } : c)));
  };

  const handleReset = () => {
    onChangeCategories(DEFAULT_CATEGORY_OPTIONS);
  };

  return (
    <div
      className={`rounded-2xl border p-4 space-y-3 ${
        isBedtime ? "bg-slate-800/80 border-slate-700" : "bg-white border-emerald-200"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-black text-sm text-emerald-700 dark:text-emerald-400">
            {language === "bn" ? "সকল ক্যাটাগরি ও অপশন ম্যানেজমেন্ট" : "Manage All Categories & Options"}
          </h4>
          <p className="text-[11px] opacity-75">
            {language === "bn"
              ? "নতুন ক্যাটাগরি যোগ করুন, নাম/আইকন বদলান অথবা মুছে ফেলুন/লুকান।"
              : "Add new categories, edit names or icons, hide or delete options."}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsNew(true);
              setEditing({
                id: "",
                icon: "📚",
                labelBn: "",
                labelEn: "",
                isCustom: true,
              });
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{language === "bn" ? "নতুন ক্যাটাগরি" : "Add Category"}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 border border-amber-300 dark:border-amber-700 text-xs font-bold cursor-pointer"
            title={language === "bn" ? "ডিফল্ট ফিরিয়ে আনুন" : "Reset defaults"}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs ${
              cat.hidden
                ? "opacity-55 border-dashed border-slate-300 dark:border-slate-600 bg-slate-100/70 dark:bg-slate-900/50"
                : isBedtime
                  ? "bg-slate-900 border-slate-700"
                  : "bg-slate-50 border-slate-200"
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-base shrink-0">{cat.icon}</span>
              <div className="min-w-0">
                <div className="font-black truncate">
                  {language === "bn" ? cat.labelBn : cat.labelEn}
                </div>
                {cat.hidden && (
                  <div className="text-[10px] font-bold text-rose-500">
                    {language === "bn" ? "লুকানো আছে" : "Hidden"}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsNew(false);
                  setEditing({ ...cat });
                }}
                className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 border border-amber-300 dark:border-amber-700 cursor-pointer"
                title={language === "bn" ? "এডিট" : "Edit"}
              >
                <Pencil className="w-3 h-3" />
              </button>
              {cat.hidden ? (
                <button
                  type="button"
                  onClick={() => handleRestore(cat.id)}
                  className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700 cursor-pointer"
                  title={language === "bn" ? "আবার দেখান" : "Show"}
                >
                  <Eye className="w-3 h-3" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleDelete(cat)}
                  className="p-1.5 rounded-lg bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-200 border border-rose-300 dark:border-rose-700 cursor-pointer"
                  title={cat.isCustom ? (language === "bn" ? "ডিলিট" : "Delete") : (language === "bn" ? "লুকান" : "Hide")}
                >
                  {cat.isCustom ? <Trash2 className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-slate-700 p-4 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h5 className="font-black text-sm">
                {isNew
                  ? language === "bn" ? "নতুন ক্যাটাগরি যোগ করুন" : "Add New Category"
                  : language === "bn" ? "ক্যাটাগরি এডিট করুন" : "Edit Category"}
              </h5>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2">
              <input
                type="text"
                value={editing.icon}
                onChange={(e) => setEditing({ ...editing, icon: e.target.value })}
                placeholder="Emoji"
                className="col-span-1 px-2 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-center text-base"
              />
              <input
                type="text"
                value={editing.labelBn}
                onChange={(e) => setEditing({ ...editing, labelBn: e.target.value })}
                placeholder={language === "bn" ? "বাংলা নাম" : "Bangla Name"}
                className="col-span-3 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
              />
            </div>
            <input
              type="text"
              value={editing.labelEn}
              onChange={(e) => setEditing({ ...editing, labelEn: e.target.value })}
              placeholder="English Name"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
            />

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 cursor-pointer"
              >
                {language === "bn" ? "বাতিল" : "Cancel"}
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-black bg-emerald-600 text-white cursor-pointer hover:bg-emerald-700"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{language === "bn" ? "সংরক্ষণ" : "Save"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
