import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Settings,
  Volume2,
  VolumeX,
  Globe,
  Moon,
  Sun,
  Gauge,
  HardDrive,
  Trash2,
  Shield,
  Check,
  Smile,
  Type,
  Lock,
  LogOut,
  ShieldCheck,
  KeyRound,
  Download,
  Loader2,
  Smartphone,
} from "lucide-react";
import { AdminCategoryManager, type CategoryOptionConfig } from "./AdminCategoryManager";

interface SettingsPageProps {
  language: "bn" | "en";
  isBedtime: boolean;
  welcomeSoundEnabled: boolean;
  floatingCartoonsEnabled: boolean;
  speechRate: number;
  appFontSize: "sm" | "md" | "lg" | "xl";
  savedOfflineAudioCount: number;
  isAdmin: boolean;
  adminEmail: string;
  adminToken: string | null;
  categories: CategoryOptionConfig[];
  onBack: () => void;
  onToggleWelcomeSound: (enabled: boolean) => void;
  onToggleFloatingCartoons: (enabled: boolean) => void;
  onChangeLanguage: (lang: "bn" | "en") => void;
  onToggleBedtime: (bedtime: boolean) => void;
  onChangeSpeechRate: (rate: number) => void;
  onChangeAppFontSize: (size: "sm" | "md" | "lg" | "xl") => void;
  onClearOfflineAudio: () => Promise<void>;
  onOpenPrivacyPolicy: () => void;
  onApkStatsUpdated?: () => void;
  onAdminAuthenticated: (token: string, email: string) => void;
  onAdminLogout: () => Promise<void>;
  onChangeCategories: (next: CategoryOptionConfig[]) => void;
}

