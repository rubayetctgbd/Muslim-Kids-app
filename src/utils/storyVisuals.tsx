import React from "react";
import kidsQuranCircle from "../assets/images/kids_cartoon_quran_circle_1797934483537.jpg";
import kidsMasjidLantern from "../assets/images/kids_cartoon_masjid_lantern_1797934485056.jpg";
import kidsHelpingNature from "../assets/images/kids_cartoon_helping_nature_1797934484754.jpg";
import kidsHarborShip from "../assets/images/kids_cartoon_harbor_ship_1797934483611.jpg";
import kidsCaveAdventure from "../assets/images/kids_cartoon_cave_adventure_1797934485913.jpg";
import kidsStarryDua from "../assets/images/kids_cartoon_starry_dua_1797934485112.jpg";

import boyTupiPunjabi from "../assets/images/boy_tupi_punjabi_1797509510882.jpg";
import girlCuteHijab from "../assets/images/girl_cute_hijab_1797509509993.jpg";
import boyWithLantern from "../assets/images/boy_with_lantern_1797509511273.jpg";
import girlReadingStory from "../assets/images/girl_reading_story_1797509510712.jpg";
import hijabGirlsGardenBooks from "../assets/images/hijab_girls_garden_books_1797922369535.jpg";
import hijabGirlLanternLibrary from "../assets/images/hijab_girl_lantern_library_1797922369180.jpg";
import hijabGirlsCourtyardPlay from "../assets/images/hijab_girls_courtyard_play_1797922367988.jpg";
import hijabGirlPicnicMeadow from "../assets/images/hijab_girl_picnic_meadow_1797922370309.jpg";
import hijabGirlsStarryBalcony from "../assets/images/hijab_girls_starry_balcony_1797922369296.jpg";
import hijabGirlRainbowButterflies from "../assets/images/hijab_girl_rainbow_butterflies_1797922368362.jpg";
import kidsWuduCartoon from "../assets/images/kids_wudu_cartoon_1798009464866.jpg";
import kidsSalahCartoon from "../assets/images/kids_salah_cartoon_1798009464783.jpg";
import kidsWisdomGarden from "../assets/images/kids_wisdom_garden_1798009466590.jpg";

// Animated Muslim Kids Cartoon visual pool (Zero Prophets, Zero Companions — only cheerful kids!)
export type SceneryArtKey =
  | "cave"
  | "ocean"
  | "ababil"
  | "garden"
  | "masjid"
  | "oasis"
  | "quranStand"
  | "mountainNight"
  | "shipSea"
  | "oliveValley"
  | "kidsQuranCircle"
  | "kidsMasjidLantern"
  | "kidsHelpingNature"
  | "kidsHarborShip"
  | "kidsCaveAdventure"
  | "kidsStarryDua"
  | "kidsLibrary"
  | "kidsPicnic"
  | "kidsRainbow"
  | "kidsCourtyard"
  | "kidsGardenBooks"
  | "kidsStarryBalcony"
  | "kidsBoyLantern"
  | "kidsGirlReading"
  | "kidsWudu"
  | "kidsSalah"
  | "kidsWisdomGarden";

export type SceneryFx =
  | "sunbeams"
  | "waves"
  | "birds"
  | "petals"
  | "lanterns"
  | "stars"
  | "sparkles"
  | "butterflies";

export type CameraMotion = "pan-right" | "pan-left" | "zoom-in" | "float";

export const SCENERY_ART_MAP: Record<SceneryArtKey, string> = {
  // Remapped legacy keys to lively kids animated cartoon scenes (zero Prophets/Companions)
  cave: kidsCaveAdventure,
  ocean: kidsHarborShip,
  ababil: hijabGirlRainbowButterflies,
  garden: kidsHelpingNature,
  masjid: kidsMasjidLantern,
  oasis: hijabGirlPicnicMeadow,
  quranStand: kidsQuranCircle,
  mountainNight: kidsStarryDua,
  shipSea: kidsHarborShip,
  oliveValley: hijabGirlsGardenBooks,
  // Dedicated 16-scene kids cartoon art keys
  kidsQuranCircle,
  kidsMasjidLantern,
  kidsHelpingNature,
  kidsHarborShip,
  kidsCaveAdventure,
  kidsStarryDua,
  kidsLibrary: hijabGirlLanternLibrary,
  kidsPicnic: hijabGirlPicnicMeadow,
  kidsRainbow: hijabGirlRainbowButterflies,
  kidsCourtyard: hijabGirlsCourtyardPlay,
  kidsGardenBooks: hijabGirlsGardenBooks,
  kidsStarryBalcony: hijabGirlsStarryBalcony,
  kidsBoyLantern: boyWithLantern,
  kidsGirlReading: girlReadingStory,
  kidsWudu: kidsWuduCartoon,
  kidsSalah: kidsSalahCartoon,
  kidsWisdomGarden: kidsWisdomGarden,
};

