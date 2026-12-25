import React, { useState, useEffect } from "react";
import { Lock, Star, CheckCircle, XCircle, X, Trophy, Sparkles, BookOpen, Volume2, ArrowRight } from "lucide-react";
import type { QuizQuestion } from "./QuizCatalog";
import { playQuizFeedbackAudio } from "../utils/quizSound";

interface UnlockStoryModalProps {
  targetTitle: string;
  pageNumber: number;
  rangeStart: number;
  rangeEnd: number;
  requiredQuizzes: number;
  solvedQuizzes: number;
  isUnlockedNow: boolean;
  hasTargetStory: boolean;
  rewardStars: number;
  quiz: QuizQuestion | null;
  language: 'bn' | 'en';
  isBedtime: boolean;
  onClose: () => void;
  onOpenUnlockedTarget: () => void;
  onSpendStarsToUnlockBatch: (cost: number) => void;
  onBatchQuizSolved: (quizId: string) => void;
  onNextQuiz: () => void;
}

export function UnlockStoryModal({
  targetTitle,
  pageNumber,
  rangeStart,
  rangeEnd,
  requiredQuizzes,
  solvedQuizzes,
  isUnlockedNow,
  hasTargetStory,
  rewardStars,
  quiz,
  language,
  isBedtime,
  onClose,
  onOpenUnlockedTarget,
  onSpendStarsToUnlockBatch,
  onBatchQuizSolved,
  onNextQuiz,
}: UnlockStoryModalProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    setSelectedIdx(null);
    setSubmitted(false);
  }, [quiz?.id]);

  const remainingQuizzes = Math.max(0, requiredQuizzes - solvedQuizzes);
  const starSkipCost = remainingQuizzes * 10;
  const canAffordWithStars = !isUnlockedNow && remainingQuizzes > 0 && rewardStars >= starSkipCost;
  const isCorrect = submitted && quiz && selectedIdx === quiz.correctIndex;
  const progressPct = requiredQuizzes > 0
    ? Math.min(100, Math.round((solvedQuizzes / requiredQuizzes) * 100))
    : 100;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-lg max-h-[90vh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden ${
          isBedtime
            ? 'bg-slate-900 border-slate-700 text-slate-100'
            : 'bg-white border-amber-200 text-slate-800'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`px-5 py-4 text-white flex items-center justify-between gap-3 ${
          isUnlockedNow
            ? 'bg-gradient-to-r from-emerald-600 to-teal-600'
            : 'bg-gradient-to-r from-amber-500 to-emerald-600'
        }`}>
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="p-2 rounded-2xl bg-white/20 shrink-0">
              {isUnlockedNow ? <Sparkles className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            </span>
            <div className="min-w-0">
              <h3 className="font-black text-base sm:text-lg truncate">
                {isUnlockedNow
                  ? (language === 'bn'
                      ? `পৃষ্ঠা ${pageNumber} (#${rangeStart}–#${rangeEnd}) আনলক হয়েছে!`
                      : `Page ${pageNumber} (#${rangeStart}–#${rangeEnd}) Unlocked!`)
                  : (language === 'bn'
                      ? `পৃষ্ঠা ${pageNumber} (#${rangeStart}–#${rangeEnd}) আনলক করুন`
                      : `Unlock Page ${pageNumber} (#${rangeStart}–#${rangeEnd})`)}
              </h3>
              <p className="text-[11px] sm:text-xs text-amber-50 truncate font-medium">
                {targetTitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 transition cursor-pointer shrink-0"
            aria-label={language === 'bn' ? 'বন্ধ করুন' : 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* Progressive Batch Quiz Meter */}
          <div
            className={`p-3.5 rounded-2xl border space-y-2.5 ${
              isUnlockedNow
                ? isBedtime
                  ? 'bg-emerald-950/60 border-emerald-700'
                  : 'bg-emerald-50 border-emerald-200'
                : isBedtime
                  ? 'bg-slate-800 border-slate-700'
                  : 'bg-amber-50 border-amber-200'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-black">
                {language === 'bn'
                  ? `এই ১৫টি গল্প খুলতে প্রয়োজন: ${requiredQuizzes}টি কুইজ`
                  : `Quizzes needed for these 15 stories: ${requiredQuizzes}`}
              </span>
              <span className={`px-2.5 py-0.5 rounded-lg text-xs font-black tabular-nums ${
                isUnlockedNow
                  ? 'bg-emerald-600 text-white'
                  : 'bg-amber-500 text-white'
              }`}>
                {solvedQuizzes} / {requiredQuizzes}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isUnlockedNow
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                    : 'bg-gradient-to-r from-amber-500 to-emerald-500'
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Step Check Dots */}
            {requiredQuizzes <= 12 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {Array.from({ length: requiredQuizzes }, (_, i) => {
                  const done = i < solvedQuizzes;
                  return (
                    <span
                      key={i}
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-lg text-[11px] font-black transition ${
                        done
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : isBedtime
                            ? 'bg-slate-700 text-slate-400 border border-slate-600'
                            : 'bg-white text-amber-800 border border-amber-300'
                      }`}
                    >
                      {done ? '✓' : i + 1}
                    </span>
                  );
                })}
              </div>
            )}

            {/* Optional Earned Stars Shortcut */}
            {!isUnlockedNow && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-amber-200/70 dark:border-slate-700">
                <span className="inline-flex items-center gap-1 text-xs font-bold tabular-nums opacity-90">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  {language === 'bn' ? `সংগৃহীত তারা: ${rewardStars}` : `Earned Stars: ${rewardStars}`}
                </span>
                {canAffordWithStars ? (
                  <button
                    type="button"
                    onClick={() => onSpendStarsToUnlockBatch(starSkipCost)}
                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-black shadow-sm flex items-center gap-1 cursor-pointer transition"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {language === 'bn'
                      ? `${starSkipCost} ⭐ দিয়ে সরাসরি খুলুন`
                      : `Unlock Now (${starSkipCost} ⭐)`}
                  </button>
                ) : (
                  <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300">
                    {language === 'bn'
                      ? `আরও ${remainingQuizzes}টি কুইজের সঠিক উত্তর দিন`
                      : `Solve ${remainingQuizzes} more ${remainingQuizzes === 1 ? 'quiz' : 'quizzes'}`}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Unlocked Success State */}
          {isUnlockedNow ? (
            <div className={`p-4 rounded-2xl border space-y-3 text-center ${
              isBedtime
                ? 'bg-emerald-950/50 border-emerald-700 text-emerald-100'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}>
              <p className="text-base font-black">
                {language === 'bn'
                  ? `🎉 মাশাআল্লাহ! #${rangeStart}–#${rangeEnd} এর ১৫টি গল্প আনলক হয়েছে!`
                  : `🎉 MashaAllah! All 15 stories (#${rangeStart}–#${rangeEnd}) are unlocked!`}
              </p>
              <p dir="rtl" className="font-serif text-lg font-bold">
                مَا شَاءَ اللَّهُ
              </p>
              {quiz && submitted && (
                <div className="text-xs text-left p-3 rounded-xl bg-white/70 dark:bg-slate-900/60 border border-emerald-200/80 dark:border-emerald-800 space-y-1">
                  <p className="font-medium leading-relaxed">{quiz.explanationBn}</p>
                  <span className="inline-flex items-center gap-1 font-bold opacity-85">
                    <BookOpen className="w-3.5 h-3.5" />
                    {quiz.referenceBn}
                  </span>
                </div>
              )}
              <button
                type="button"
                onClick={onOpenUnlockedTarget}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer transition"
              >
                <span>
                  {hasTargetStory
                    ? (language === 'bn' ? 'গল্পটি পড়ুন ও শুনুন' : 'Read & Listen to Story')
                    : (language === 'bn' ? `পৃষ্ঠা ${pageNumber}-এর গল্প দেখুন` : `Browse Page ${pageNumber}`)}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : quiz ? (
            /* Active Quiz Challenge */
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">
                  <Trophy className="w-4 h-4" />
                  <span>
                    {language === 'bn'
                      ? `কুইজ ধাপ ${Math.min(solvedQuizzes + 1, requiredQuizzes)} / ${requiredQuizzes}`
                      : `Quiz Step ${Math.min(solvedQuizzes + 1, requiredQuizzes)} / ${requiredQuizzes}`}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200">
                  {quiz.topic === 'aqidah'
                    ? (language === 'bn' ? 'আকিদা' : 'Aqidah')
                    : (language === 'bn' ? 'আমল' : 'Amal')}
                </span>
              </div>

              <h4 className="font-black text-sm sm:text-base leading-snug">
                {quiz.questionBn}
              </h4>

              <div className="space-y-2">
                {quiz.optionsBn.map((opt, idx) => {
                  const chosen = selectedIdx === idx;
                  const right = idx === quiz.correctIndex;
                  let cls = isBedtime
                    ? 'bg-slate-800 border-slate-700 text-slate-200 hover:border-emerald-500'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-emerald-400';

                  if (submitted) {
                    if (right) cls = 'bg-emerald-600 border-emerald-600 text-white';
                    else if (chosen && !right) cls = 'bg-rose-500 border-rose-500 text-white';
                    else cls = isBedtime ? 'bg-slate-800/50 border-slate-800 text-slate-500' : 'bg-slate-50 border-slate-100 text-slate-400';
                  } else if (chosen) {
                    cls = 'bg-emerald-100 dark:bg-emerald-900/60 border-emerald-500 text-emerald-900 dark:text-emerald-100 ring-2 ring-emerald-400/40';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setSelectedIdx(idx)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-semibold transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${cls}`}
                    >
                      <span>{opt}</span>
                      {submitted && right && <CheckCircle className="w-4 h-4 shrink-0" />}
                      {submitted && chosen && !right && <XCircle className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {!submitted ? (
                <button
                  type="button"
                  disabled={selectedIdx === null}
                  onClick={() => {
                    if (selectedIdx === null) return;
                    setSubmitted(true);
                    if (selectedIdx === quiz.correctIndex) {
                      void playQuizFeedbackAudio('correct');
                      onBatchQuizSolved(quiz.id);
                    } else {
                      void playQuizFeedbackAudio('wrong');
                    }
                  }}
                  className={`w-full py-3 rounded-xl font-black text-sm text-white transition ${
                    selectedIdx === null
                      ? 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed'
                      : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-lg cursor-pointer'
                  }`}
                >
                  {language === 'bn' ? 'উত্তর জমা দিন' : 'Submit Answer'}
                </button>
              ) : (
                <div
                  className={`p-3.5 rounded-2xl border space-y-2 text-xs ${
                    isCorrect
                      ? isBedtime
                        ? 'bg-emerald-950/60 border-emerald-700 text-emerald-200'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : isBedtime
                        ? 'bg-rose-950/50 border-rose-800 text-rose-200'
                        : 'bg-rose-50 border-rose-200 text-rose-900'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-black text-sm">
                        {isCorrect
                          ? (language === 'bn'
                              ? `🎉 সঠিক উত্তর! আরও ${remainingQuizzes}টি কুইজ বাকি আছে।`
                              : `🎉 Correct! ${remainingQuizzes} ${remainingQuizzes === 1 ? 'quiz' : 'quizzes'} remaining.`)
                          : (language === 'bn'
                              ? '❌ কোনো চিন্তা নেই, ইনশাআল্লাহ অন্য একটি কুইজ চেষ্টা করো।'
                              : '❌ No worries, InshaAllah try another quiz.')}
                      </p>
                      <p dir="rtl" className="font-serif text-base font-bold mt-0.5 opacity-95">
                        {isCorrect ? 'مَا شَاءَ اللَّهُ' : 'لَا بَأْسَ، إِنْ شَاءَ اللَّهُ'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void playQuizFeedbackAudio(isCorrect ? 'correct' : 'wrong')}
                      className={`p-1.5 rounded-lg shrink-0 cursor-pointer transition ${
                        isCorrect
                          ? 'bg-emerald-600/15 hover:bg-emerald-600/25 text-emerald-700 dark:text-emerald-200'
                          : 'bg-rose-600/15 hover:bg-rose-600/25 text-rose-700 dark:text-rose-200'
                      }`}
                      title={language === 'bn' ? 'আরবি অডিও শুনুন' : 'Replay Arabic audio'}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="leading-relaxed font-medium">{quiz.explanationBn}</p>
                  <div className="flex items-center justify-between gap-2 pt-1 flex-wrap">
                    <span className="inline-flex items-center gap-1 font-bold opacity-85">
                      <BookOpen className="w-3.5 h-3.5" />
                      {quiz.referenceBn}
                    </span>
                    <button
                      type="button"
                      onClick={onNextQuiz}
                      className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer"
                    >
                      {isCorrect
                        ? (language === 'bn'
                            ? `পরবর্তী কুইজ (${solvedQuizzes + 1}/${requiredQuizzes}) →`
                            : `Next Quiz (${solvedQuizzes + 1}/${requiredQuizzes}) →`)
                        : (language === 'bn' ? 'আরেকটি কুইজ খেলুন →' : 'Try Another Quiz →')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
