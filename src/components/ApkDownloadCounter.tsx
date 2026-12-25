import React, { useEffect, useState } from "react";
import { Smartphone, Download } from "lucide-react";

interface ApkDownloadCounterProps {
  language: "bn" | "en";
  isBedtime?: boolean;
  refreshSignal?: number;
}

const APK_COUNTED_KEY = "muslim_kids_apk_install_counted_v1";

function toBanglaDigits(num: number): string {
  const digits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(num).replace(/\d/g, (d) => digits[Number(d)] ?? d);
}

export const ApkDownloadCounter: React.FC<ApkDownloadCounterProps> = ({
  language,
  isBedtime = false,
  refreshSignal = 0,
}) => {
  const [count, setCount] = useState<number | null>(null);
  const [hasApkUrl, setHasApkUrl] = useState(false);

  useEffect(() => {
    let active = true;
    const isStandaloneApp =
      typeof window !== "undefined" &&
      (window.matchMedia?.("(display-mode: standalone)").matches ||
        document.referrer.startsWith("android-app://"));

    const syncStats = async () => {
      try {
        // Count once per installed Android TWA / standalone app device (no personal data sent)
        let alreadyCounted = false;
        try {
          alreadyCounted = localStorage.getItem(APK_COUNTED_KEY) === "1";
        } catch {}

        if (isStandaloneApp && !alreadyCounted) {
          const incRes = await fetch("/api/apk-downloads/increment", {
            method: "POST",
          });
          if (incRes.ok) {
            const incData = await incRes.json();
            try {
              localStorage.setItem(APK_COUNTED_KEY, "1");
            } catch {}
            if (active && incData?.success && typeof incData.count === "number") {
              setCount(incData.count);
              setHasApkUrl(Boolean(incData.hasApkUrl));
              return;
            }
          }
        }

        const res = await fetch("/api/apk-downloads", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (active && data?.success && typeof data.count === "number") {
          setCount(data.count);
          setHasApkUrl(Boolean(data.hasApkUrl));
        }
      } catch {}
    };

    void syncStats();
    return () => {
      active = false;
    };
  }, [refreshSignal]);

  const displayCount =
    count === null
      ? "—"
      : language === "bn"
        ? toBanglaDigits(count)
        : count.toLocaleString("en-US");

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
      <div
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold tabular-nums ${
          isBedtime
            ? "bg-slate-800/80 border-slate-700 text-emerald-300"
            : "bg-emerald-50/80 border-emerald-200 text-emerald-800"
        }`}
      >
        <Smartphone className="w-3.5 h-3.5 shrink-0" />
        <span>
          {language === "bn"
            ? `মোট APK ডাউনলোড: ${displayCount} জন`
            : `Total APK Downloads: ${displayCount}`}
        </span>
      </div>

      {hasApkUrl && (
        <a
          href="/download/apk"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-xs transition"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>{language === "bn" ? "Android APK ডাউনলোড" : "Download Android APK"}</span>
        </a>
      )}
    </div>
  );
};