export const KIDS_CARTOON_VISUAL_KEYS: SceneryArtKey[] = [
  "kidsQuranCircle",
  "kidsMasjidLantern",
  "kidsHelpingNature",
  "kidsHarborShip",
  "kidsCaveAdventure",
  "kidsStarryDua",
  "kidsLibrary",
  "kidsPicnic",
  "kidsRainbow",
  "kidsCourtyard",
  "kidsGardenBooks",
  "kidsStarryBalcony",
  "kidsBoyLantern",
  "kidsGirlReading",
  "kidsWudu",
  "kidsSalah",
  "kidsWisdomGarden",
];

const KIDS_BUDDY_AVATARS = [
  boyTupiPunjabi,
  girlCuteHijab,
  boyWithLantern,
  girlReadingStory,
];

export function getKidsNarratorBuddy(index: number = 0): string {
  return KIDS_BUDDY_AVATARS[Math.abs(index) % KIDS_BUDDY_AVATARS.length];
}

export function resolveSafeSceneryArt(key: string): SceneryArtKey {
  if (key in SCENERY_ART_MAP) {
    return key as SceneryArtKey;
  }
  switch (key) {
    case "boyCap":
    case "courtyardPlay":
      return "kidsCourtyard";
    case "girlHijab":
    case "girlReading":
      return "kidsGirlReading";
    case "lanternLibrary":
      return "kidsLibrary";
    case "lanternBoy":
      return "kidsBoyLantern";
    case "gardenGirls":
      return "kidsGardenBooks";
    case "picnicMeadow":
      return "kidsPicnic";
    case "rainbowButterflies":
      return "kidsRainbow";
    case "starryBalcony":
      return "kidsStarryBalcony";
    default:
      return "kidsQuranCircle";
  }
}

export function getCameraClass(camera: CameraMotion): string {
  switch (camera) {
    case "pan-right":
      return "animate-banner-pan-right";
    case "pan-left":
      return "animate-banner-pan-left";
    case "zoom-in":
      return "animate-banner-zoom-soft";
    default:
      return "animate-banner-float";
  }
}

const CARTOON_FALLBACK_POOL: Array<{ art: SceneryArtKey; fx: SceneryFx }> = [
  { art: "kidsQuranCircle", fx: "sparkles" },
  { art: "kidsMasjidLantern", fx: "lanterns" },
  { art: "kidsHelpingNature", fx: "butterflies" },
  { art: "kidsStarryDua", fx: "stars" },
  { art: "kidsHarborShip", fx: "waves" },
  { art: "kidsCaveAdventure", fx: "sunbeams" },
  { art: "kidsGardenBooks", fx: "petals" },
  { art: "kidsLibrary", fx: "lanterns" },
  { art: "kidsPicnic", fx: "petals" },
  { art: "kidsRainbow", fx: "butterflies" },
  { art: "kidsCourtyard", fx: "birds" },
  { art: "kidsStarryBalcony", fx: "stars" },
  { art: "kidsBoyLantern", fx: "sparkles" },
  { art: "kidsGirlReading", fx: "sparkles" },
];

export function matchSceneryForText(
  text: string,
  index: number = 0,
  excludeArt?: SceneryArtKey | string
): { art: SceneryArtKey; fx: SceneryFx; camera: CameraMotion } {
  const t = text.toLowerCase();
  const cameras: CameraMotion[] = ["zoom-in", "pan-right", "pan-left", "float"];
  const camera = cameras[index % cameras.length];

  let candidate: { art: SceneryArtKey; fx: SceneryFx };

  if (/নৌকা|জাহাজ|নূহ|সফিনা|সমুদ্র|সাগর|নদী|মাছ|ইউনুস|ark|ship|boat|sail|ocean|sea|whale/.test(t)) {
    candidate = { art: "kidsHarborShip", fx: "waves" };
  } else if (/গুহা|কাহাফ|হেরা|সওর|পাথর|পাহাড়|cave|boulder|mountain|mount/.test(t)) {
    candidate = { art: "kidsCaveAdventure", fx: "sunbeams" };
  } else if (/মসজিদ|কাবা|সালাত|নামাজ|আজান|ওজু|মেহমান|ইবাদত|mosque|masjid|kaaba|salah|prayer/.test(t)) {
    candidate = { art: index % 2 === 0 ? "kidsMasjidLantern" : "kidsBoyLantern", fx: "lanterns" };
  } else if (/বাগান|খেজুর|ফল|গাছ|বৃক্ষ|কৃষক|ফসল|বিড়াল|কুকুর|পাখি|প্রাণী|দান|সদকা|garden|orchard|tree|bird|kitten|dog|water|charity/.test(t)) {
    candidate = { art: index % 2 === 0 ? "kidsHelpingNature" : "kidsPicnic", fx: "petals" };
  } else if (/রাত|চাঁদ|তারা|দোয়া|মোনাজাত|ঘুম|ধৈর্য|তওবা|night|moon|star|dua|sleep|patience/.test(t)) {
    candidate = { art: index % 2 === 0 ? "kidsStarryDua" : "kidsStarryBalcony", fx: "stars" };
  } else if (/মা-বাবা|পিতা-মাতা|বন্ধু|আত্মীয়|প্রতিবেশী|খেল|হাসি|দয়া|ভালোবাসা|parent|friend|neighbor|play|kindness|rainbow/.test(t)) {
    candidate = {
      art: index % 3 === 0 ? "kidsCourtyard" : index % 3 === 1 ? "kidsRainbow" : "kidsGardenBooks",
      fx: "butterflies",
    };
  } else if (/কুরআন|আয়াত|সূরা|হাদিস|বই|পড়া|জ্ঞান|সত্য|quran|hadith|book|read|knowledge|truth/.test(t)) {
    candidate = {
      art: index % 3 === 0 ? "kidsQuranCircle" : index % 3 === 1 ? "kidsLibrary" : "kidsGirlReading",
      fx: "sparkles",
    };
  } else {
    candidate = CARTOON_FALLBACK_POOL[index % CARTOON_FALLBACK_POOL.length];
  }

  // Ensure back-to-back scenes always transition to a fresh animated kids cartoon artwork
  if (excludeArt && resolveSafeSceneryArt(excludeArt) === candidate.art) {
    const startIdx = CARTOON_FALLBACK_POOL.findIndex((p) => p.art === candidate.art);
    const nextIdx = ((startIdx >= 0 ? startIdx : index) + 1 + (index % 3)) % CARTOON_FALLBACK_POOL.length;
    candidate = CARTOON_FALLBACK_POOL[nextIdx];
  }

  return { art: candidate.art, fx: candidate.fx, camera };
}

