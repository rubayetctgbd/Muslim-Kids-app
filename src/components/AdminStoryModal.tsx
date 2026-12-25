import React, { useState } from "react";
import { X, Check } from "lucide-react";

export interface EditableStoryPayload {
  id: string;
  category: "quran" | "hadith" | "prophets" | "dua" | "parents" | "friendsRelatives" | "goodFriends";
  titleBn: string;
  titleEn: string;
  referenceBn: string;
  referenceEn: string;
  summaryBn: string;
  summaryEn: string;
  contentBn: string[];
  contentEn: string[];
  ageGroup: string;
}

interface AdminStoryModalProps {
  language: "bn" | "en";
  isNew: boolean;
  initial: EditableStoryPayload;
  onClose: () => void;
  onSave: (story: EditableStoryPayload) => void;
}

export const AdminStoryModal: React.FC<AdminStoryModalProps> = ({
  language,
  isNew,
  initial,
  onClose,
  onSave,
}) => {
  const [titleBn, setTitleBn] = useState(initial.titleBn);
  const [titleEn, setTitleEn] = useState(initial.titleEn);
  const [category, setCategory] = useState(initial.category);
  const [referenceBn, setReferenceBn] = useState(initial.referenceBn);
  const [referenceEn, setReferenceEn] = useState(initial.referenceEn);
  const [summaryBn, setSummaryBn] = useState(initial.summaryBn);
  const [summaryEn, setSummaryEn] = useState(initial.summaryEn);
  const [bodyBn, setBodyBn] = useState(initial.contentBn.join("\n\n"));
  const [bodyEn, setBodyEn] = useState(initial.contentEn.join("\n\n"));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleBn.trim()) return;
    const contentBn = bodyBn
      .split(/\n{2,}|\n/)
      .map((p) => p.trim())
      .filter(Boolean);
    const contentEn = bodyEn
      .split(/\n{2,}|\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    onSave({
      id: isNew ? `admin-story-${Date.now()}` : initial.id,
      category,
      titleBn: titleBn.trim(),
      titleEn: titleEn.trim() || titleBn.trim(),
      referenceBn: referenceBn.trim() || "সংগৃহীত",
      referenceEn: referenceEn.trim() || referenceBn.trim() || "Curated",
      summaryBn: summaryBn.trim() || contentBn[0] || titleBn.trim(),
      summaryEn: summaryEn.trim() || contentEn[0] || titleEn.trim() || titleBn.trim(),
      contentBn: contentBn.length > 0 ? contentBn : [titleBn.trim()],
      contentEn: contentEn.length > 0 ? contentEn : contentBn.length > 0 ? contentBn : [titleEn.trim() || titleBn.trim()],
      ageGroup: initial.ageGroup || "4–12",
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-slate-700 p-5 space-y-3 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-black text-base text-slate-900 dark:text-white">
            {isNew
              ? language === "bn" ? "নতুন গল্প / পোস্ট যোগ করুন" : "Add New Story"
              : language === "bn" ? "গল্প এডিট করুন" : "Edit Story"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as EditableStoryPayload["category"])}
          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
        >
          <option value="quran">কুরআনের গল্প (Quran)</option>
          <option value="hadith">সহিহ হাদিসের গল্প (Hadith)</option>
          <option value="prophets">২৫ জন নবীর জীবনী (Prophets)</option>
          <option value="dua">দুআ ও সূরা (Dua & Surah)</option>
          <option value="parents">পিতা-মাতার সাথে আচরণ (Parents)</option>
          <option value="friendsRelatives">বন্ধু ও আত্মীয়দের সঙ্গে আচরণ</option>
          <option value="goodFriends">কাকে বন্ধু বানাব (Good Friends)</option>
        </select>

        <input
          type="text"
          value={titleBn}
          onChange={(e) => setTitleBn(e.target.value)}
          placeholder="গল্পের শিরোনাম (বাংলা) *"
          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold"
          required
        />
        <input
          type="text"
          value={titleEn}
          onChange={(e) => setTitleEn(e.target.value)}
          placeholder="Story Title (English)"
          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input
            type="text"
            value={referenceBn}
            onChange={(e) => setReferenceBn(e.target.value)}
            placeholder="রেফারেন্স (বাংলা)"
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
          />
          <input
            type="text"
            value={referenceEn}
            onChange={(e) => setReferenceEn(e.target.value)}
            placeholder="Reference (English)"
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
          />
        </div>

        <input
          type="text"
          value={summaryBn}
          onChange={(e) => setSummaryBn(e.target.value)}
          placeholder="সংক্ষিপ্ত সারসংক্ষেপ / শিক্ষা (বাংলা)"
          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
        />
        <input
          type="text"
          value={summaryEn}
          onChange={(e) => setSummaryEn(e.target.value)}
          placeholder="Short summary / moral (English)"
          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
        />

        <textarea
          rows={5}
          value={bodyBn}
          onChange={(e) => setBodyBn(e.target.value)}
          placeholder="মূল গল্প (বাংলা — প্রতিটি অনুচ্ছেদের মাঝে খালি লাইন দিন)"
          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs leading-relaxed"
        />
        <textarea
          rows={4}
          value={bodyEn}
          onChange={(e) => setBodyEn(e.target.value)}
          placeholder="Full story (English — separate paragraphs with blank lines)"
          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs leading-relaxed"
        />

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 cursor-pointer"
          >
            {language === "bn" ? "বাতিল" : "Cancel"}
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>{language === "bn" ? "সংরক্ষণ করুন" : "Save Story"}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
