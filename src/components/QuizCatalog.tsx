import React, { useState, useMemo, useEffect } from "react";
import { CheckCircle, Trophy, Star, Sparkles, BookOpen, HelpCircle, XCircle, Volume2 } from "lucide-react";
import { playQuizFeedbackAudio } from "../utils/quizSound";

export interface QuizQuestion {
  id: string;
  topic: 'aqidah' | 'amal';
  questionBn: string;
  optionsBn: string[];
  correctIndex: number;
  referenceBn: string;
  explanationBn: string;
}

interface QuizCatalogProps {
  quizzes: QuizQuestion[];
  language: 'bn' | 'en';
  searchQuery: string;
  rewardStars: number;
  correctQuizIds: string[];
  isBedtime: boolean;
  onQuizCorrect: (quizId: string) => void;
}

const QUIZZES_PER_PAGE = 15;

export function QuizCatalog({
  quizzes,
  language,
  searchQuery,
  rewardStars,
  correctQuizIds,
  isBedtime,
  onQuizCorrect,
}: QuizCatalogProps) {
  const [topicFilter, setTopicFilter] = useState<'all' | 'aqidah' | 'amal'>('all');
  const [quizPage, setQuizPage] = useState<number>(1);
  const [selectedMap, setSelectedMap] = useState<Record<string, number>>({});
  const [submittedMap, setSubmittedMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setQuizPage(1);
  }, [topicFilter, searchQuery]);

  const correctSet = useMemo(() => new Set(correctQuizIds), [correctQuizIds]);

  const quizNumberMap = useMemo(() => {
    const map = new Map<string, number>();
    quizzes.forEach((item, idx) => map.set(item.id, idx + 1));
    return map;
  }, [quizzes]);

  const filteredQuizzes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return quizzes.filter((item) => {
      const matchTopic = topicFilter === 'all' || item.topic === topicFilter;
      if (!matchTopic) return false;
      if (!q) return true;
      return (
        item.questionBn.toLowerCase().includes(q) ||
        item.referenceBn.toLowerCase().includes(q) ||
        item.explanationBn.toLowerCase().includes(q)
      );
    });
  }, [quizzes, topicFilter, searchQuery]);

  const totalPages = Math.ceil(filteredQuizzes.length / QUIZZES_PER_PAGE) || 1;
  const pageItems = filteredQuizzes.slice(
    (quizPage - 1) * QUIZZES_PER_PAGE,
    quizPage * QUIZZES_PER_PAGE
  );

  const aqidahCount = useMemo(() => quizzes.filter((q) => q.topic === 'aqidah').length, [quizzes]);
  const amalCount = useMemo(() => quizzes.filter((q) => q.topic === 'amal').length, [quizzes]);

  const handleSubmit = (quiz: QuizQuestion) => {
    const chosen = selectedMap[quiz.id];
    if (chosen === undefined) return;
    setSubmittedMap((prev) => ({ ...prev, [quiz.id]: true }));
    if (chosen === quiz.correctIndex) {
      void playQuizFeedbackAudio('correct');
      onQuizCorrect(quiz.id);
    } else {
      void playQuizFeedbackAudio('wrong');
    }
  };

  const handleRetry = (quizId: string) => {
    setSelectedMap((prev) => {
      const next = { ...prev };
      delete next[quizId];
      return next;
    });
    setSubmittedMap((prev) => ({ ...prev, [quizId]: false }));
  };

  return (
    <div className="space-y-6">
      {/* Reward Summary Banner */}
      <div className="rounded-3xl p-5 sm:p-6 bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-600 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-100" />
            <h3 className="text-lg sm:text-xl font-black">
              {language === 'bn' ? 'ইসলামিক কুইজ ও রিওয়ার্ড চ্যালেঞ্জ' : 'Islamic Quiz & Reward Challenge'}
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-amber-50 font-medium">
            {language === 'bn'
              ? 'প্রতিটি সঠিক উত্তরে পাবেন +১০টি তারা ⭐! সেই তারা দিয়ে ১৬নং থেকে পরবর্তী গল্পগুলো খুলতে পারবেন।'
              : 'Earn +10 Stars ⭐ for each correct answer to unlock stories #16 and beyond.'}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl px-4 py-2.5 text-center">
            <div className="flex items-center justify-center gap-1 text-lg sm:text-xl font-black tabular-nums">
              <Star className="w-5 h-5 fill-amber-200 text-amber-200" />
              <span>{rewardStars}</span>
            </div>
            <div className="text-[11px] font-bold text-amber-100">
              {language === 'bn' ? 'আপনার তারা' : 'Your Stars'}
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl px-4 py-2.5 text-center">
            <div className="text-lg sm:text-xl font-black tabular-nums">
              {correctQuizIds.length}/{quizzes.length}
            </div>
            <div className="text-[11px] font-bold text-amber-100">
              {language === 'bn' ? 'সম্পন্ন কুইজ' : 'Solved'}
            </div>
          </div>
        </div>
      </div>

      {/* Topic Filter Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTopicFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
              topicFilter === 'all'
                ? 'bg-emerald-600 text-white shadow'
                : isBedtime
                  ? 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                  : 'bg-white border border-emerald-200 text-emerald-800 hover:bg-emerald-50'
            }`}
          >
            {language === 'bn' ? `সব কুইজ (${quizzes.length})` : `All Quizzes (${quizzes.length})`}
          </button>
          <button
            type="button"
            onClick={() => setTopicFilter('aqidah')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
              topicFilter === 'aqidah'
                ? 'bg-teal-600 text-white shadow'
                : isBedtime
                  ? 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                  : 'bg-white border border-teal-200 text-teal-800 hover:bg-teal-50'
            }`}
          >
            {language === 'bn' ? `✨ আকিদা ও বিশ্বাস (${aqidahCount})` : `✨ Aqidah (${aqidahCount})`}
          </button>
          <button
            type="button"
            onClick={() => setTopicFilter('amal')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
              topicFilter === 'amal'
                ? 'bg-amber-500 text-white shadow'
                : isBedtime
                  ? 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                  : 'bg-white border border-amber-200 text-amber-800 hover:bg-amber-50'
            }`}
          >
            {language === 'bn' ? `🕌 আমল ও আদব (${amalCount})` : `🕌 Amal & Manners (${amalCount})`}
          </button>
        </div>

        <span className={`text-xs font-bold ${isBedtime ? 'text-slate-400' : 'text-slate-500'}`}>
          {language === 'bn'
            ? `মোট দেখাচ্ছে: ${filteredQuizzes.length}টি কুইজ`
            : `Showing ${filteredQuizzes.length} quizzes`}
        </span>
      </div>

      {/* Quiz Cards Grid */}
      {pageItems.length === 0 ? (
        <div className="text-center py-16 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8">
          <HelpCircle className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
          <p className="font-bold text-slate-600 dark:text-slate-300">
            {language === 'bn' ? 'এই অনুসন্ধানে কোনো কুইজ পাওয়া যায়নি।' : 'No quizzes matched your search.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {pageItems.map((quiz, idx) => {
            const globalNum = quizNumberMap.get(quiz.id) ?? (quizPage - 1) * QUIZZES_PER_PAGE + idx + 1;
            const chosen = selectedMap[quiz.id];
            const isSubmitted = Boolean(submittedMap[quiz.id]);
            const alreadyRewarded = correctSet.has(quiz.id);
            const isCorrectNow = isSubmitted && chosen === quiz.correctIndex;

            return (
              <div
                key={quiz.id}
                className={`rounded-3xl border-2 p-5 shadow-sm flex flex-col justify-between gap-4 transition ${
                  alreadyRewarded
                    ? isBedtime
                      ? 'bg-emerald-950/30 border-emerald-700/70'
                      : 'bg-emerald-50/50 border-emerald-300'
                    : isBedtime
                      ? 'bg-slate-900 border-slate-800'
                      : 'bg-white border-emerald-100'
                }`}
              >
                <div className="space-y-3">
                  {/* Header badges */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-xl text-[11px] font-black bg-emerald-600 text-white">
                        #{globalNum}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-extrabold ${
                          quiz.topic === 'aqidah'
                            ? 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200'
                        }`}
                      >
                        {quiz.topic === 'aqidah'
                          ? (language === 'bn' ? 'আকিদা' : 'Aqidah')
                          : (language === 'bn' ? 'আমল ও আদব' : 'Amal')}
                      </span>
                    </div>

                    {alreadyRewarded ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-2.5 py-1 rounded-full">
                        <CheckCircle className="w-3.5 h-3.5" />
                        {language === 'bn' ? '+১০ ⭐ অর্জিত' : '+10 ⭐ Earned'}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-900/50 px-2.5 py-1 rounded-full">
                        <Sparkles className="w-3 h-3" />
                        {language === 'bn' ? 'সঠিক উত্তরে +১০ ⭐' : '+10 ⭐'}
                      </span>
                    )}
                  </div>

                  {/* Question */}
                  <h4 className={`text-sm sm:text-base font-black leading-snug ${isBedtime ? 'text-white' : 'text-slate-900'}`}>
                    {quiz.questionBn}
                  </h4>

                  {/* Options */}
                  <div className="space-y-2">
                    {quiz.optionsBn.map((opt, oIdx) => {
                      const isChosen = chosen === oIdx;
                      const isRight = oIdx === quiz.correctIndex;
                      let btnStyle = isBedtime
                        ? 'bg-slate-800 border-slate-700 text-slate-200 hover:border-emerald-500'
                        : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-emerald-400 hover:bg-emerald-50/40';

                      if (isSubmitted) {
                        if (isRight) {
                          btnStyle = 'bg-emerald-600 border-emerald-600 text-white shadow-sm';
                        } else if (isChosen && !isRight) {
                          btnStyle = 'bg-rose-500 border-rose-500 text-white shadow-sm';
                        } else {
                          btnStyle = isBedtime
                            ? 'bg-slate-800/50 border-slate-800 text-slate-500 opacity-70'
                            : 'bg-slate-50 border-slate-100 text-slate-400 opacity-70';
                        }
                      } else if (isChosen) {
                        btnStyle = 'bg-emerald-100 dark:bg-emerald-900/60 border-emerald-500 text-emerald-900 dark:text-emerald-100 font-extrabold ring-2 ring-emerald-400/40';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={isSubmitted}
                          onClick={() => setSelectedMap((prev) => ({ ...prev, [quiz.id]: oIdx }))}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-semibold transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {isSubmitted && isRight && <CheckCircle className="w-4 h-4 shrink-0" />}
                          {isSubmitted && isChosen && !isRight && <XCircle className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Action / Explanation */}
                <div>
                  {!isSubmitted ? (
                    <button
                      type="button"
                      disabled={chosen === undefined}
                      onClick={() => handleSubmit(quiz)}
                      className={`w-full py-2.5 rounded-xl font-extrabold text-xs sm:text-sm text-white transition ${
                        chosen === undefined
                          ? 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed'
                          : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-md cursor-pointer'
                      }`}
                    >
                      {language === 'bn' ? 'উত্তর যাচাই করুন' : 'Check Answer'}
                    </button>
                  ) : (
                    <div
                      className={`p-3.5 rounded-2xl border space-y-2 text-xs ${
                        isCorrectNow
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
                            {isCorrectNow
                              ? (alreadyRewarded
                                  ? (language === 'bn' ? '🎉 মাশাআল্লাহ! একদম সঠিক উত্তর!' : '🎉 MashaAllah! Correct!')
                                  : (language === 'bn' ? '🎉 মাশাআল্লাহ! সঠিক উত্তর! +১০ তারা রিওয়ার্ড!' : '🎉 Correct! +10 Stars!'))
                              : (language === 'bn' ? '❌ কোনো চিন্তা নেই, ইনশাআল্লাহ আবার পারবে!' : '❌ No worries, InshaAllah try again!')}
                          </p>
                          <p dir="rtl" className="font-serif text-base font-bold mt-0.5 opacity-95">
                            {isCorrectNow ? 'مَا شَاءَ اللَّهُ' : 'لَا بَأْسَ، إِنْ شَاءَ اللَّهُ'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void playQuizFeedbackAudio(isCorrectNow ? 'correct' : 'wrong')}
                          className={`p-1.5 rounded-lg shrink-0 cursor-pointer transition ${
                            isCorrectNow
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
                        {!isCorrectNow && (
                          <button
                            type="button"
                            onClick={() => handleRetry(quiz.id)}
                            className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer"
                          >
                            {language === 'bn' ? 'আবার চেষ্টা করুন' : 'Try Again'}
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination (15 per page) */}
      {totalPages > 1 && (
        <div className="flex flex-col items-center gap-2 mt-6 py-3">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            {language === 'bn'
              ? `পৃষ্ঠা ${quizPage} / ${totalPages} (প্রতি পেজে ১৫টি কুইজ)`
              : `Page ${quizPage} of ${totalPages} (15 per page)`}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setQuizPage((p) => Math.max(p - 1, 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={quizPage === 1}
              className="px-3.5 py-2 rounded-xl bg-emerald-100 dark:bg-slate-800 text-emerald-800 dark:text-emerald-300 font-bold text-xs disabled:opacity-40 disabled:cursor-not-allowed hover:bg-emerald-200 transition cursor-pointer"
            >
              {language === 'bn' ? '← পূর্ববর্তী' : '← Prev'}
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              if (
                page === 1 ||
                page === totalPages ||
                (page >= quizPage - 1 && page <= quizPage + 1)
              ) {
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => {
                      setQuizPage(page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-9 h-9 rounded-xl font-black text-xs transition cursor-pointer ${
                      quizPage === page
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-emerald-200 dark:border-slate-700 hover:bg-emerald-50'
                    }`}
                  >
                    {page}
                  </button>
                );
              } else if (page === quizPage - 2 || page === quizPage + 2) {
                return (
                  <span key={page} className="text-slate-400 font-bold px-1">
                    ...
                  </span>
                );
              }
              return null;
            })}

            <button
              type="button"
              onClick={() => {
                setQuizPage((p) => Math.min(p + 1, totalPages));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={quizPage === totalPages}
              className="px-3.5 py-2 rounded-xl bg-emerald-100 dark:bg-slate-800 text-emerald-800 dark:text-emerald-300 font-bold text-xs disabled:opacity-40 disabled:cursor-not-allowed hover:bg-emerald-200 transition cursor-pointer"
            >
              {language === 'bn' ? 'পরবর্তী →' : 'Next →'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
