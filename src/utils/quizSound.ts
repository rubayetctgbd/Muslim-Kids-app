// Child-voice quiz feedback, celebratory star-burst chime, and star burst event bus

const FEEDBACK_TEXT: Record<"correct" | "wrong", string> = {
  correct: "মাশাআল্লাহ! চমৎকার হয়েছে!",
  wrong: "কোনো চিন্তা নেই, ইনশাআল্লাহ আবার চেষ্টা করো!",
};

const cachedUrls = new Map<"correct" | "wrong", string>();
const pendingRequests = new Map<"correct" | "wrong", Promise<string | null>>();
let activeFeedbackAudio: HTMLAudioElement | null = null;
const starBurstListeners = new Set<() => void>();

export function subscribeQuizStarBurst(listener: () => void): () => void {
  starBurstListeners.add(listener);
  return () => {
    starBurstListeners.delete(listener);
  };
}

export function emitQuizStarBurst(): void {
  for (const listener of starBurstListeners) {
    try {
      listener();
    } catch {}
  }
}

function playQuizTone(type: "correct" | "wrong"): void {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (type === "correct") {
      // Sparkling bright ascending star-burst glockenspiel chime
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51]; // C5 E5 G5 C6 E6
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i === notes.length - 1 ? "triangle" : "sine";
        const t0 = now + i * 0.065;
        osc.frequency.setValueAtTime(freq, t0);
        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.linearRampToValueAtTime(0.11, t0 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.34);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.36);
      });
    } else {
      // Gentle supportive two-note tone
      const notes = [349.23, 311.13];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        const t0 = now + i * 0.11;
        osc.frequency.setValueAtTime(freq, t0);
        gain.gain.setValueAtTime(0.06, t0);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.24);
      });
    }
  } catch {}
}

function base64ToBlob(base64: string, mimeType: string = "audio/mpeg"): Blob {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

async function getFeedbackAudioUrl(type: "correct" | "wrong"): Promise<string | null> {
  const hit = cachedUrls.get(type);
  if (hit) return hit;

  const existing = pendingRequests.get(type);
  if (existing) return existing;

  const req = (async () => {
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: FEEDBACK_TEXT[type],
          language: "bn",
          voiceGender: "female",
          voiceStyle: "child",
        }),
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (data?.success && data.audioBase64) {
        const url = URL.createObjectURL(base64ToBlob(data.audioBase64, data.mimeType || "audio/mpeg"));
        cachedUrls.set(type, url);
        return url;
      }
      return null;
    } catch {
      return null;
    } finally {
      pendingRequests.delete(type);
    }
  })();

  pendingRequests.set(type, req);
  return req;
}

export function preloadQuizFeedbackAudio(): void {
  if (typeof window === "undefined") return;
  void getFeedbackAudioUrl("correct");
  void getFeedbackAudioUrl("wrong");
}

export async function playQuizFeedbackAudio(type: "correct" | "wrong"): Promise<void> {
  try {
    if (type === "correct") {
      emitQuizStarBurst();
    }
    playQuizTone(type);

    const url = await getFeedbackAudioUrl(type);
    if (!url) return;

    // Tiny pause so the sparkling star chime rings cleanly right before the child voice says MashaAllah
    await new Promise((resolve) => window.setTimeout(resolve, type === "correct" ? 240 : 120));

    if (activeFeedbackAudio) {
      activeFeedbackAudio.pause();
      activeFeedbackAudio.currentTime = 0;
    } else {
      activeFeedbackAudio = new Audio();
      (activeFeedbackAudio as any).playsInline = true;
    }
    activeFeedbackAudio.src = url;
    await activeFeedbackAudio.play().catch(() => {});
  } catch {}
}
