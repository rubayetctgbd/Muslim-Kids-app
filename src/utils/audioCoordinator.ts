// Global audio playback coordinator ensuring only one story, video story,
// or welcome greeting can play at any moment across the entire application.

type StopCallback = () => void;

const stoppers = new Map<string, StopCallback>();
let activeOwnerId: string | null = null;

export function registerAudioOwner(ownerId: string, stopFn: StopCallback): () => void {
  stoppers.set(ownerId, stopFn);
  return () => {
    stoppers.delete(ownerId);
    if (activeOwnerId === ownerId) {
      activeOwnerId = null;
    }
  };
}

export function claimAudioOwner(ownerId: string): void {
  activeOwnerId = ownerId;
  for (const [id, stopFn] of stoppers.entries()) {
    if (id !== ownerId) {
      try {
        stopFn();
      } catch {}
    }
  }
}

export function getActiveAudioOwner(): string | null {
  return activeOwnerId;
}