export function SceneAtmosphereOverlay({ fx }: { fx: SceneryFx }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
      {/* Gentle animated cartoon sky clouds drifting smoothly */}
      <div className="absolute top-3 left-[8%] text-white/45 text-2xl animate-cloud-glide">☁️</div>
      <div className="absolute top-7 right-[14%] text-white/35 text-xl animate-cloud-glide">☁️</div>

      {fx === "sunbeams" && (
        <div className="absolute -top-10 -left-10 w-2/3 h-full bg-gradient-to-br from-amber-200/30 via-yellow-100/15 to-transparent rotate-12 animate-pulse" />
      )}
      {fx === "waves" && (
        <>
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-cyan-400/20 via-sky-200/10 to-transparent animate-pulse" />
          <span className="absolute top-[18%] left-[25%] text-sm animate-drift-butter">🕊️</span>
        </>
      )}
      {fx === "birds" && (
        <>
          <span className="absolute top-[16%] left-[20%] text-amber-100/95 text-base animate-drift-butter">🕊️</span>
          <span className="absolute top-[22%] left-[48%] text-amber-100/90 text-sm animate-float-sparkle">🕊️</span>
          <span className="absolute top-[14%] right-[24%] text-amber-100/95 text-base animate-drift-butter">🕊️</span>
        </>
      )}
      {fx === "petals" && (
        <>
          <span className="absolute top-0 left-[15%] text-pink-200 text-base animate-float-petal">🌸</span>
          <span className="absolute top-0 left-[50%] text-rose-200 text-sm animate-float-petal-slow">✿</span>
          <span className="absolute top-0 left-[80%] text-amber-200 text-base animate-float-petal">🌼</span>
        </>
      )}
      {fx === "lanterns" && (
        <>
          <span className="absolute top-4 left-[14%] text-xl animate-float-sparkle">🏮</span>
          <span className="absolute top-6 right-[16%] text-xl animate-float-sparkle-delay">🏮</span>
          <div className="absolute inset-0 bg-amber-400/10 mix-blend-soft-light animate-pulse" />
        </>
      )}
      {fx === "stars" && (
        <>
          <span className="absolute top-5 left-[18%] text-amber-200 text-base animate-float-sparkle">⭐</span>
          <span className="absolute top-10 left-[48%] text-yellow-100 text-lg animate-float-sparkle-delay">🌙</span>
          <span className="absolute top-6 right-[20%] text-amber-200 text-base animate-float-sparkle">✨</span>
        </>
      )}
      {fx === "butterflies" && (
        <>
          <span className="absolute top-[22%] left-[18%] text-xl animate-drift-butter">🦋</span>
          <span className="absolute top-[30%] right-[22%] text-lg animate-float-sparkle-delay">✨</span>
          <span className="absolute bottom-[28%] left-[60%] text-xl animate-drift-butter">🦋</span>
        </>
      )}
      {fx === "sparkles" && (
        <>
          <span className="absolute top-[18%] left-[20%] text-amber-200 text-lg animate-float-sparkle">✨</span>
          <span className="absolute top-[26%] left-[55%] text-yellow-100 text-base animate-float-sparkle-delay">🌟</span>
          <span className="absolute top-[20%] right-[18%] text-amber-200 text-lg animate-float-sparkle">✨</span>
        </>
      )}
    </div>
  );
}
