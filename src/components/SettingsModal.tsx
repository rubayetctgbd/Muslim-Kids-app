import React, { useState } from "react";
import {
  Settings,
  X,
  Volume2,
  VolumeX,
  Globe,
  Moon,
  Sun,
  Mic,
  Gauge,
  HardDrive,
  Trash2,
  Shield,
  Check,
  Smile,
} from "lucide-react";

interface SettingsModalProps {
  language: "bn" | "en";
  isBedtime: boolean;
  welcomeSoundEnabled: boolean;
  floatingCartoonsEnabled: boolean;
  voiceGender: "female" | "male";
  voiceStyle: "adult" | "child";
  speechRate: number;
  savedOfflineAudioCount: number;
  onClose: () => void;
  onToggleWelcomeSound: (enabled: boolean) => void;
  onToggleFloatingCartoons: (enabled: boolean) => void;
  onChangeLanguage: (lang: "bn" | "en") => void;
  onToggleBedtime: (bedtime: boolean) => void;
  onChangeVoiceGender: (gender: "female" | "male") => void;
  onChangeVoiceStyle: (style: "adult" | "child") => void;
  onChangeSpeechRate: (rate: number) => void;
  onClearOfflineAudio: () => Promise<void>;
  onOpenPrivacyPolicy: () => void;
  isAdminMode: boolean;
  onToggleAdminMode: (enabled: boolean) => void;
}

