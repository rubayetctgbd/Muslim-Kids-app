// Interactive audio helper for floating Muslim cartoon characters
// Tap -> real expressive human child belly laughter ("অট্টহাসি")
// Press & hold -> lively, energetic child voice ("আহ! ছেড়ে দাও, আমরা খেলছি!")

const CARTOON_AUDIO_FILES: Record<"tap" | "hold", readonly string[]> = {
  tap: ["/assets/audio/cartoon_laugh_1.wav", "/assets/audio/cartoon_laugh_2.wav"],
  hold: ["/assets/audio/cartoon_hold_1.wav", "/assets/audio/cartoon_hold_2.wav"],
};

const CARTOON_FALLBACK_PHRASES: Record<"tap" | "hold", string> = {
  tap: "হা হা হা হা! হি হি হি! খুব মজা!",
  hold: "আহ! ছেড়ে দাও না, আমরা খেলছি!",
};

const cachedAudioUrls = new Map<string, string>();
const pendingAudioReqs = new Map<string, Promise<string | null>>();
const lastPlayedVariant: Record<"tap" | "hold", number> = { tap: -1, hold: -1 };
let activeCartoonAudio: HTMLAudioElement | null = null;

function base64ToBlob(base64: string, mimeType: string = "audio/mpeg"): Blob {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

async function fetchStaticAudioUrl(assetPath: string): Promise<string | null> {
  const hit = cachedAudioUrls.get(assetPath);
  if (hit) return hit;

  const existing = pendingAudioReqs.get(assetPath);
  if (existing) return existing;

  const req = (async () => {
    try {
      const res = await fetch(assetPath, { cache: "force-cache" });
      if (!res.ok) return null;
      const blob = await res.blob();
      if (blob.size === 0) return null;
      const url = URL.createObjectURL(blob);
      cachedAudioUrls.set(assetPath, url);
      return url;
    } catch {
      return null;
    } finally {
      pendingAudioReqs.delete(assetPath);
    }
  })();

  pendingAudioReqs.set(assetPath, req);
  return req;
}

async function fetchTtsFallbackUrl(mode: "tap" | "hold"): Promise<string | null> {
  const key = `fallback:${mode}`;
  const hit = cachedAudioUrls.get(key);
  if (hit) return hit;

  const existing = pendingAudioReqs.get(key);
  if (existing) return existing;

  const req = (async () => {
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: CARTOON_FALLBACK_PHRASES[mode],
          language: "bn",
          voiceGender: "female",
          voiceStyle: "child",
        }),
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (data?.success && data.audioBase64) {
        const url = URL.createObjectURL(
          base64ToBlob(data.audioBase64, data.mimeType || "audio/mpeg")
        );
        cachedAudioUrls.set(key, url);
        return url;
      }
      return null;
    } catch {
      return null;
    } finally {
      pendingAudioReqs.delete(key);
    }
  })();

  pendingAudioReqs.set(key, req);
  return req;
}

export function preloadCartoonSounds(): void {
  if (typeof window === "undefined") return;
  for (const path of CARTOON_AUDIO_FILES.tap) {
    void fetchStaticAudioUrl(path);
  }
  for (const path of CARTOON_AUDIO_FILES.hold) {
    void fetchStaticAudioUrl(path);
  }
}

export async function playCartoonInteractionSound(mode: "tap" | "hold"): Promise<void> {
  try {
    const variants = CARTOON_AUDIO_FILES[mode];
    const nextIdx = (lastPlayedVariant[mode] + 1) % variants.length;
    lastPlayedVariant[mode] = nextIdx;
    const targetPath = variants[nextIdx];

    let url = await fetchStaticAudioUrl(targetPath);
    if (!url) {
      url = await fetchTtsFallbackUrl(mode);
    }
    if (!url) return;

    if (activeCartoonAudio) {
      activeCartoonAudio.pause();
      activeCartoonAudio.currentTime = 0;
    } else {
      activeCartoonAudio = new Audio();
      (activeCartoonAudio as any).playsInline = true;
    }
    activeCartoonAudio.src = url;
    activeCartoonAudio.playbackRate = 1.0;
    await activeCartoonAudio.play().catch(() => {});
  } catch {}
}
