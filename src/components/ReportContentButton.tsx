import React, { useState } from "react";
import { Flag, Check, X } from "lucide-react";

interface ReportContentButtonProps {
  storyId: string;
  language: "bn" | "en";
  isBedtime?: boolean;
}

const REPORT_REASONS = [
  { id: "wrong_reference", bn: "রেফারেন্সে ভুল মনে হচ্ছে", en: "Possible wrong reference" },
  { id: "inappropriate", bn: "শিশুদের জন্য উপযুক্ত নয়", en: "Not suitable for kids" },
  { id: "other", bn: "অন্য কোনো সমস্যা", en: "Other issue" },
] as const;

export const ReportContentButton: React.FC<ReportContentButtonProps> = ({
  storyId,
  language,
  isBedtime = false,
}) => {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<string>("wrong_reference");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storyId,
          reason,
          note: note.trim().slice(0, 200),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        setErrorMsg(
          language === "bn"
            ? "রিপোর্ট পাঠানো যায়নি। পরে আবার চেষ্টা করুন।"
            : "Could not send report. Please try again."
        );
        return;
      }
      setSubmitted(true);
      setNote("");
      setOpen(false);
    } catch {
      setErrorMsg(
        language === "bn"
          ? "ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।"
          : "Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
        <Check className="w-3.5 h-3.5" />
        <span>
          {language === "bn"
            ? "ধন্যবাদ! আপনার রিপোর্টটি যাচাইয়ের জন্য সংরক্ষিত হয়েছে।"
            : "Thank you! Your report has been recorded for review."}
        </span>
      </div>
    );
  }

  return (
    <div className="mt-3">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold border transition cursor-pointer ${
            isBedtime
              ? "bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700"
              : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Flag className="w-3.5 h-3.5 text-amber-600" />
          <span>
            {language === "bn" ? "ভুল বা অনুপযুক্ত মনে হলে রিপোর্ট করুন" : "Report issue / inappropriate content"}
          </span>
        </button>
      ) : (
        <form
          onSubmit={handleSubmit}
          className={`p-3.5 rounded-2xl border space-y-2.5 text-left ${
            isBedtime
              ? "bg-slate-800 border-slate-700 text-slate-100"
              : "bg-slate-50 border-slate-200 text-slate-800"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-black flex items-center gap-1.5">
              <Flag className="w-3.5 h-3.5 text-amber-600" />
              <span>{language === "bn" ? "কনটেন্ট রিপোর্ট করুন" : "Report Content"}</span>
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-700 cursor-pointer"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {REPORT_REASONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setReason(item.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                  reason === item.id
                    ? "bg-amber-600 text-white border-amber-600"
                    : isBedtime
                      ? "bg-slate-900 border-slate-600 text-slate-200"
                      : "bg-white border-slate-200 text-slate-700"
                }`}
              >
                {language === "bn" ? item.bn : item.en}
              </button>
            ))}
          </div>

          <input
            type="text"
            maxLength={200}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={
              language === "bn"
                ? "সংক্ষিপ্ত মন্তব্য (ঐচ্ছিক — ব্যক্তিগত তথ্য দেবেন না)"
                : "Optional brief note (do not include personal info)"
            }
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs"
          />

          {errorMsg && <p className="text-[11px] font-bold text-rose-600">{errorMsg}</p>}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-slate-200/70 dark:hover:bg-slate-700 cursor-pointer"
            >
              {language === "bn" ? "বাতিল" : "Cancel"}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white text-xs font-black cursor-pointer"
            >
              {submitting
                ? language === "bn" ? "পাঠানো হচ্ছে..." : "Sending..."
                : language === "bn" ? "রিপোর্ট পাঠান" : "Submit Report"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
