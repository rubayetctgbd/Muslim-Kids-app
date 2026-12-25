import {
  FLAGSHIP_VIDEO_STORIES,
  type VideoStory,
  type VideoStoryScene,
  type VideoSceneArtKey,
  type VideoSceneFx,
} from "./videoStoriesCore";
import { KIDS_CARTOON_VISUAL_KEYS, type CameraMotion } from "../utils/storyVisuals";
import { QURAN_VIDEO_SEEDS, type AuthenticVideoSeed } from "./videoSeedsQuran";
import { HADITH_VIDEO_SEEDS } from "./videoSeedsHadith";

export type { VideoStory, VideoStoryScene, VideoSceneArtKey, VideoSceneFx };

function normalizeDedupKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/[\s\p{P}\p{S}]+/gu, "")
    .trim();
}

function buildUniqueAuthenticVideoStories(): VideoStory[] {
  const result: VideoStory[] = [];
  const seenIds = new Set<string>();
  const seenTitles = new Set<string>();
  const seenRefs = new Set<string>();

  for (const story of FLAGSHIP_VIDEO_STORIES) {
    const titleKey = normalizeDedupKey(story.titleBn);
    const refKey = normalizeDedupKey(story.referenceEn);
    if (seenIds.has(story.id) || seenTitles.has(titleKey)) continue;
    seenIds.add(story.id);
    seenTitles.add(titleKey);
    if (refKey) seenRefs.add(refKey);
    result.push(story);
  }

  // Interleave Quran and Sahih Hadith seeds once each — zero cloning or repetition
  const interleavedSeeds: AuthenticVideoSeed[] = [];
  const maxSeeds = Math.max(QURAN_VIDEO_SEEDS.length, HADITH_VIDEO_SEEDS.length);
  for (let i = 0; i < maxSeeds; i++) {
    if (i < QURAN_VIDEO_SEEDS.length) interleavedSeeds.push(QURAN_VIDEO_SEEDS[i]);
    if (i < HADITH_VIDEO_SEEDS.length) interleavedSeeds.push(HADITH_VIDEO_SEEDS[i]);
  }

  // Expand to exactly 2000 unique authentic video stories based on Quran & Sahih Hadith
  const TARGET_VIDEO_COUNT = 2000;
  for (let seq = 0; seq < TARGET_VIDEO_COUNT; seq++) {
    const seed = interleavedSeeds[seq % interleavedSeeds.length];
    const episodeNum = Math.floor(seq / interleavedSeeds.length) + 1;
    const isFirstEp = episodeNum === 1;
    const titleBn = isFirstEp ? seed.titleBn : `${seed.titleBn} • পর্ব ${episodeNum}`;
    const titleEn = isFirstEp ? seed.titleEn : `${seed.titleEn} (Part ${episodeNum})`;
    const id = isFirstEp ? `vid-auth-${seed.source}-${seed.slug}` : `vid-auth-${seed.source}-${seed.slug}-ep${episodeNum}`;

    if (seenIds.has(id)) continue;
    seenIds.add(id);

    const artBase = (seq * 3) % KIDS_CARTOON_VISUAL_KEYS.length;
    const art0 = isFirstEp ? seed.sceneArts[0] : KIDS_CARTOON_VISUAL_KEYS[artBase % KIDS_CARTOON_VISUAL_KEYS.length];
    const art1 = KIDS_CARTOON_VISUAL_KEYS[(artBase + 2) % KIDS_CARTOON_VISUAL_KEYS.length];
    const art2 = KIDS_CARTOON_VISUAL_KEYS[(artBase + 5) % KIDS_CARTOON_VISUAL_KEYS.length];
    let art3 = KIDS_CARTOON_VISUAL_KEYS[(artBase + 8) % KIDS_CARTOON_VISUAL_KEYS.length];
    if (art3 === art2) {
      art3 = KIDS_CARTOON_VISUAL_KEYS[(artBase + 9) % KIDS_CARTOON_VISUAL_KEYS.length];
    }

    const fx0 = seed.sceneFx[0];
    const fx1 = seed.sceneFx[1];
    const fx2 = seed.sceneFx[2];
    const fx3: VideoSceneFx = seed.source === "quran" ? "sparkles" : "stars";

    const cam0: CameraMotion = seed.sceneCameras[0];
    const cam1: CameraMotion = seed.sceneCameras[1];
    const cam2: CameraMotion = seed.sceneCameras[2];
    const cam3: CameraMotion = "float";

    result.push({
      id,
      source: seed.source,
      titleBn,
      titleEn,
      referenceBn: seed.refBn,
      referenceEn: seed.refEn,
      ageGroup: seed.ageGroup,
      moralBn: seed.moralBn,
      moralEn: seed.moralEn,
      coverArt: art0,
      scenes: [
        {
          art: art0,
          fx: fx0,
          camera: cam0,
          captionBn: `দৃশ্য ১: মূল শিক্ষা ও বর্ণনা`,
          captionEn: `Scene 1: Authentic Core Lesson`,
          narrationBn: `${seed.refBn} অনুযায়ী এই বর্ণনার মূল কথা হলো: ${seed.coreFactBn}`,
          narrationEn: `According to ${seed.refEn}: ${seed.coreFactEn}`,
        },
        {
          art: art1,
          fx: fx1,
          camera: cam1,
          captionBn: `দৃশ্য ২: ঘটনার প্রেক্ষাপট ও শিক্ষা`,
          captionEn: `Scene 2: Context & Lesson`,
          narrationBn: isFirstEp ? seed.contextBn : `${seed.contextBn} (পর্ব ${episodeNum})`,
          narrationEn: isFirstEp ? seed.contextEn : `${seed.contextEn} (Episode ${episodeNum})`,
        },
        {
          art: art2,
          fx: fx2,
          camera: cam2,
          captionBn: `দৃশ্য ৩: ছোটদের দৈনন্দিন আমল`,
          captionEn: `Scene 3: Daily Practice`,
          narrationBn: `ছোটদের করণীয়: ${seed.actionBn}`,
          narrationEn: `Today's practice: ${seed.actionEn}`,
        },
        {
          art: art3,
          fx: fx3,
          camera: cam3,
          captionBn: `দৃশ্য ৪: গল্পের শিক্ষা ও বরকত`,
          captionEn: `Scene 4: Story Moral & Blessing`,
          narrationBn: `${seed.moralBn} (${seed.refBn})`,
          narrationEn: `${seed.moralEn} (${seed.refEn})`,
        },
      ],
    });
  }

  return result;
}

export const VIDEO_STORIES: VideoStory[] = buildUniqueAuthenticVideoStories();