export function SettingsPage({
  language,
  isBedtime,
  welcomeSoundEnabled,
  floatingCartoonsEnabled,
  speechRate,
  appFontSize,
  savedOfflineAudioCount,
  isAdmin,
  adminEmail,
  adminToken,
  categories,
  onBack,
  onToggleWelcomeSound,
  onToggleFloatingCartoons,
  onChangeLanguage,
  onToggleBedtime,
  onChangeSpeechRate,
  onChangeAppFontSize,
  onClearOfflineAudio,
  onOpenPrivacyPolicy,
  onApkStatsUpdated,
  onAdminAuthenticated,
  onAdminLogout,
  onChangeCategories,
}: SettingsPageProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [clearedDone, setClearedDone] = useState(false);

  // Admin Login / Setup state (password strictly verified on server; token kept only in React memory)
  const [authStatusLoading, setAuthStatusLoading] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");
  const [authBusy, setAuthBusy] = useState(false);

  // Owner-only Source Code ZIP download state
  const [downloadingZip, setDownloadingZip] = useState(false);
  const [zipMessage, setZipMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Owner-only APK Download Counter & Link state
  const [apkCountInput, setApkCountInput] = useState("0");
  const [apkUrlInput, setApkUrlInput] = useState("");
  const [apkSaving, setApkSaving] = useState(false);
  const [apkMessage, setApkMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const headers: Record<string, string> = {};
        if (adminToken) headers.Authorization = `Bearer ${adminToken}`;
        const res = await fetch("/api/admin/status", { headers });
        const data = await res.json();
        if (active && data?.success) {
          setNeedsSetup(Boolean(data.needsSetup));
        }
      } catch {
      } finally {
        if (active) setAuthStatusLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [adminToken]);

  useEffect(() => {
    if (!isAdmin || !adminToken) return;
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/apk-downloads", {
          headers: { Authorization: `Bearer ${adminToken}` },
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = await res.json();
        if (active && data?.success) {
          setApkCountInput(String(data.count ?? 0));
          setApkUrlInput(typeof data.apkUrl === "string" ? data.apkUrl : "");
        }
      } catch {}
    })();
    return () => {
      active = false;
    };
  }, [isAdmin, adminToken]);

  const handleSaveApkStats = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken || apkSaving) return;
    setApkSaving(true);
    setApkMessage(null);
    try {
      const res = await fetch("/api/admin/apk-downloads", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          count: Number(apkCountInput || 0),
          apkUrl: apkUrlInput.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        setApkMessage({
          type: "err",
          text:
            data?.error ||
            (language === "bn" ? "সংরক্ষণ করা যায়নি।" : "Could not save settings."),
        });
        return;
      }
      setApkCountInput(String(data.count ?? 0));
      setApkUrlInput(data.apkUrl || "");
      onApkStatsUpdated?.();
      setApkMessage({
        type: "ok",
        text:
          language === "bn"
            ? "APK ডাউনলোড কাউন্টার ও লিংক সফলভাবে সংরক্ষিত হয়েছে।"
            : "APK download counter and link saved successfully.",
      });
    } catch {
      setApkMessage({
        type: "err",
        text: language === "bn" ? "সার্ভারে সংযোগ ব্যর্থ হয়েছে।" : "Unable to reach server.",
      });
    } finally {
      setApkSaving(false);
    }
  };

  const speedOptions = [
    { value: 0.75, labelBn: "ধীরে (০.৭৫×)", labelEn: "Slow (0.75×)" },
    { value: 0.9, labelBn: "স্বাভাবিক (০.৯×)", labelEn: "Normal (0.9×)" },
    { value: 1.0, labelBn: "মাঝারি (১.০×)", labelEn: "Medium (1.0×)" },
    { value: 1.2, labelBn: "দ্রুত (১.২×)", labelEn: "Fast (1.2×)" },
  ];

  const fontSizeOptions: Array<{
    key: "sm" | "md" | "lg" | "xl";
    labelBn: string;
    labelEn: string;
    pct: string;
  }> = [
    { key: "sm", labelBn: "ছোট", labelEn: "Small", pct: "92%" },
    { key: "md", labelBn: "স্বাভাবিক", labelEn: "Normal", pct: "100%" },
    { key: "lg", labelBn: "বড়", labelEn: "Large", pct: "112%" },
    { key: "xl", labelBn: "অনেক বড়", labelEn: "XL", pct: "124%" },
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

  const handleDownloadSourceZip = async () => {
    if (!adminToken || downloadingZip) return;
    setDownloadingZip(true);
    setZipMessage(null);
    try {
      const res = await fetch("/api/admin/export-source", {
        method: "GET",
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (!res.ok) {
        let errText =
          language === "bn" ? "ZIP ফাইল তৈরি করা যায়নি।" : "Could not generate ZIP archive.";
        try {
          const data = await res.json();
          if (data?.error) errText = data.error;
        } catch {}
        setZipMessage({ type: "err", text: errText });
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "muslim-kids-source-code.zip";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 10000);
      setZipMessage({
        type: "ok",
        text:
          language === "bn"
            ? "সম্পূর্ণ সোর্স কোড ZIP ডাউনলোড শুরু হয়েছে।"
            : "Complete source code ZIP download started.",
      });
    } catch {
      setZipMessage({
        type: "err",
        text:
          language === "bn"
            ? "ডাউনলোডের সময় সার্ভারে সংযোগ ব্যর্থ হয়েছে।"
            : "Failed to connect to server for download.",
      });
    } finally {
      setDownloadingZip(false);
    }
  };

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthSuccess("");

    const trimmedEmail = emailInput.trim().toLowerCase();
    if (!trimmedEmail || !passwordInput) {
      setAuthError(
        language === "bn" ? "ইমেইল ও পাসওয়ার্ড দুটিই লিখুন।" : "Please enter both email and password."
      );
      return;
    }

    if (needsSetup) {
      if (passwordInput.length < 6) {
        setAuthError(
          language === "bn"
            ? "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।"
            : "Password must be at least 6 characters."
        );
        return;
      }
      if (passwordInput !== confirmPasswordInput) {
        setAuthError(
          language === "bn" ? "দুটি পাসওয়ার্ড এক হয়নি।" : "Passwords do not match."
        );
        return;
      }
    }

    setAuthBusy(true);
    try {
      const endpoint = needsSetup ? "/api/admin/setup" : "/api/admin/login";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail, password: passwordInput }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success || !data?.token) {
        setAuthError(
          data?.error ||
            (language === "bn" ? "লগইন সফল হয়নি।" : "Login failed.")
        );
        if (data?.needsSetup) setNeedsSetup(true);
        return;
      }
      setNeedsSetup(false);
      setPasswordInput("");
      setConfirmPasswordInput("");
      setAuthSuccess(
        language === "bn"
          ? "অ্যাডমিন লগইন সফল হয়েছে! এখন সব কিছু এডিট, ডিলিট ও নতুন যোগ করতে পারবেন।"
          : "Admin signed in! You can now add, edit, and delete content across the app."
      );
      onAdminAuthenticated(data.token, data.email);
    } catch {
      setAuthError(
        language === "bn" ? "সার্ভারে সংযোগ করা যাচ্ছে না।" : "Unable to reach server."
      );
    } finally {
      setAuthBusy(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 pb-28 md:pb-14 space-y-5">
      {/* Top Page Header */}
      <div
        className={`rounded-3xl border p-5 shadow-md flex items-center justify-between gap-3 ${
          isBedtime
            ? "bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border-emerald-800/70 text-white"
            : "bg-gradient-to-r from-emerald-600 to-teal-600 border-emerald-500 text-white"
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="p-2.5 rounded-2xl bg-white/20 hover:bg-white/30 transition cursor-pointer shrink-0"
            aria-label={language === "bn" ? "ফিরে যান" : "Back"}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h2 className="text-xl sm:text-2xl font-black flex items-center gap-2 leading-tight">
              <Settings className="w-5 h-5 shrink-0" />
              <span>{language === "bn" ? "অ্যাপ সেটিংস" : "App Settings"}</span>
            </h2>
            <p className="text-xs sm:text-sm text-emerald-50/90 mt-0.5">
              {language === "bn"
                ? "লেখার সাইজ, সাউন্ড, ভাষা, থিম এবং অ্যাডমিন লগইন নিয়ন্ত্রণ করুন"
                : "Adjust text size, sound, language, theme & admin access"}
            </p>
          </div>
        </div>
      </div>

      {/* 1. Global Text Size Control */}
      <div
        className={`p-5 rounded-3xl border shadow-sm space-y-3 ${
          isBedtime
            ? "bg-slate-900 border-slate-800 text-slate-100"
            : "bg-white border-emerald-100 text-slate-800"
        }`}
      >
        <div className="flex items-center gap-2.5 font-black text-base">
          <span className="p-2 rounded-xl bg-emerald-600 text-white">
            <Type className="w-4 h-4" />
          </span>
          <div>
            <div>{language === "bn" ? "অ্যাপের লেখার সাইজ (ছোট / বড়)" : "App Text Size"}</div>
            <p className="text-xs font-medium opacity-70">
              {language === "bn"
                ? "পুরো অ্যাপের লেখা আপনার সুবিধা মতো ছোট বা বড় করুন"
                : "Resize text comfortably across the entire app"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {fontSizeOptions.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => onChangeAppFontSize(opt.key)}
              className={`py-2.5 px-3 rounded-2xl border-2 text-xs sm:text-sm font-black transition cursor-pointer flex flex-col items-center gap-0.5 ${
                appFontSize === opt.key
                  ? "bg-emerald-600 border-emerald-600 text-white shadow-sm"
                  : isBedtime
                    ? "bg-slate-800 border-slate-700 text-slate-200 hover:border-emerald-500"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-400"
              }`}
            >
              <span>{language === "bn" ? opt.labelBn : opt.labelEn}</span>
              <span className="text-[10px] opacity-80">{opt.pct}</span>
            </button>
          ))}
        </div>

        <div
          className={`px-3.5 py-2.5 rounded-2xl border text-xs sm:text-sm font-medium ${
            isBedtime
              ? "bg-slate-800/70 border-slate-700 text-emerald-200"
              : "bg-emerald-50/70 border-emerald-200 text-emerald-900"
          }`}
        >
          {language === "bn"
            ? "নমুনা লেখা: বিসমিল্লাহির রাহমানির রাহিম — গল্প পড়া ও শেখা এখন আরও সহজ ও আরামদায়ক!"
            : "Preview text: Bismillah — Reading and learning Islamic stories is easy and comfortable!"}
        </div>
      </div>

      {/* 2. Sound & Display Settings */}
      <div
        className={`p-5 rounded-3xl border shadow-sm space-y-4 ${
          isBedtime
            ? "bg-slate-900 border-slate-800 text-slate-100"
            : "bg-white border-emerald-100 text-slate-800"
        }`}
      >
        {/* Welcome Sound */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`p-2 rounded-xl shrink-0 ${
                welcomeSoundEnabled
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-200 dark:bg-slate-700 text-slate-500"
              }`}
            >
              {welcomeSoundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </span>
            <div className="min-w-0">
              <p className="font-black text-sm">{language === "bn" ? "ওয়েলকাম সাউন্ড" : "Welcome Sound"}</p>
              <p className="text-xs opacity-70">
                {language === "bn"
                  ? "অ্যাপে প্রবেশ করার সময় স্বাগতম অডিও চালু/বন্ধ করুন"
                  : "Play greeting audio when opening the app"}
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={welcomeSoundEnabled}
            onClick={() => onToggleWelcomeSound(!welcomeSoundEnabled)}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
              welcomeSoundEnabled ? "bg-emerald-600" : "bg-slate-300 dark:bg-slate-600"
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                welcomeSoundEnabled ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Floating Cartoons */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`p-2 rounded-xl shrink-0 ${
                floatingCartoonsEnabled
                  ? "bg-amber-500 text-white"
                  : "bg-slate-200 dark:bg-slate-700 text-slate-500"
              }`}
            >
              <Smile className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="font-black text-sm">
                {language === "bn" ? "স্ক্রিনে ভাসমান কার্টুন ও পাখি" : "Floating Cartoons & Birds"}
              </p>
              <p className="text-xs opacity-70">
                {language === "bn"
                  ? "স্ক্রিনে ভেসে চলা কার্টুন, পাখি ও প্রজাপতি চালু বা বন্ধ করুন"
                  : "Show or hide floating cartoons, birds, and butterflies"}
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={floatingCartoonsEnabled}
            onClick={() => onToggleFloatingCartoons(!floatingCartoonsEnabled)}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
              floatingCartoonsEnabled ? "bg-amber-500" : "bg-slate-300 dark:bg-slate-600"
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                floatingCartoonsEnabled ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Language */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <div className="flex items-center gap-2 font-black text-sm">
            <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{language === "bn" ? "ভাষা (Language)" : "App Language"}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onChangeLanguage("bn")}
              className={`py-2 px-3 rounded-xl text-sm font-bold border-2 transition cursor-pointer ${
                language === "bn"
                  ? "bg-emerald-600 border-emerald-600 text-white shadow-sm"
                  : isBedtime
                    ? "bg-slate-800 border-slate-700 text-slate-300"
                    : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage("en")}
              className={`py-2 px-3 rounded-xl text-sm font-bold border-2 transition cursor-pointer ${
                language === "en"
                  ? "bg-emerald-600 border-emerald-600 text-white shadow-sm"
                  : isBedtime
                    ? "bg-slate-800 border-slate-700 text-slate-300"
                    : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* Theme */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <div className="flex items-center gap-2 font-black text-sm">
            {isBedtime ? <Moon className="w-4 h-4 text-amber-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
            <span>{language === "bn" ? "পড়ার থিম (Theme)" : "Display Theme"}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onToggleBedtime(false)}
              className={`py-2 px-3 rounded-xl text-sm font-bold border-2 transition flex items-center justify-center gap-1.5 cursor-pointer ${
                !isBedtime
                  ? "bg-emerald-600 border-emerald-600 text-white shadow-sm"
                  : "bg-slate-800 border-slate-700 text-slate-300"
              }`}
            >
              <Sun className="w-4 h-4" />
              <span>{language === "bn" ? "দিনের আলো" : "Light Mode"}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleBedtime(true)}
              className={`py-2 px-3 rounded-xl text-sm font-bold border-2 transition flex items-center justify-center gap-1.5 cursor-pointer ${
                isBedtime
                  ? "bg-indigo-600 border-indigo-500 text-white shadow-sm"
                  : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              <Moon className="w-4 h-4" />
              <span>{language === "bn" ? "রাতের মোড" : "Night Mode"}</span>
            </button>
          </div>
        </div>

        {/* Audio Reading Speed */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <div className="flex items-center gap-2 font-black text-sm">
            <Gauge className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{language === "bn" ? "অডিও বলার গতি" : "Reading Speed"}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {speedOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeSpeechRate(opt.value)}
                className={`py-2 px-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  Math.abs(speechRate - opt.value) < 0.01
                    ? "bg-emerald-600 border-emerald-600 text-white shadow-xs"
                    : isBedtime
                      ? "bg-slate-800 border-slate-700 text-slate-300"
                      : "bg-slate-50 border-slate-200 text-slate-700"
                }`}
              >
                {language === "bn" ? opt.labelBn : opt.labelEn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Owner-Only Admin Login & Full Access Control */}
      <div
        className={`p-5 rounded-3xl border shadow-sm space-y-4 ${
          isAdmin
            ? isBedtime
              ? "bg-emerald-950/50 border-emerald-700 text-slate-100"
              : "bg-emerald-50/70 border-emerald-300 text-slate-800"
            : isBedtime
              ? "bg-slate-900 border-slate-800 text-slate-100"
              : "bg-white border-emerald-100 text-slate-800"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className={`p-2 rounded-xl ${isAdmin ? "bg-emerald-600 text-white" : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"}`}>
              {isAdmin ? <ShieldCheck className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            </span>
            <div>
              <h3 className="font-black text-base">
                {language === "bn" ? "অ্যাডমিন লগইন" : "Admin Login"}
              </h3>
              <p className="text-xs opacity-75">
                {language === "bn"
                  ? "শুধুমাত্র নির্ধারিত মালিকের ইমেইল দিয়ে লগইন করে সব কিছু এডিট/ডিলিট/অ্যাড করা যাবে।"
                  : "Restricted exclusively to the authorized owner email for full content editing."}
              </p>
            </div>
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={() => void onAdminLogout()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-black cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{language === "bn" ? "লগআউট" : "Logout"}</span>
            </button>
          )}
        </div>

        {authStatusLoading ? (
          <div className="text-xs font-bold opacity-70">
            {language === "bn" ? "যাচাই করা হচ্ছে..." : "Checking status..."}
          </div>
        ) : isAdmin ? (
          <div className="space-y-4">
            <div className="px-3.5 py-2.5 rounded-2xl bg-emerald-600 text-white text-xs font-bold flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0" />
              <span>
                {language === "bn"
                  ? `লগইন সম্পন্ন: ${adminEmail} — এখন সব ক্যাটাগরি, গল্প, ভিডিও, ওজু-নামাজ, ৯৯টি নাম ও ব্যাজ এডিট/ডিলিট/যোগ করার পূর্ণ এক্সেস চালু আছে।`
                  : `Signed in as ${adminEmail} — Full Add, Edit, and Delete access enabled across the entire app.`}
              </span>
            </div>

            {/* Owner-only Source Code ZIP Download */}
            <div
              className={`p-4 rounded-2xl border space-y-2.5 ${
                isBedtime
                  ? "bg-slate-900/80 border-emerald-800/70"
                  : "bg-white border-emerald-200"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-black text-sm">
                    {language === "bn"
                      ? "সম্পূর্ণ Source Code ZIP ডাউনলোড"
                      : "Download Complete Source Code ZIP"}
                  </p>
                  <p className="text-xs opacity-75">
                    {language === "bn"
                      ? "গোপন চাবি ও অপ্রয়োজনীয় ক্যাশ বাদে পুরো অ্যাপের সোর্স কোড ও মিডিয়া ফাইল।"
                      : "Full app source code and assets, excluding secrets and build cache."}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={downloadingZip}
                  onClick={() => void handleDownloadSourceZip()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs sm:text-sm font-black shadow-sm transition cursor-pointer shrink-0"
                >
                  {downloadingZip ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  <span>
                    {downloadingZip
                      ? language === "bn" ? "ZIP তৈরি হচ্ছে..." : "Preparing ZIP..."
                      : language === "bn" ? "ZIP ডাউনলোড করুন" : "Download ZIP"}
                  </span>
                </button>
              </div>
              {zipMessage && (
                <div
                  className={`px-3 py-2 rounded-xl text-xs font-bold ${
                    zipMessage.type === "ok"
                      ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800"
                      : "bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-200 border border-rose-200 dark:border-rose-800"
                  }`}
                >
                  {zipMessage.text}
                </div>
              )}
            </div>

            {/* Owner-only APK Download Counter & Link Manager */}
            <form
              onSubmit={(e) => void handleSaveApkStats(e)}
              className={`p-4 rounded-2xl border space-y-3 ${
                isBedtime
                  ? "bg-slate-900/80 border-emerald-800/70"
                  : "bg-white border-emerald-200"
              }`}
            >
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-black text-sm">
                    {language === "bn"
                      ? "APK ডাউনলোড কাউন্টার ও ডাউনলোড লিংক"
                      : "APK Download Counter & Link"}
                  </p>
                  <p className="text-[11px] opacity-75">
                    {language === "bn"
                      ? "নিচের ফুটারে মোট কতজন APK ডাউনলোড করেছে তা দেখাবে। লিংক দিলে /download/apk দিয়ে প্রতিটি ডাউনলোড স্বয়ংক্রিয়ভাবে গোনা হবে।"
                      : "Shown in the footer. When a link is set, /download/apk counts every download automatically."}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold mb-1">
                    {language === "bn" ? "মোট ডাউনলোড" : "Total Downloads"}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100000000}
                    value={apkCountInput}
                    onChange={(e) => setApkCountInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold mb-1">
                    {language === "bn" ? "APK ডাউনলোড লিংক (ঐচ্ছিক, https://)" : "APK Download URL (optional, https://)"}
                  </label>
                  <input
                    type="url"
                    value={apkUrlInput}
                    onChange={(e) => setApkUrlInput(e.target.value)}
                    placeholder="https://drive.google.com/... বা GitHub Releases"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium"
                  />
                </div>
              </div>

              {apkMessage && (
                <div
                  className={`px-3 py-2 rounded-xl text-xs font-bold ${
                    apkMessage.type === "ok"
                      ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800"
                      : "bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-200 border border-rose-200 dark:border-rose-800"
                  }`}
                >
                  {apkMessage.text}
                </div>
              )}

              <button
                type="submit"
                disabled={apkSaving}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-black cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>
                  {apkSaving
                    ? language === "bn" ? "সংরক্ষণ হচ্ছে..." : "Saving..."
                    : language === "bn" ? "সংরক্ষণ করুন" : "Save"}
                </span>
              </button>
            </form>

            <AdminCategoryManager
              language={language}
              isBedtime={isBedtime}
              categories={categories}
              onChangeCategories={onChangeCategories}
            />
          </div>
        ) : (
          <form onSubmit={handleAdminSubmit} className="space-y-3">
            {needsSetup && (
              <div className="px-3.5 py-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 text-xs font-bold text-amber-900 dark:text-amber-200 flex items-start gap-2">
                <KeyRound className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  {language === "bn"
                    ? "প্রথমবার অ্যাডমিন সেটআপ: আপনার অনুমোদিত ইমেইল এবং নতুন একটি গোপন পাসওয়ার্ড দিয়ে অ্যাডমিন অ্যাক্সেস চালু করুন।"
                    : "First-time setup: Enter the authorized owner email and choose a password to activate admin access."}
                </span>
              </div>
            )}

            <div className="space-y-2.5">
              <div>
                <label className="block text-xs font-bold mb-1">
                  {language === "bn" ? "মালিকের ইমেইল" : "Owner Email"}
                </label>
                <input
                  type="email"
                  autoComplete="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {needsSetup
                    ? language === "bn" ? "নতুন অ্যাডমিন পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)" : "Create Admin Password (min 6 chars)"
                    : language === "bn" ? "পাসওয়ার্ড" : "Password"}
                </label>
                <input
                  type="password"
                  autoComplete={needsSetup ? "new-password" : "current-password"}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {needsSetup && (
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {language === "bn" ? "পাসওয়ার্ড নিশ্চিত করুন" : "Confirm Password"}
                  </label>
                  <input
                    type="password"
                    autoComplete="new-password"
                    value={confirmPasswordInput}
                    onChange={(e) => setConfirmPasswordInput(e.target.value)}
                    placeholder="••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              )}
            </div>

            {authError && (
              <div className="px-3 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs font-bold text-rose-700 dark:text-rose-300">
                {authError}
              </div>
            )}
            {authSuccess && (
              <div className="px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                {authSuccess}
              </div>
            )}

            <button
              type="submit"
              disabled={authBusy}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-black shadow-sm transition cursor-pointer disabled:opacity-60"
            >
              {authBusy
                ? language === "bn" ? "যাচাই হচ্ছে..." : "Verifying..."
                : needsSetup
                  ? language === "bn" ? "অ্যাডমিন পাসওয়ার্ড সেট ও লগইন" : "Set Password & Sign In"
                  : language === "bn" ? "অ্যাডমিন লগইন করুন" : "Sign In as Admin"}
            </button>
          </form>
        )}
      </div>

      {/* 4. Offline Audio Storage & Privacy Policy */}
      <div
        className={`p-5 rounded-3xl border shadow-sm space-y-3 ${
          isBedtime
            ? "bg-slate-900 border-slate-800 text-slate-100"
            : "bg-white border-emerald-100 text-slate-800"
        }`}
      >
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 text-sm font-bold">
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
                    ? "bg-slate-800 border border-slate-700 text-rose-300"
                    : "bg-white border border-rose-200 text-rose-700"
              }`}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>
                {clearing
                  ? language === "bn" ? "মুছছে..." : "Clearing..."
                  : confirmClear
                    ? language === "bn" ? "নিশ্চিত? আবার চাপুন" : "Tap again to confirm"
                    : language === "bn" ? "ক্যাশ পরিষ্কার করুন" : "Clear Cache"}
              </span>
            </button>
          ) : null}
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={onOpenPrivacyPolicy}
            className={`w-full py-2.5 px-3 rounded-xl text-sm font-bold border inline-flex items-center justify-center gap-2 transition cursor-pointer ${
              isBedtime
                ? "bg-slate-800 border-slate-700 text-emerald-300 hover:bg-slate-700"
                : "bg-emerald-50/70 border-emerald-200 text-emerald-800 hover:bg-emerald-100"
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>{language === "bn" ? "গোপনীয়তা নীতি (Privacy Policy)" : "Privacy Policy"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