export function SettingsModal({
  language,
  isBedtime,
  welcomeSoundEnabled,
  floatingCartoonsEnabled,
  voiceGender,
  voiceStyle,
  speechRate,
  savedOfflineAudioCount,
  onClose,
  onToggleWelcomeSound,
  onToggleFloatingCartoons,
  onChangeLanguage,
  onToggleBedtime,
  onChangeVoiceGender,
  onChangeVoiceStyle,
  onChangeSpeechRate,
  onClearOfflineAudio,
  onOpenPrivacyPolicy,
  isAdminMode,
  onToggleAdminMode,
}: SettingsModalProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [clearedDone, setClearedDone] = useState(false);

  const speedOptions = [
    { value: 0.75, labelBn: "ধীরে (০.৭৫×)", labelEn: "Slow (0.75×)" },
    { value: 0.9, labelBn: "স্বাভাবিক (০.৯×)", labelEn: "Normal (0.9×)" },
    { value: 1.0, labelBn: "মাঝারি (১.০×)", labelEn: "Medium (1.0×)" },
    { value: 1.2, labelBn: "দ্রুত (১.২×)", labelEn: "Fast (1.2×)" },
  ];

  const handleClearAudio = async () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    setClearing(true);
    await onClearOfflineAudio();
    setClearing(false);
    setConfirmClear(false);
    setClearedDone(true);
    window.setTimeout(() => setClearedDone(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-lg max-h-[90vh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden ${
          isBedtime
            ? "bg-slate-900 border-slate-700 text-slate-100"
            : "bg-white border-emerald-200 text-slate-800"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-2xl bg-white/20 shrink-0">
              <Settings className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-black text-base sm:text-lg leading-tight">
                {language === "bn" ? "অ্যাপ সেটিংস" : "App Settings"}
              </h3>
              <p className="text-[11px] sm:text-xs text-emerald-50 font-medium">
                {language === "bn"
                  ? "সাউন্ড, কণ্ঠ, ভাষা ও পড়ার পরিবেশ নিয়ন্ত্রণ করুন"
                  : "Manage welcome sound, voice, language & display"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 transition cursor-pointer shrink-0"
            aria-label={language === "bn" ? "বন্ধ করুন" : "Close"}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Settings List */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* 1. Welcome Sound ON/OFF */}
          <div
            className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
              isBedtime
                ? "bg-slate-800/80 border-slate-700"
                : "bg-emerald-50/70 border-emerald-200/80"
            }`}
          >
            <div className="flex items-start gap-3 min-w-0">
              <span
                className={`p-2 rounded-xl shrink-0 mt-0.5 ${
                  welcomeSoundEnabled
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-300"
                }`}
              >
                {welcomeSoundEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </span>
              <div className="min-w-0">
                <p className="font-black text-sm">
                  {language === "bn" ? "ওয়েলকাম সাউন্ড" : "Welcome Sound"}
                </p>
                <p className="text-xs opacity-75 leading-snug mt-0.5">
                  {language === "bn"
                    ? "অ্যাপে প্রবেশ করার সময় স্বাগতম অডিও বাজবে কিনা নির্ধারণ করুন"
                    : "Play greeting audio automatically when opening the app"}
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={welcomeSoundEnabled}
              onClick={() => onToggleWelcomeSound(!welcomeSoundEnabled)}
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                welcomeSoundEnabled
                  ? "bg-emerald-600"
                  : "bg-slate-300 dark:bg-slate-600"
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                  welcomeSoundEnabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* 1b. Floating Screen Cartoons ON/OFF */}
          <div
            className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
              isBedtime
                ? "bg-slate-800/80 border-slate-700"
                : "bg-amber-50/70 border-amber-200/80"
            }`}
          >
            <div className="flex items-start gap-3 min-w-0">
              <span
                className={`p-2 rounded-xl shrink-0 mt-0.5 ${
                  floatingCartoonsEnabled
                    ? "bg-amber-500 text-white"
                    : "bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-300"
                }`}
              >
                <Smile className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="font-black text-sm">
                  {language === "bn" ? "স্ক্রিনে ভাসমান কার্টুন" : "Floating Screen Cartoons"}
                </p>
                <p className="text-xs opacity-75 leading-snug mt-0.5">
                  {language === "bn"
                    ? "স্ক্রিনে প্রতি ৩ সেকেন্ড পর পর ভেসে ওঠা বাচ্চাদের কার্টুন চালু বা বন্ধ করুন"
                    : "Show or hide floating cartoon kids moving across the screen"}
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={floatingCartoonsEnabled}
              onClick={() => onToggleFloatingCartoons(!floatingCartoonsEnabled)}
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                floatingCartoonsEnabled
                  ? "bg-amber-500"
                  : "bg-slate-300 dark:bg-slate-600"
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                  floatingCartoonsEnabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* 2. Language Selection */}
          <div
            className={`p-4 rounded-2xl border space-y-2.5 ${
              isBedtime
                ? "bg-slate-800/80 border-slate-700"
                : "bg-slate-50 border-slate-200"
            }`}
          >
            <div className="flex items-center gap-2 font-black text-sm">
              <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>{language === "bn" ? "ভাষা (Language)" : "App Language"}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChangeLanguage("bn")}
                className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-bold border-2 transition cursor-pointer ${
                  language === "bn"
                    ? "bg-emerald-600 border-emerald-600 text-white shadow-sm"
                    : isBedtime
                      ? "bg-slate-900 border-slate-700 text-slate-300 hover:border-emerald-500"
                      : "bg-white border-slate-200 text-slate-700 hover:border-emerald-400"
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => onChangeLanguage("en")}
                className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-bold border-2 transition cursor-pointer ${
                  language === "en"
                    ? "bg-emerald-600 border-emerald-600 text-white shadow-sm"
                    : isBedtime
                      ? "bg-slate-900 border-slate-700 text-slate-300 hover:border-emerald-500"
                      : "bg-white border-slate-200 text-slate-700 hover:border-emerald-400"
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* 3. Theme (Light / Night Mode) */}
          <div
            className={`p-4 rounded-2xl border space-y-2.5 ${
              isBedtime
                ? "bg-slate-800/80 border-slate-700"
                : "bg-slate-50 border-slate-200"
            }`}
          >
            <div className="flex items-center gap-2 font-black text-sm">
              {isBedtime ? (
                <Moon className="w-4 h-4 text-amber-400" />
              ) : (
                <Sun className="w-4 h-4 text-amber-500" />
              )}
              <span>{language === "bn" ? "পড়ার থিম (Theme)" : "Display Theme"}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onToggleBedtime(false)}
                className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-bold border-2 transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  !isBedtime
                    ? "bg-emerald-600 border-emerald-600 text-white shadow-sm"
                    : "bg-slate-900 border-slate-700 text-slate-300 hover:border-emerald-500"
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>{language === "bn" ? "দিনের আলো" : "Light Mode"}</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleBedtime(true)}
                className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-bold border-2 transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  isBedtime
                    ? "bg-indigo-600 border-indigo-500 text-white shadow-sm"
                    : "bg-white border-slate-200 text-slate-700 hover:border-indigo-400"
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>{language === "bn" ? "রাতের মোড" : "Night Mode"}</span>
              </button>
            </div>
          </div>

          {/* 4. Story Voice & Playback Speed */}
          <div
            className={`p-4 rounded-2xl border space-y-3 ${
              isBedtime
                ? "bg-slate-800/80 border-slate-700"
                : "bg-slate-50 border-slate-200"
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 font-black text-sm">
                <Mic className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{language === "bn" ? "গল্প ও দুআর কণ্ঠস্বর" : "Narration Voice"}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-extrabold bg-emerald-600 text-white shadow-xs">
                <span>🧒</span>
                <span>{language === "bn" ? "বাচ্চার মিষ্টি কণ্ঠ (সক্রিয়)" : "Child Voice (Active)"}</span>
              </span>
            </div>

            <p className="text-xs opacity-75 leading-snug">
              {language === "bn"
                ? "সব গল্প, ভিডিও গল্প ও দুআ এখন এই একটি সুন্দর বাচ্চার কণ্ঠেই শোনা যাবে।"
                : "All stories, video stories, and duas play in this gentle child voice."}
            </p>

            <div className="pt-1 border-t border-slate-200/70 dark:border-slate-700 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold opacity-80">
                <Gauge className="w-3.5 h-3.5" />
                <span>{language === "bn" ? "অডিও বলার গতি:" : "Reading Speed:"}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {speedOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChangeSpeechRate(opt.value)}
                    className={`py-1.5 px-2 rounded-xl text-[11px] font-bold border transition cursor-pointer ${
                      Math.abs(speechRate - opt.value) < 0.01
                        ? "bg-emerald-600 border-emerald-600 text-white shadow-xs"
                        : isBedtime
                          ? "bg-slate-900 border-slate-700 text-slate-300 hover:border-emerald-500"
                          : "bg-white border-slate-200 text-slate-700 hover:border-emerald-400"
                    }`}
                  >
                    {language === "bn" ? opt.labelBn : opt.labelEn}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 5. Offline Storage & Privacy Policy */}
          <div
            className={`p-4 rounded-2xl border space-y-3 ${
              isBedtime
                ? "bg-slate-800/80 border-slate-700"
                : "bg-slate-50 border-slate-200"
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                <HardDrive className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {language === "bn"
                    ? `অফলাইন অডিও সংরক্ষিত: ${savedOfflineAudioCount}টি`
                    : `Saved Offline Audio: ${savedOfflineAudioCount}`}
                </span>
              </div>

              {clearedDone ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <Check className="w-3.5 h-3.5" />
                  {language === "bn" ? "পরিষ্কার হয়েছে" : "Cleared"}
                </span>
              ) : savedOfflineAudioCount > 0 ? (
                <button
                  type="button"
                  disabled={clearing}
                  onClick={handleClearAudio}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                    confirmClear
                      ? "bg-rose-600 hover:bg-rose-700 text-white"
                      : isBedtime
                        ? "bg-slate-900 border border-slate-700 text-rose-300 hover:bg-rose-950/50"
                        : "bg-white border border-rose-200 text-rose-700 hover:bg-rose-50"
                  }`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>
                    {clearing
                      ? (language === "bn" ? "মুছছে..." : "Clearing...")
                      : confirmClear
                        ? (language === "bn" ? "নিশ্চিত? আবার চাপুন" : "Tap again to confirm")
                        : (language === "bn" ? "ক্যাশ পরিষ্কার করুন" : "Clear Cache")}
                  </span>
                </button>
              ) : null}
            </div>

            {/* Admin Mode Toggle */}
            <div className="pt-2 border-t border-slate-200/70 dark:border-slate-700 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs sm:text-sm font-black">
                  {language === "bn" ? "অ্যাডমিন এডিট মোড" : "Admin Edit Mode"}
                </div>
                <p className="text-[11px] opacity-70 leading-snug">
                  {language === "bn"
                    ? "চালু করলে ওজু-নামাজ, ৯৯টি নাম, ব্যাজ ও নিচের শর্টকাট এডিট/ডিলিট করতে পারবেন।"
                    : "Enable to add, edit, or delete steps, names, badges, and shortcuts."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleAdminMode(!isAdminMode)}
                className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${
                  isAdminMode
                    ? "bg-emerald-600 text-white shadow-sm"
                    : isBedtime
                      ? "bg-slate-800 border border-slate-700 text-slate-300"
                      : "bg-white border border-slate-300 text-slate-700"
                }`}
              >
                {isAdminMode
                  ? language === "bn" ? "চালু আছে" : "ON"
                  : language === "bn" ? "বন্ধ" : "OFF"}
              </button>
            </div>

            <div className="pt-2 border-t border-slate-200/70 dark:border-slate-700 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPrivacyPolicy();
                }}
                className={`w-full py-2 px-3 rounded-xl text-xs sm:text-sm font-bold border inline-flex items-center justify-center gap-2 transition cursor-pointer ${
                  isBedtime
                    ? "bg-slate-900 border-slate-700 text-emerald-300 hover:bg-slate-800"
                    : "bg-white border-emerald-200 text-emerald-800 hover:bg-emerald-50"
                }`}
              >
                <Shield className="w-4 h-4" />
                <span>{language === "bn" ? "গোপনীয়তা নীতি (Privacy Policy)" : "Privacy Policy"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
