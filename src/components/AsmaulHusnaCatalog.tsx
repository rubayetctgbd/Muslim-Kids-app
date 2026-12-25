import React, { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, CheckCircle2, Circle, Search, Sparkles, Pencil, Trash2, Plus, RotateCcw, X } from "lucide-react";
import { ASMAUL_HUSNA_LIST, type AsmaulHusnaItem } from "../data/asmaulHusnaData";
import { registerAudioOwner, claimAudioOwner } from "../utils/audioCoordinator";

interface AsmaulHusnaCatalogProps {
  language: "bn" | "en";
  isBedtime: boolean;
  isAdminMode: boolean;
  memorizedNumbers: number[];
  onToggleMemorized: (num: number) => void;
  fetchAudioUrl: (
    text: string,
    lang: "bn" | "en" | "ar",
    gender: "female" | "male",
    signal?: AbortSignal,
    style?: "adult" | "child"
  ) => Promise<string | null>;
}

const STORAGE_KEY = "noorani_custom_asmaul_husna";

const loadNames = (): AsmaulHusnaItem[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}
  return ASMAUL_HUSNA_LIST;
};

export const AsmaulHusnaCatalog: React.FC<AsmaulHusnaCatalogProps> = ({
  language,
  isBedtime,
  isAdminMode,
  memorizedNumbers,
  onToggleMemorized,
  fetchAudioUrl,
}) => {
  const [items, setItems] = useState<AsmaulHusnaItem[]>(loadNames);
  const [query, setQuery] = useState("");
  const [showOnlyMemorized, setShowOnlyMemorized] = useState(false);
  const [playingNum, setPlayingNum] = useState<number | null>(null);
  const [editingItem, setEditingItem] = useState<AsmaulHusnaItem | null>(null);
  const [isNewItem, setIsNewItem] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sessionRef = useRef<number>(0);

  const persistItems = (next: AsmaulHusnaItem[]) => {
    setItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };

  const stopAudio = () => {
    sessionRef.current += 1;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setPlayingNum(null);
  };

  useEffect(() => {
    return registerAudioOwner("asmaulHusna", stopAudio);
  }, []);

  const handlePlayName = async (item: AsmaulHusnaItem) => {
    if (playingNum === item.number) {
      stopAudio();
      return;
    }
    claimAudioOwner("asmaulHusna");
    stopAudio();
    const sid = sessionRef.current + 1;
    sessionRef.current = sid;
    setPlayingNum(item.number);

    try {
      const normalizedArabic = item.arabic
        .replace(/\u0671/g, "ا")
        .replace(/\u0640\u0670/g, "ا")
        .replace(/\u0670/g, "ا")
        .replace(/\u0640/g, "")
        .trim();
      const url = await fetchAudioUrl(normalizedArabic, "ar", "male", undefined, "adult");
      if (sessionRef.current !== sid) return;
      if (url) {
        const audio = new Audio(url);
        audioRef.current = audio;
        audio.onended = () => {
          if (sessionRef.current === sid) setPlayingNum(null);
        };
        audio.onerror = () => {
          if (sessionRef.current === sid) setPlayingNum(null);
        };
        await audio.play();
        return;
      }
    } catch {}
    setPlayingNum(null);
  };

  const handleSaveItem = () => {
    if (!editingItem || !editingItem.arabic.trim()) return;
    if (isNewItem) {
      persistItems([...items, editingItem]);
    } else {
      persistItems(items.map((x) => (x.number === editingItem.number ? editingItem : x)));
    }
    setEditingItem(null);
  };

  const handleDeleteItem = (num: number) => {
    persistItems(items.filter((x) => x.number !== num));
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setItems(ASMAUL_HUSNA_LIST);
  };

  const q = query.trim().toLowerCase();
  const filtered = items.filter((item) => {
    if (showOnlyMemorized && !memorizedNumbers.includes(item.number)) return false;
    if (!q) return true;
    return (
      String(item.number).includes(q) ||
      item.arabic.includes(q) ||
      item.transliterationBn.toLowerCase().includes(q) ||
      item.transliterationEn.toLowerCase().includes(q) ||
      item.meaningBn.toLowerCase().includes(q) ||
      item.meaningEn.toLowerCase().includes(q)
    );
  });

  const totalCount = items.length || 1;
  const memorizedValid = memorizedNumbers.filter((n) => items.some((it) => it.number === n)).length;
  const progressPct = Math.round((memorizedValid / totalCount) * 100);

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div
        className={`rounded-3xl p-4 sm:p-6 border shadow-md ${
          isBedtime
            ? "bg-gradient-to-br from-emerald-950/80 via-slate-900 to-amber-950/40 border-emerald-800/60"
            : "bg-gradient-to-br from-emerald-50 via-amber-50/60 to-teal-50 border-emerald-200"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-600 text-white mb-1.5">
              <Sparkles className="w-3 h-3" />
              {language === "bn" ? "আসমাউল হুসনা" : "Asmaul Husna"}
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              {language === "bn" ? `আল্লাহর ${items.length}টি সুন্দর নাম` : `${items.length} Beautiful Names of Allah`}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              {language === "bn"
                ? "প্রতিটি নামের আরবি উচ্চারণ শুনুন, অর্থ শিখুন ও মুখস্থ হলে চিহ্ন দিন।"
                : "Listen to each name, learn its meaning, and track memorization."}
            </p>
          </div>
          <div className="bg-white/90 dark:bg-slate-800/90 px-4 py-2 rounded-2xl border border-emerald-200 dark:border-slate-700 text-center min-w-[100px]">
            <div className="text-lg font-black text-emerald-700 dark:text-emerald-400 tabular-nums">
              {memorizedValid}/{items.length}
            </div>
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
              {language === "bn" ? "মুখস্থ হয়েছে" : "Memorized"}
            </div>
          </div>
        </div>

        <div className="w-full h-2 rounded-full bg-emerald-200/70 dark:bg-slate-700 overflow-hidden mb-3.5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 via-emerald-500 to-teal-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={language === "bn" ? "নাম বা অর্থ খুঁজুন..." : "Search name or meaning..."}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-emerald-200 dark:border-slate-700 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowOnlyMemorized((v) => !v)}
            className={`px-3 py-2 rounded-xl text-xs font-black border transition cursor-pointer ${
              showOnlyMemorized
                ? "bg-emerald-600 text-white border-emerald-600"
                : "bg-white dark:bg-slate-800 text-emerald-800 dark:text-emerald-200 border-emerald-200 dark:border-slate-700"
            }`}
          >
            {language === "bn" ? `মুখস্থগুলো (${memorizedValid})` : `Memorized (${memorizedValid})`}
          </button>
          {isAdminMode && (
            <>
              <button
                type="button"
                onClick={() => {
                  const nextNum = items.reduce((m, it) => Math.max(m, it.number), 0) + 1;
                  setIsNewItem(true);
                  setEditingItem({
                    number: nextNum,
                    arabic: "",
                    transliterationBn: "",
                    transliterationEn: "",
                    meaningBn: "",
                    meaningEn: "",
                    exampleBn: "",
                    exampleEn: "",
                  });
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-black cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                {language === "bn" ? "যোগ করুন" : "Add"}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 border border-amber-300 text-xs font-black cursor-pointer"
                title={language === "bn" ? "ডিফল্ট ফিরিয়ে আনুন" : "Reset defaults"}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Names Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filtered.map((item) => {
          const isMemorized = memorizedNumbers.includes(item.number);
          const isThisPlaying = playingNum === item.number;
          return (
            <div
              key={item.number}
              className={`rounded-2xl p-4 border shadow-sm transition flex flex-col justify-between gap-2.5 ${
                isBedtime
                  ? "bg-slate-900 border-slate-800 hover:border-emerald-700"
                  : "bg-white border-emerald-100 hover:border-emerald-400"
              } ${isMemorized ? "ring-2 ring-emerald-500/40" : ""}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-xs font-black tabular-nums">
                    #{item.number}
                  </span>
                  {isAdminMode && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setIsNewItem(false);
                          setEditingItem({ ...item });
                        }}
                        className="p-1 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 cursor-pointer"
                        title={language === "bn" ? "এডিট" : "Edit"}
                      >
                        <Pencil className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteItem(item.number)}
                        className="p-1 rounded-lg bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-200 cursor-pointer"
                        title={language === "bn" ? "ডিলিট" : "Delete"}
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </>
                  )}
                </div>
                <p
                  dir="rtl"
                  className="text-3xl font-serif font-bold text-emerald-800 dark:text-emerald-200 leading-snug text-right"
                >
                  {item.arabic}
                </p>
              </div>

              <div>
                <h4 className="text-base font-black text-slate-900 dark:text-white">
                  {language === "bn" ? item.transliterationBn : item.transliterationEn}
                </h4>
                <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">
                  {language === "bn" ? item.meaningBn : item.meaningEn}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {language === "bn" ? item.exampleBn : item.exampleEn}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => void handlePlayName(item)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    isThisPlaying
                      ? "bg-rose-600 text-white"
                      : "bg-emerald-600 hover:bg-emerald-700 text-white"
                  }`}
                >
                  {isThisPlaying ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  <span>{isThisPlaying ? (language === "bn" ? "থামান" : "Stop") : language === "bn" ? "শুনুন" : "Listen"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleMemorized(item.number)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition cursor-pointer ${
                    isMemorized
                      ? "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {isMemorized ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Circle className="w-3.5 h-3.5" />}
                  <span>{isMemorized ? (language === "bn" ? "মুখস্থ ✓" : "Done") : language === "bn" ? "মুখস্থ" : "Mark"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-500">
          {language === "bn" ? "কোনো নাম পাওয়া যায়নি।" : "No names found."}
        </div>
      )}

      {/* Admin Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-200 dark:border-slate-700 max-w-md w-full p-5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-black text-slate-900 dark:text-white">
                {isNewItem ? (language === "bn" ? "নতুন নাম যোগ করুন" : "Add Name") : (language === "bn" ? "নাম এডিট করুন" : "Edit Name")}
              </h4>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="text"
              dir="rtl"
              value={editingItem.arabic}
              onChange={(e) => setEditingItem({ ...editingItem, arabic: e.target.value })}
              placeholder="আরবি নাম"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-lg font-serif"
            />
            <input
              type="text"
              value={editingItem.transliterationBn}
              onChange={(e) => setEditingItem({ ...editingItem, transliterationBn: e.target.value })}
              placeholder="বাংলা উচ্চারণ"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
            />
            <input
              type="text"
              value={editingItem.meaningBn}
              onChange={(e) => setEditingItem({ ...editingItem, meaningBn: e.target.value })}
              placeholder="বাংলা অর্থ"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
            />
            <textarea
              rows={2}
              value={editingItem.exampleBn}
              onChange={(e) => setEditingItem({ ...editingItem, exampleBn: e.target.value })}
              placeholder="ছোটদের জন্য সহজ উদাহরণ"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 cursor-pointer"
              >
                {language === "bn" ? "বাতিল" : "Cancel"}
              </button>
              <button
                type="button"
                onClick={handleSaveItem}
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
