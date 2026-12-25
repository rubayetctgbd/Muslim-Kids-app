// 100% Authentic Quran & Sahih Sunnah stories and lessons on honoring parents (পিতা-মাতার সাথে আচরণ)
// Strictly cited from Al-Quran, Sahih al-Bukhari, Sahih Muslim, Al-Adab al-Mufrad (Sahih), and Sahih-graded Sunan reports.

export interface ParentStoryItem {
  id: string;
  category: 'parents';
  titleBn: string;
  titleEn: string;
  referenceBn: string;
  referenceEn: string;
  summaryBn: string;
  summaryEn: string;
  contentBn: string[];
  contentEn: string[];
  moralBn: string;
  moralEn: string;
  ageGroup: string;
  quiz: {
    questionBn: string;
    questionEn: string;
    optionsBn: string[];
    optionsEn: string[];
    correctIndex: number;
    explanationBn: string;
    explanationEn: string;
  };
}

export const PARENTS_STORIES: ParentStoryItem[] = [
  {
    id: "parents-1",
    category: "parents",
    titleBn: "গুহায় আটকে পড়া তিন ব্যক্তি ও পিতা-মাতার প্রতি অসীম ভালোবাসা",
    titleEn: "The Cave Rock Moved by Serving Parents",
    referenceBn: "সহিহ বুখারি (২২৭২) ও সহিহ মুসলিম (২৭৪৩)",
    referenceEn: "Sahih al-Bukhari (2272) & Sahih Muslim (2743)",
    summaryBn: "প্রবল বৃষ্টিতে গুহায় আটকে পড়া তিনজনের একজন তাঁর ঘুমন্ত পিতা-মাতার আগে নিজের ক্ষুধার্ত সন্তানদের দুধ না খাইয়ে যে মহান সম্মান দেখিয়েছিলেন।",
    summaryEn: "One of three trapped travelers refused to feed his crying children before his sleeping parents, and Allah moved the massive rock.",
    contentBn: [
      "অনেক আগের কথা। তিনজন পথিক প্রচণ্ড বৃষ্টির কারণে আশ্রয় নিতে একটি পাহাড়ি গুহায় ঢুকলেন। হঠাৎ ওপর থেকে একটি বিশাল পাথর গড়িয়ে এসে গুহার মুখটি পুরোপুরি বন্ধ করে দিল।",
      "বের হওয়ার কোনো উপায় না দেখে তাঁরা সিদ্ধান্ত নিলেন—প্রত্যেকে নিজেদের জীবনের সবচেয়ে খাঁটি নেক আমলের উসিলায় আল্লাহর কাছে দুআ করবেন।",
      "প্রথমজন দুআ করে বললেন: হে আল্লাহ! আমার বৃদ্ধ পিতা-মাতা ছিলেন। আমি প্রতিদিন সন্ধ্যায় প্রথমে তাঁদের দুধ পান করাতাম, তারপর আমার ছোট সন্তানদের ও পরিবারকে দিতাম। একদিন দূরের কাজে গিয়ে ফিরতে দেরি হয়ে গেলে দেখি পিতা-মাতা ঘুমিয়ে পড়েছেন।",
      "তিনি বললেন: আমার ছোট বাচ্চারা ক্ষুধায় আমার পায়ের কাছে কাঁদছিল, কিন্তু আমি পিতা-মাতার আগে তাদের দুধ দিইনি এবং তাঁদের ঘুমও ভাঙাইনি। দুধের বাটি হাতে নিয়ে ফজর পর্যন্ত দাঁড়িয়ে ছিলাম। হে আল্লাহ! এই কাজটি যদি কেবল আপনার সন্তুষ্টির জন্য করে থাকি, তবে পাথরটি সরিয়ে দিন।",
      "সাথে সাথেই পাথরটি কিছুটা সরে গেল! এটি প্রমাণ করে পিতা-মাতার সেবা ও সম্মান আল্লাহর কাছে কত বিশাল ও প্রিয় আমল।"
    ],
    contentEn: [
      "Long ago, three travelers took shelter inside a mountain cave during heavy rain. Suddenly, a huge boulder rolled down and sealed the entrance completely.",
      "With no escape, they agreed to supplicate to Allah through their sincerest good deeds.",
      "The first man prayed: O Allah, I had elderly parents and never fed my family or children before them. One night I returned late and found them asleep.",
      "My children cried at my feet from hunger, yet I stood holding the milk bowl until dawn so I would not disturb my parents nor feed anyone before them. If I did this solely for Your pleasure, please move this rock.",
      "Immediately, the boulder shifted open! Serving parents sincerely is one of the greatest deeds beloved to Allah."
    ],
    moralBn: "পিতা-মাতার সেবা ও সম্মান কঠিন বিপদ থেকেও মুক্তির কারণ হয়।",
    moralEn: "Sincere devotion to parents can rescue us from the hardest trials.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "প্রথম ব্যক্তি সারারাত দুধের বাটি হাতে কেন দাঁড়িয়ে ছিলেন?",
      questionEn: "Why did the first man stand holding milk until dawn?",
      optionsBn: ["ঘুমন্ত পিতা-মাতার আগে অন্য কাউকে না খাওয়ানোর জন্য", "দুধ ঠান্ডা করার জন্য", "রাত জেগে গল্প করার জন্য", "বাইরের বৃষ্টি দেখার জন্য"],
      optionsEn: ["So no one would drink before his sleeping parents", "To cool the milk", "To tell stories", "To watch the rain"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (২২৭২) অনুযায়ী তিনি পিতা-মাতার ঘুম না ভাঙিয়ে ফজর পর্যন্ত তাঁদের অপেক্ষায় দাঁড়িয়ে ছিলেন।",
      explanationEn: "Per Sahih al-Bukhari (2272), he waited patiently until dawn out of deep respect for his parents."
    }
  },
  {
    id: "parents-2",
    category: "parents",
    titleBn: "‘মা, তারপর মা, তারপর মা, তারপর বাবা’",
    titleEn: "Your Mother Three Times, Then Your Father",
    referenceBn: "সহিহ বুখারি (৫৯৭১) ও সহিহ মুসলিম (২৫৪৮)",
    referenceEn: "Sahih al-Bukhari (5971) & Sahih Muslim (2548)",
    summaryBn: "নবীজি (সা.) সুন্দর আচরণের সবচেয়ে বেশি হকদার হিসেবে তিনবার মায়ের কথা এবং চতুর্থবার বাবার কথা বলেছেন।",
    summaryEn: "The Prophet (pbuh) named the mother three times before naming the father as most deserving of kind companionship.",
    contentBn: [
      "একদিন এক ব্যক্তি রাসুলুল্লাহ (সা.)-এর কাছে এসে জিজ্ঞেস করলেন: হে আল্লাহর রাসুল! মানুষের মধ্যে আমার উত্তম ব্যবহার ও সেবার সবচেয়ে বেশি হকদার কে?",
      "নবীজি (সা.) বললেন: ‘তোমার মা।’ লোকটি আবার জিজ্ঞেস করলেন: তারপর কে? নবীজি (সা.) বললেন: ‘তোমার মা।’",
      "লোকটি তৃতীয়বার জিজ্ঞেস করলেন: তারপর কে? নবীজি (সা.) আবারও বললেন: ‘তোমার মা।’",
      "লোকটি চতুর্থবার জিজ্ঞেস করলে নবীজি (সা.) বললেন: ‘তারপর তোমার বাবা।’",
      "কারণ মা সন্তানকে গর্ভে ধারণ করেন, কষ্ট করে জন্ম দেন এবং রাত জেগে দুধ পান করিয়ে বড় করেন; আর বাবাও পরম মমতায় সন্তানের ভরণপোষণ ও নিরাপত্তা দেন। তাই দুজনেরই সেবা করতে হবে।"
    ],
    contentEn: [
      "A man came to the Messenger of Allah (pbuh) and asked: Who among people is most deserving of my good companionship?",
      "The Prophet (pbuh) replied: 'Your mother.' The man asked: Then who? He replied: 'Your mother.'",
      "The man asked a third time: Then who? Again the Prophet (pbuh) answered: 'Your mother.'",
      "When asked a fourth time, the Prophet (pbuh) said: 'Then your father.'",
      "A mother endures immense hardship carrying, birthing, and nurturing her child, while a father tirelessly cares for and protects the family. Both deserve endless kindness."
    ],
    moralBn: "মায়ের মর্যাদা অত্যন্ত মহান এবং বাবা-মা উভয়েই আমাদের সর্বোত্তম আচরণের হকদার।",
    moralEn: "Mothers hold extraordinary honor, and both parents deserve our best conduct.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "নবীজি (সা.) উত্তম আচরণের হকদার হিসেবে মায়ের কথা কতবার বলেছেন?",
      questionEn: "How many times did the Prophet (pbuh) mention the mother first?",
      optionsBn: ["একবার", "দুইবার", "তিনবার", "চারবার"],
      optionsEn: ["Once", "Twice", "Three times", "Four times"],
      correctIndex: 2,
      explanationBn: "সহিহ বুখারি (৫৯৭১) অনুযায়ী নবীজি (সা.) তিনবার মায়ের কথা এবং চতুর্থবার বাবার কথা বলেছেন।",
      explanationEn: "In Sahih al-Bukhari (5971), the mother is named three times, then the father."
    }
  },
  {
    id: "parents-3",
    category: "parents",
    titleBn: "পিতা-মাতাকে ‘উফ’ শব্দটিও বলা যাবে না",
    titleEn: "Never Say Even 'Uff' to Your Parents",
    referenceBn: "আল-কুরআন: সূরা আল-ইসরা (১৭:২৩)",
    referenceEn: "Al-Quran: Surah Al-Isra (17:23)",
    summaryBn: "আল্লাহ তাআলা তাঁর ইবাদতের ঠিক পরেই পিতা-মাতার সাথে সদ্ব্যবহার করার এবং তাঁদের বিরক্ত হয়ে ‘উফ’ পর্যন্ত না বলার নির্দেশ দিয়েছেন।",
    summaryEn: "Right after commanding worship of Him alone, Allah forbids saying even 'Uff' or speaking harshly to parents.",
    contentBn: [
      "পবিত্র কুরআনের সূরা আল-ইসরায় আল্লাহ তাআলা ঘোষণা করেছেন—একমাত্র তাঁরই ইবাদত করতে হবে এবং পিতা-মাতার সাথে অত্যন্ত সুন্দর ব্যবহার করতে হবে।",
      "মা-বাবার একজন অথবা দুজনই যদি তোমাদের কাছে বার্ধক্যে পৌঁছে যান, তবে তাঁদের প্রতি বিরক্ত হয়ে ‘উফ’ শব্দটিও বলো না এবং তাঁদের ধমক দিও না।",
      "বরং তাঁদের সাথে সর্বদা সম্মানজনক, নম্র ও মিষ্টি ভাষায় কথা বলো। ‘উফ’ হলো বিরক্তির সবচেয়ে ছোট শব্দ—এমনকি সেটিও নিষিদ্ধ!",
      "তাই মা-বাবা কিছু বললে কখনো মুখ বাঁকাব না, রাগ করব না বা উচ্চস্বরে কথা বলব না; হাসিমুখে তাঁদের কথা শুনব।"
    ],
    contentEn: [
      "In Surah Al-Isra (17:23), Allah decrees that we worship Him alone and show kindness to our parents.",
      "If one or both of them reach old age with you, do not say to them even a word of annoyance like 'Uff', and never scold them.",
      "Instead, speak to them always with noble, gentle, and respectful words.",
      "Even the tiniest sigh of irritation is forbidden, teaching children to respond calmly and lovingly to mom and dad."
    ],
    moralBn: "বিরক্ত হয়ে কখনো মা-বাবার সাথে ‘উফ’ বলব না, সবসময় নরম ও মিষ্টি ভাষায় কথা বলব।",
    moralEn: "Never show annoyance to parents; always speak gently and respectfully.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "সূরা আল-ইসরা (১৭:২৩) অনুযায়ী পিতা-মাতাকে কোন ছোট্ট শব্দটিও বলা নিষেধ?",
      questionEn: "Which tiny word of annoyance is forbidden in Quran 17:23?",
      optionsBn: ["উফ", "সালাম", "শুকরান", "মাশাআল্লাহ"],
      optionsEn: ["Uff", "Salam", "Shukran", "MashaAllah"],
      correctIndex: 0,
      explanationBn: "সূরা আল-ইসরার ২৩ নম্বর আয়াতে বিরক্ত হয়ে ‘উফ’ শব্দটিও বলতে নিষেধ করা হয়েছে।",
      explanationEn: "Quran 17:23 forbids even saying 'Uff' out of annoyance to parents."
    }
  },
  {
    id: "parents-4",
    category: "parents",
    titleBn: "উওয়াইস আল-কারানির মায়ের প্রতি অসাধারণ সেবা",
    titleEn: "Uwais al-Qarani's Devotion to His Mother",
    referenceBn: "সহিহ মুসলিম (২৫৪২)",
    referenceEn: "Sahih Muslim (2542)",
    summaryBn: "ইয়েমেনের উওয়াইস আল-কারানি তাঁর মায়ের প্রতি অকৃত্রিম সেবার কারণে নবীজি (সা.)-এর প্রশংসা লাভ করেছিলেন।",
    summaryEn: "Uwais al-Qarani earned the Prophet's (pbuh) praise because of his extraordinary dutifulness to his mother.",
    contentBn: [
      "ইয়েমেনের কারান গোত্রে উওয়াইস নামে এক নেককার মানুষ বাস করতেন। তিনি নবীজি (সা.)-এর যুগেই জীবিত ছিলেন, কিন্তু মায়ের একান্ত সেবা করার কারণে তিনি মদিনায় আসতে পারেননি।",
      "সহিহ মুসলিমে বর্ণিত আছে—রাসুলুল্লাহ (সা.) হযরত উমর (রা.)-কে জানিয়ে দিয়েছিলেন যে উওয়াইস নামের এক ব্যক্তি আসবেন, যিনি তাঁর মায়ের প্রতি অত্যন্ত অনুগত ও সেবাপরায়ণ।",
      "নবীজি (সা.) বলেছিলেন: তিনি যদি আল্লাহর নামে কোনো শপথ করেন, তবে আল্লাহ তা পূরণ করে দেন! তাই তাঁর সাথে দেখা হলে নিজের ক্ষমার জন্য দুআ করিয়ে নিও।",
      "পরবর্তীতে হযরত উমর (রা.) তাঁর সাথে দেখা করে তাঁর কাছে নিজের জন্য দুআ চেয়েছিলেন। মায়ের সেবা একজন সাধারণ মানুষকে কত বড় মর্যাদায় পৌঁছে দেয়!"
    ],
    contentEn: [
      "In Yemen lived a righteous man named Uwais al-Qarani. Although alive during the Prophet's lifetime, he stayed home to care devotedly for his mother.",
      "In Sahih Muslim (2542), the Prophet (pbuh) informed Umar (ra) about Uwais and highlighted his deep dutifulness to his mother.",
      "The Prophet (pbuh) said that if Uwais makes an oath by Allah, Allah fulfills it, and advised Umar to ask Uwais to pray for his forgiveness.",
      "Later, Umar (ra) found him and humbly asked for his dua—showing how serving one's mother elevates a believer in Allah's sight."
    ],
    moralBn: "মায়ের খাঁটি সেবা মানুষকে আল্লাহর কাছে অতি মর্যাদাবান ও দুআ কবুলের যোগ্য করে।",
    moralEn: "Dedicated care for one's mother raises a person to immense honor with Allah.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "উওয়াইস আল-কারানি কোন বিশেষ গুণের জন্য নবীজি (সা.)-এর প্রশংসা পেয়েছিলেন?",
      questionEn: "For which noble quality was Uwais al-Qarani praised?",
      optionsBn: ["মায়ের প্রতি অত্যন্ত সেবাপরায়ণ হওয়ার জন্য", "ধনী হওয়ার জন্য", "যুদ্ধে নেতৃত্ব দেওয়ার জন্য", "সুন্দর বাড়ি বানানোর জন্য"],
      optionsEn: ["Being deeply dutiful to his mother", "Being wealthy", "Leading armies", "Building a mansion"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৫৪২) অনুযায়ী তিনি তাঁর মায়ের প্রতি অত্যন্ত সেবাপরায়ণ ও অনুগত ছিলেন।",
      explanationEn: "Per Sahih Muslim (2542), he was celebrated for his extraordinary kindness to his mother."
    }
  },
  {
    id: "parents-5",
    category: "parents",
    titleBn: "মা-বাবার জন্য কুরআনের সবচেয়ে সুন্দর দুআ",
    titleEn: "The Best Quranic Dua for Parents",
    referenceBn: "আল-কুরআন: সূরা আল-ইসরা (১৭:২৪)",
    referenceEn: "Al-Quran: Surah Al-Isra (17:24)",
    summaryBn: "আল্লাহ তাআলা নিজেই আমাদের শিখিয়েছেন কীভাবে প্রতিদিন মা-বাবার জন্য হাত তুলে দয়া ও রহমতের দুআ করতে হয়।",
    summaryEn: "Allah Himself taught children the sweetest prayer to ask mercy for mom and dad every day.",
    contentBn: [
      "আমাদের ছোটবেলায় মা-বাবা কত ভালোবাসা, কষ্ট ও মমতা দিয়ে আমাদের লালন-পালন করেন! অসুখ হলে রাত জেগে মাথায় হাত বুলিয়ে দেন।",
      "পবিত্র কুরআনের সূরা আল-ইসরার ২৪ নম্বর আয়াতে আল্লাহ আমাদের নির্দেশ দিয়েছেন: পিতা-মাতার সামনে বিনয়ের ডানা নত করে দাও।",
      "আর তাঁদের জন্য এভাবে দুআ করো: ‘রব্বির হামহুমা কামা রব্বায়ানি সাগীরা’ — হে আমার রব! তাঁদের দুজনের ওপর রহম করুন, যেমন তাঁরা আমাকে ছোটবেলায় পরম মমতায় লালন-পালন করেছেন।",
      "প্রতিদিন ফরজ সালাতের পর এবং ঘুমানোর আগে এই ছোট্ট দুআটি মা-বাবার জন্য পড়া প্রতিটি নেককার সন্তানের সুন্দর অভ্যাস।"
    ],
    contentEn: [
      "Mom and dad lovingly care for us when we are tiny, staying awake when we are sick and guiding every step.",
      "In Surah Al-Isra (17:24), Allah tells us to lower to them the wing of humility out of mercy.",
      "And say: 'Rabbirhamhuma kama rabbayani saghira' — My Lord, have mercy upon them as they brought me up when I was small.",
      "Reciting this sweet dua every day after prayer is a wonderful habit for every grateful child."
    ],
    moralBn: "প্রতিদিন মা-বাবার জন্য ‘রব্বির হামহুমা কামা রব্বায়ানি সাগীরা’ দুআটি পড়ব।",
    moralEn: "Pray 'Rabbirhamhuma kama rabbayani saghira' for your parents every day.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "মা-বাবার জন্য কুরআনের শেখানো দুআ ‘রব্বির হামহুমা কামা রব্বায়ানি সাগীরা’ কোন সূরায় আছে?",
      questionEn: "Which surah contains the dua 'Rabbirhamhuma kama rabbayani saghira'?",
      optionsBn: ["সূরা আল-ইসরা (১৭:২৪)", "সূরা আল-ফিল", "সূরা আল-কুরাইশ", "সূরা আল-মাউন"],
      optionsEn: ["Surah Al-Isra (17:24)", "Surah Al-Fil", "Surah Quraish", "Surah Al-Ma'un"],
      correctIndex: 0,
      explanationBn: "পবিত্র কুরআনের সূরা আল-ইসরার ২৪ নম্বর আয়াতে আল্লাহ এই দুআটি শিখিয়েছেন।",
      explanationEn: "Allah taught this mercy prayer in Surah Al-Isra (17:24)."
    }
  },
  {
    id: "parents-6",
    category: "parents",
    titleBn: "ক্রন্দনরত পিতা-মাতার সেবা জিহাদের চেয়েও উত্তম",
    titleEn: "Returning to Care for Weeping Parents",
    referenceBn: "সহিহ বুখারি (৩০০৪) ও সহিহ মুসলিম (২৫৪৯)",
    referenceEn: "Sahih al-Bukhari (3004) & Sahih Muslim (2549)",
    summaryBn: "একজন সাহাবি তাঁর পিতা-মাতাকে কাঁদিয়ে জিহাদে অংশ নিতে চাইলে নবীজি (সা.) তাঁকে ফিরে গিয়ে তাঁদের হাসাতে নির্দেশ দিলেন।",
    summaryEn: "When a companion left his parents weeping to join battle, the Prophet (pbuh) told him to go back and make them laugh.",
    contentBn: [
      "একবার এক ব্যক্তি রাসুলুল্লাহ (সা.)-এর কাছে এসে জিহাদে অংশ নেওয়ার অনুমতি চাইলেন।",
      "নবীজি (সা.) তাঁকে জিজ্ঞেস করলেন: তোমার পিতা-মাতা কি জীবিত আছেন? তিনি উত্তর দিলেন: হ্যাঁ, জীবিত আছেন।",
      "তখন নবীজি (সা.) তাঁকে বললেন: ‘তাহলে তাঁদের সেবা করার মাধ্যমেই তোমার জিহাদ করো!’",
      "অন্য সহিহ বর্ণনায় এসেছে, লোকটি বলেছিলেন তিনি মা-বাবাকে কাঁদতে রেখে এসেছেন। নবীজি (সা.) বললেন: ‘তাঁদের কাছে ফিরে যাও এবং যেভাবে তাঁদের কাঁদিয়েছ, ঠিক সেভাবেই তাঁদের হাসিয়ে খুশি করো।’"
    ],
    contentEn: [
      "A man once came to the Messenger of Allah (pbuh) asking permission to join battle.",
      "The Prophet (pbuh) asked: 'Are your parents alive?' The man answered: 'Yes.'",
      "The Prophet (pbuh) replied: 'Then strive in their service!'",
      "In another authentic narration, hearing that the man had left them weeping, the Prophet (pbuh) told him: 'Return to them and make them laugh just as you made them weep.'"
    ],
    moralBn: "মা-বাবাকে কখনো কষ্ট দিয়ে কাঁদাব না; বরং তাঁদের সেবা ও ভালোবাসায় খুশি রাখব।",
    moralEn: "Never make parents cry; bring joy and smiles to their hearts.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "মা-বাবাকে কাঁদিয়ে আসা ব্যক্তিকে নবীজি (সা.) কী নির্দেশ দিয়েছিলেন?",
      questionEn: "What did the Prophet (pbuh) tell the man who left his parents weeping?",
      optionsBn: ["ফিরে গিয়ে তাঁদের হাসিয়ে খুশি করতে", "আর কখনো ফিরে না যেতে", "বাজারে চলে যেতে", "অপেক্ষা করতে"],
      optionsEn: ["Go back and make them laugh", "Never return", "Go to the market", "Wait outside"],
      correctIndex: 0,
      explanationBn: "নবীজি (সা.) তাঁকে ফিরে গিয়ে পিতা-মাতার সেবা ও তাঁদের হাসিখুশি রাখার নির্দেশ দেন।",
      explanationEn: "The Prophet (pbuh) instructed him to return and bring smiles to his parents."
    }
  },
  {
    id: "parents-7",
    category: "parents",
    titleBn: "অমুসলিম মায়ের সাথেও আসমা (রা.)-এর উত্তম ব্যবহার",
    titleEn: "Asma's Kindness to Her Non-Muslim Mother",
    referenceBn: "সহিহ বুখারি (২৬২০) ও সহিহ মুসলিম (১০০৩)",
    referenceEn: "Sahih al-Bukhari (2620) & Sahih Muslim (1003)",
    summaryBn: "আসমা বিনতে আবু বকর (রা.)-এর অমুসলিম মা দেখা করতে এলে নবীজি (সা.) তাঁর সাথে সুসম্পর্ক ও সুন্দর আচরণ করার নির্দেশ দিলেন।",
    summaryEn: "When Asma's non-Muslim mother visited, the Prophet (pbuh) commanded her to honor and keep ties with her mother.",
    contentBn: [
      "হযরত আসমা বিনতে আবু বকর (রা.) মদিনায় বসবাস করছিলেন। তাঁর মা তখনও ইসলাম গ্রহণ করেননি এবং মক্কা থেকে আসমার কাছে বেড়াতে এলেন।",
      "আসমা (রা.) নবীজি (সা.)-এর কাছে গিয়ে জিজ্ঞেস করলেন: হে আল্লাহর রাসুল! আমার মা আমার কাছে এসেছেন এবং তিনি ইসলামের প্রতি আগ্রহী নন; আমি কি তাঁর সাথে ভালো ব্যবহার ও সম্পর্ক বজায় রাখব?",
      "নবীজি (সা.) স্পষ্ট ও মমতাময় কণ্ঠে বললেন: ‘হ্যাঁ, তোমার মায়ের সাথে সুসম্পর্ক বজায় রাখো এবং তাঁর সাথে উত্তম ব্যবহার করো।’",
      "ইসলামের শিক্ষা এতই সুন্দর যে পিতা-মাতা ভিন্ন ধর্মের হলেও শিরক ছাড়া সকল ভালো কাজে তাঁদের সাথে সদ্ব্যবহার করা ও সম্মান জানানো জরুরি।"
    ],
    contentEn: [
      "Asma bint Abi Bakr (ra) lived in Madinah when her mother, who was not yet Muslim, traveled from Makkah to visit her.",
      "Asma asked the Prophet (pbuh): 'My mother has come to me and she is not inclined to Islam. Should I keep good ties with her?'",
      "The Prophet (pbuh) replied kindly: 'Yes, maintain good ties with your mother.'",
      "Even when parents differ in faith, Islam commands children to remain kind, respectful, and loving while staying firm on Tawhid."
    ],
    moralBn: "পিতা-মাতা যেমন অবস্থায়ই থাকুন না কেন, তাঁদের সাথে সম্মান ও দয়ার আচরণ করতে হবে।",
    moralEn: "Always treat your parents with kindness and uphold family bonds.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "অমুসলিম মা দেখা করতে এলে নবীজি (সা.) আসমা (রা.)-কে কী বলেছিলেন?",
      questionEn: "What did the Prophet (pbuh) tell Asma regarding her visiting mother?",
      optionsBn: ["তাঁর সাথে সুসম্পর্ক ও উত্তম ব্যবহার করতে", "দরজা বন্ধ রাখতে", "কথা না বলতে", "চলে যেতে বলতে"],
      optionsEn: ["Maintain good ties with her", "Close the door", "Stay silent", "Send her away"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (২৬২০) অনুযায়ী নবীজি (সা.) তাঁকে মায়ের সাথে সুসম্পর্ক রাখার নির্দেশ দেন।",
      explanationEn: "In Sahih al-Bukhari (2620), he said: 'Yes, keep ties with your mother.'"
    }
  },
  {
    id: "parents-8",
    category: "parents",
    titleBn: "হযরত ইসমাইল (আ.)-এর বাবার প্রতি অপার আনুগত্য",
    titleEn: "Prophet Ismail's Noble Obedience",
    referenceBn: "আল-কুরআন: সূরা আস-সাফফাত (৩৭:১০২)",
    referenceEn: "Al-Quran: Surah As-Saffat (37:102)",
    summaryBn: "কঠিনতম পরীক্ষাতেও কিশোর ইসমাইল (আ.) অত্যন্ত বিনয় ও ধৈর্যের সাথে তাঁর বাবার আনুগত্য করেছিলেন।",
    summaryEn: "In the greatest test, young Ismail answered his father Ibrahim with gentle patience and complete trust in Allah.",
    contentBn: [
      "হযরত ইব্রাহিম (আ.) স্বপ্নে আল্লাহর পক্ষ থেকে একটি কঠিন পরীক্ষার আদেশ পেলেন। তিনি তাঁর প্রিয় কিশোর পুত্র ইসমাইল (আ.)-এর সাথে সেই বিষয়টি আলোচনা করলেন।",
      "ইসমাইল (আ.) কোনো রাগ, ভয় বা অভিযোগ করেননি। তিনি অত্যন্ত আদব ও শ্রদ্ধার সাথে বললেন: ‘হে আমার পিতা! আপনাকে যা আদেশ করা হয়েছে আপনি তা করুন। ইনশাআল্লাহ আপনি আমাকে ধৈর্যশীলদের মধ্যে পাবেন।’",
      "আল্লাহ তাআলা পিতা ও পুত্রের এই অনুপম ভালোবাসা, ঈমান ও আনুগত্যে অত্যন্ত সন্তুষ্ট হলেন এবং জান্নাত থেকে একটি দুম্বা পাঠিয়ে ইসমাইল (আ.)-কে রক্ষা করলেন।",
      "পিতা-মাতা যখন ভালো ও আল্লাহর সন্তুষ্টিমূলক কোনো কথা বলেন, আমাদেরও ইসমাইল (আ.)-এর মতো বিনয়ের সাথে মেনে নেওয়া উচিত।"
    ],
    contentEn: [
      "Prophet Ibrahim (pbuh) saw a divine test in a dream and spoke lovingly with his young son Ismail about Allah's command.",
      "Ismail showed neither fear nor complaint. Respectfully he replied: 'O my father, do as you are commanded. You will find me, if Allah wills, among the patient.'",
      "Pleased by their extraordinary faith and obedience, Allah rescued Ismail by providing a ram for sacrifice.",
      "Whenever our parents ask us to do something good, we should respond calmly and respectfully like Ismail (pbuh)."
    ],
    moralBn: "ভালো কাজে পিতা-মাতার কথা ধৈর্য ও বিনয়ের সাথে মানা নবীদের আদর্শ।",
    moralEn: "Responding to parents politely and patiently reflects prophetic character.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "কঠিন পরীক্ষার কথা শুনে ইসমাইল (আ.) তাঁর বাবাকে কী বলেছিলেন?",
      questionEn: "What did Ismail say to his father Ibrahim upon hearing the test?",
      optionsBn: ["আপনাকে যা আদেশ করা হয়েছে তা করুন, ইনশাআল্লাহ আমি ধৈর্য ধরব", "আমি ভয় পাচ্ছি", "আমি পালিয়ে যাব", "আমি শুনব না"],
      optionsEn: ["Do as you are commanded; InshaAllah I will be patient", "I am afraid", "I will run away", "I refuse"],
      correctIndex: 0,
      explanationBn: "সূরা আস-সাফফাত (৩৭:১০২) এ তাঁর এই অসাধারণ বিনয় ও আনুগত্য বর্ণিত হয়েছে।",
      explanationEn: "Quran 37:102 quotes Ismail's patient and dutiful reply."
    }
  },
  {
    id: "parents-9",
    category: "parents",
    titleBn: "হযরত ইয়াহিয়া (আ.) ও পিতা-মাতার প্রতি নম্রতা",
    titleEn: "Prophet Yahya's Kindness to His Parents",
    referenceBn: "আল-কুরআন: সূরা মারিয়াম (১৯:১৪)",
    referenceEn: "Al-Quran: Surah Maryam (19:14)",
    summaryBn: "আল্লাহ তাআলা কুরআনে হযরত ইয়াহিয়া (আ.)-এর প্রশংসা করেছেন যে তিনি ছিলেন পিতা-মাতার প্রতি অত্যন্ত সদয় ও বিনয়ী।",
    summaryEn: "Allah praised Prophet Yahya in the Quran for being dutiful to his parents and never arrogant or disobedient.",
    contentBn: [
      "পবিত্র কুরআনের সূরা মারিয়ামে আল্লাহ তাআলা হযরত ইয়াহিয়া (আ.)-এর সুন্দর চরিত্রের কথা বর্ণনা করেছেন।",
      "আল্লাহ বলেন: ‘আর তিনি ছিলেন তাঁর পিতা-মাতার প্রতি অত্যন্ত সদাচারী ও অনুগত এবং তিনি উদ্ধত ও অবাধ্য ছিলেন না।’",
      "খেয়াল করে দেখো—আল্লাহ একজন নবীকে যে বড় গুণটির জন্য প্রশংসা করেছেন, তা হলো পিতা-মাতার প্রতি বিনয়ী হওয়া এবং অহংকার না করা।",
      "আমরাও যদি মা-বাবার সাথে নম্র হই এবং কখনো অবাধ্য না হই, তবে আল্লাহ আমাদেরও ভালোবাসবেন।"
    ],
    contentEn: [
      "In Surah Maryam (19:14), Allah describes the shining character of Prophet Yahya (pbuh).",
      "Allah says: 'And he was dutiful to his parents, and he was not a disobedient tyrant.'",
      "Even as a noble prophet, being gentle and obedient to his parents was one of his brightest virtues.",
      "Every child who avoids arrogance and obeys mom and dad follows this blessed example."
    ],
    moralBn: "অহংকার ও অবাধ্যতা ছেড়ে মা-বাবার প্রতি নম্র ও বাধ্য সন্তান হবো।",
    moralEn: "Avoid stubbornness and stay gentle and dutiful to your parents.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "সূরা মারিয়াম (১৯:১৪) অনুযায়ী হযরত ইয়াহিয়া (আ.) পিতা-মাতার সাথে কেমন ছিলেন?",
      questionEn: "How does Quran 19:14 describe Prophet Yahya's attitude to his parents?",
      optionsBn: ["অত্যন্ত সদাচারী, অনুগত ও বিনয়ী", "অহংকারী", "অবাধ্য", "উদাসীন"],
      optionsEn: ["Dutiful, gentle, and never disobedient", "Arrogant", "Disobedient", "Indifferent"],
      correctIndex: 0,
      explanationBn: "কুরআন স্পষ্ট বলেছে তিনি ছিলেন পিতা-মাতার অনুগত এবং উদ্ধত ও অবাধ্য ছিলেন না।",
      explanationEn: "Quran 19:14 affirms Yahya was dutiful and neither arrogant nor disobedient."
    }
  },
  {
    id: "parents-10",
    category: "parents",
    titleBn: "দোলনায় শিশু ঈসা (আ.) এর মায়ের প্রতি সম্মানের ঘোষণা",
    titleEn: "Infant Isa Speaking About Honoring His Mother",
    referenceBn: "আল-কুরআন: সূরা মারিয়াম (১৯:৩০-৩২)",
    referenceEn: "Al-Quran: Surah Maryam (19:30-32)",
    summaryBn: "আল্লাহর হুকুমে দোলনায় কথা বলার প্রথম ভাষণেই হযরত ঈসা (আ.) তাঁর মায়ের প্রতি সদাচারী হওয়ার কথা ঘোষণা করলেন।",
    summaryEn: "In his very first miraculous words from the cradle, Prophet Isa announced he was made dutiful to his mother.",
    contentBn: [
      "হযরত মারিয়াম (আ.) এর কোলে থাকা শিশু ঈসা (আ.) যখন আল্লাহর অলৌকিক কুদরতে দোলনায় শুয়ে কথা বলেছিলেন, তখন তিনি নিজের জীবনের সবচেয়ে বড় গুণগুলোর কথা জানিয়েছিলেন।",
      "তিনি বলেছিলেন: ‘নিশ্চয়ই আমি আল্লাহর বান্দা। তিনি আমাকে কিতাব দিয়েছেন, নবী বানিয়েছেন এবং আমার মায়ের প্রতি আমাকে অত্যন্ত অনুগত ও সদাচারী করেছেন।’",
      "তিনি আরও বলেছিলেন: ‘আল্লাহ আমাকে উদ্ধত ও হতভাগা করেননি।’",
      "একদম শৈশব থেকেই মায়ের প্রতি সদাচারী হওয়া যে কত বড় সৌভাগ্যের বিষয়, তা এই আয়াত আমাদের মনে করিয়ে দেয়।"
    ],
    contentEn: [
      "When Allah granted infant Isa (pbuh) the miracle of speech in the cradle, he declared the great blessings Allah gave him.",
      "Among those words he said: 'And He has made me dutiful to my mother, and He has not made me a wretched tyrant.'",
      "Honoring his mother was highlighted right at the very start of his miraculous life.",
      "Respecting our mothers brings blessing and protects us from being harsh or unkind."
    ],
    moralBn: "মায়ের প্রতি সদাচারী হওয়া আল্লাহর দেওয়া এক মহান নিয়ামত ও সৌভাগ্য।",
    moralEn: "Being dutiful to your mother is a tremendous blessing from Allah.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "সূরা মারিয়াম (১৯:৩২) অনুযায়ী হযরত ঈসা (আ.) কার প্রতি সদাচারী হওয়ার কথা বলেছিলেন?",
      questionEn: "Whom did infant Isa declare he was made dutiful to in Quran 19:32?",
      optionsBn: ["তাঁর মায়ের প্রতি", "প্রতিবেশী রাজার প্রতি", "ব্যবসায়ীর প্রতি", "বন্ধুর প্রতি"],
      optionsEn: ["His mother", "A king", "A merchant", "A friend"],
      correctIndex: 0,
      explanationBn: "সূরা মারিয়াম (১৯:৩২) এ ঈসা (আ.) বলেন, আল্লাহ তাঁকে তাঁর মায়ের প্রতি সদাচারী করেছেন।",
      explanationEn: "Quran 19:32 explicitly mentions being dutiful to his mother."
    }
  },
  {
    id: "parents-11",
    category: "parents",
    titleBn: "বাবা জান্নাতের মাঝখানের দরজা",
    titleEn: "The Father Is the Middle Gate of Paradise",
    referenceBn: "জামে তিরমিজি (১৯০০) — সহিহ",
    referenceEn: "Jami` at-Tirmidhi (1900) — Sahih",
    summaryBn: "নবীজি (সা.) জানিয়েছেন—পিতা হলেন জান্নাতের সবচেয়ে উত্তম ও মাঝখানের দরজা; চাইলেই সন্তান সেই দরজা রক্ষা করতে পারে।",
    summaryEn: "The Prophet (pbuh) taught that the father is the middle (best) gate of Paradise.",
    contentBn: [
      "একবার এক ব্যক্তি হযরত আবু দারদা (রা.)-এর কাছে এসে পরামর্শ চাইলেন। আবু দারদা (রা.) তাঁকে রাসুলুল্লাহ (সা.)-এর একটি অমূল্য বাণী শোনালেন।",
      "নবীজি (সা.) বলেছেন: ‘বাবা হলেন জান্নাতের মধ্যবর্তী (সর্বোত্তম) দরজা। তাই তুমি চাইলে এই দরজাটি নষ্ট করে দিতে পারো, অথবা এটিকে যত্নে রক্ষা করতে পারো।’",
      "বাবা পরিবারের জন্য রোদে পুড়ে, বৃষ্টিতে ভিজে কষ্ট করে আমাদের খাবার, পোশাক ও পড়াশোনার ব্যবস্থা করেন।",
      "তাই বাবার সাথে ভদ্র ব্যবহার, তাঁর কথা শোনা এবং তাঁর জন্য দুআ করা আমাদের জান্নাতে যাওয়ার সুন্দর পথ খুলে দেয়।"
    ],
    contentEn: [
      "Abu Darda (ra) shared a golden saying of the Prophet (pbuh) about fathers.",
      "The Messenger of Allah (pbuh) said: 'The father is the middle gate of Paradise. So if you wish, you may lose that gate, or guard it carefully.'",
      "Fathers work tirelessly to provide food, shelter, safety, and education for their children.",
      "Honoring, obeying, and praying for our fathers keeps that blessed gate of Paradise open."
    ],
    moralBn: "বাবাকে সম্মান ও সেবা করে জান্নাতের মাঝখানের দরজাটি রক্ষা করব।",
    moralEn: "Honor your father to guard the middle gate of Paradise.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "সহিহ হাদিসে বাবাকে জান্নাতের কী হিসেবে বর্ণনা করা হয়েছে?",
      questionEn: "What is the father called in Jami` at-Tirmidhi (1900)?",
      optionsBn: ["জান্নাতের মাঝখানের দরজা", "একটি নদী", "একটি পাহাড়", "একটি বাগান"],
      optionsEn: ["The middle gate of Paradise", "A river", "A mountain", "A garden"],
      correctIndex: 0,
      explanationBn: "জামে তিরমিজি (১৯০০) অনুযায়ী বাবা হলেন জান্নাতের মধ্যবর্তী বা সর্বোত্তম দরজা।",
      explanationEn: "The Prophet (pbuh) called the father the middle gate of Paradise."
    }
  },
  {
    id: "parents-12",
    category: "parents",
    titleBn: "আল্লাহর সন্তুষ্টি পিতা-মাতার সন্তুষ্টিতেই",
    titleEn: "Allah's Pleasure Lies in Parents' Pleasure",
    referenceBn: "আল-আদাবুল মুফরাদ (২) ও জামে তিরমিজি (১৮৯৯) — সহিহ",
    referenceEn: "Al-Adab al-Mufrad (2) & Tirmidhi (1899) — Sahih",
    summaryBn: "মা-বাবা খুশি থাকলে আল্লাহ খুশি হন, আর মা-বাবা অসন্তুষ্ট হলে আল্লাহও অসন্তুষ্ট হন—এই মহান শিক্ষা।",
    summaryEn: "The Lord's pleasure is tied to the pleasure of parents, and His displeasure follows their displeasure.",
    contentBn: [
      "হযরত আবদুল্লাহ ইবনে আমর (রা.) থেকে বর্ণিত হয়েছে যে রাসুলুল্লাহ (সা.) একদম সহজ ও স্পষ্ট ভাষায় একটি গভীর সত্য বলেছেন।",
      "নবীজি (সা.) ইরশাদ করেছেন: ‘রবের (আল্লাহর) সন্তুষ্টি রয়েছে পিতা-মাতার সন্তুষ্টির মধ্যে, এবং রবের অসন্তুষ্টি রয়েছে পিতা-মাতার অসন্তুষ্টির মধ্যে।’",
      "অর্থাৎ আমরা যদি চাই আল্লাহ আমাদের ওপর খুশি হোন, তবে প্রথমে ঘরের ভেতরে মা-বাবার মুখে হাসি ফোটাতে হবে।",
      "ছোটখাটো কাজে মা-বাবাকে সাহায্য করা, পড়তে বসতে বললে সঙ্গে সঙ্গে বসা এবং দুষ্টুমি না করা তাঁদের মন খুশি করে দেয়।"
    ],
    contentEn: [
      "Abdullah ibn Amr (ra) narrated a short, unforgettable rule taught by the Prophet (pbuh).",
      "He said: 'The pleasure of the Lord is in the pleasure of the parent, and the displeasure of the Lord is in the displeasure of the parent.'",
      "If a child wants Allah to be happy with them, the journey begins right at home by pleasing mom and dad.",
      "Helping with chores, listening promptly, and being polite fills parents' hearts with joy."
    ],
    moralBn: "আল্লাহর সন্তুষ্টি পেতে হলে আগে মা-বাবাকে খুশি রাখতে হবে।",
    moralEn: "Seek Allah's pleasure by bringing happiness to your parents.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "সহিহ হাদিস অনুযায়ী আল্লাহর সন্তুষ্টি কোথায় রয়েছে?",
      questionEn: "Where does Allah's pleasure lie according to the Prophet (pbuh)?",
      optionsBn: ["পিতা-মাতার সন্তুষ্টির মধ্যে", "বেশি ঘুমের মধ্যে", "খেলনা জমানোর মধ্যে", "অহংকারের মধ্যে"],
      optionsEn: ["In the pleasure of parents", "In excessive sleep", "In collecting toys", "In arrogance"],
      correctIndex: 0,
      explanationBn: "নবীজি (সা.) স্পষ্ট বলেছেন, রবের সন্তুষ্টি পিতা-মাতার সন্তুষ্টির মধ্যেই রয়েছে।",
      explanationEn: "The Prophet (pbuh) taught Allah's pleasure is in the parents' pleasure."
    }
  },
  {
    id: "parents-13",
    category: "parents",
    titleBn: "হযরত ইউসুফ (আ.)-এর পিতা-মাতাকে রাজসিংহাসনে বসিয়ে সম্মান",
    titleEn: "Prophet Yusuf Raising His Parents to Honor",
    referenceBn: "আল-কুরআন: সূরা ইউসুফ (১২:১০০)",
    referenceEn: "Al-Quran: Surah Yusuf (12:100)",
    summaryBn: "মিসরের বিশাল ক্ষমতার অধিকারী হয়েও হযরত ইউসুফ (আ.) নিজের পিতা-মাতাকে সম্মানের সাথে উচ্চ আসনে বসিয়েছিলেন।",
    summaryEn: "Even as a powerful leader in Egypt, Prophet Yusuf respectfully lifted his parents onto the seat of honor.",
    contentBn: [
      "অনেক বছর বিচ্ছেদের পর যখন হযরত ইয়াকুব (আ.) ও তাঁর পরিবার মিসরে হযরত ইউসুফ (আ.)-এর কাছে পৌঁছালেন, তখন ইউসুফ (আ.) ছিলেন মিসরের অত্যন্ত ক্ষমতাশালী শাসক।",
      "কিন্তু বড় পদে গিয়েও তিনি এক বিন্দুও অহংকার করেননি। তিনি নিজে এগিয়ে গিয়ে মা-বাবাকে সাদরে বরণ করলেন এবং সম্মানের সাথে নিজের সিংহাসনে বসালেন।",
      "এরপর তিনি আল্লাহর শুকরিয়া আদায় করে বললেন: ‘হে আমার পিতা! এটিই আমার সেই পুরনো স্বপ্নের ব্যাখ্যা; নিশ্চয়ই আমার রব তা সত্য করেছেন।’",
      "আমরা যত বড়ই হই না কেন, যত বড় চাকরি বা পদমর্যাদাই পাই না কেন—মা-বাবার সামনে সর্বদা বিনয়ী থাকব।"
    ],
    contentEn: [
      "After years of separation, Prophet Yusuf (pbuh) was a mighty leader in Egypt when his parents finally arrived.",
      "Rather than feeling proud of his position, Yusuf warmly welcomed his parents and raised them respectfully onto his throne.",
      "Then he gratefully reminded his father of how Allah fulfilled his childhood dream with wisdom and mercy.",
      "No matter how successful or grown-up we become, we must always seat our parents in the highest place of honor."
    ],
    moralBn: "যত বড় ও সফলই হই না কেন, মা-বাবাকে সর্বদা সর্বোচ্চ আসনে সম্মান দেব।",
    moralEn: "No matter how successful you become, always honor your parents above all.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "মিসরের শাসক হওয়ার পর হযরত ইউসুফ (আ.) পিতা-মাতাকে কীভাবে সম্মান দেখান?",
      questionEn: "How did Prophet Yusuf honor his parents in Egypt?",
      optionsBn: ["তাঁদের নিজের সিংহাসনে সম্মানের সাথে বসিয়ে", "দরজায় দাঁড় করিয়ে রেখে", "কথা না বলে", "অন্য শহরে পাঠিয়ে"],
      optionsEn: ["Raising them respectfully onto his throne", "Keeping them at the door", "Staying silent", "Sending them away"],
      correctIndex: 0,
      explanationBn: "সূরা ইউসুফ (১২:১০০) অনুযায়ী তিনি পিতা-মাতাকে সম্মানের সাথে নিজের সিংহাসনে বসিয়েছিলেন।",
      explanationEn: "Quran 12:100 states he raised his parents onto the throne."
    }
  },
  {
    id: "parents-14",
    category: "parents",
    titleBn: "পিতা-মাতাকে গালি দেওয়া বা গালির কারণ হওয়া মহাপাপ",
    titleEn: "Never Insult Parents or Cause Others To",
    referenceBn: "সহিহ বুখারি (৫৯৭৩) ও সহিহ মুসলিম (৯০)",
    referenceEn: "Sahih al-Bukhari (5973) & Sahih Muslim (90)",
    summaryBn: "অন্যের মা-বাবাকে খারাপ কথা বললে সেও ফিরিয়ে নিজের মা-বাবাকে খারাপ বলবে—তাই নবীজি (সা.) এটিকে কবিরা গুনাহ বলেছেন।",
    summaryEn: "The Prophet (pbuh) warned that insulting someone else's parents causes your own parents to be insulted in return.",
    contentBn: [
      "একদিন রাসুলুল্লাহ (সা.) সাহাবিদের বললেন: সবচেয়ে বড় কবিরা গুনাহগুলোর একটি হলো কোনো ব্যক্তির নিজের পিতা-মাতাকে গালি দেওয়া।",
      "সাহাবিরা অবাক হয়ে জিজ্ঞেস করলেন: হে আল্লাহর রাসুল! কেউ কি নিজের পিতা-মাতাকে গালি দিতে পারে?",
      "নবীজি (সা.) বুঝিয়ে বললেন: ‘হ্যাঁ! সে অন্য একজনের বাবাকে গালি দেয়, তখন ওই ব্যক্তি তার বাবাকে গালি দেয়; আর সে অন্যজনের মাকে গালি দেয়, তখন ওই ব্যক্তি তার মাকে গালি দেয়।’",
      "তাই বন্ধুদের সাথে ঝগড়া হলেও কখনো কারও মা-বাবাকে নিয়ে খারাপ কথা বলব না; তাহলে আমাদের নিজের মা-বাবার সম্মানও নিরাপদ থাকবে।"
    ],
    contentEn: [
      "The Prophet (pbuh) warned that cursing one's own parents is among the gravest sins.",
      "Surprised, the companions asked: 'O Messenger of Allah, how can anyone curse their own parents?'",
      "He explained: 'He curses the father of another man, who then curses his father in return; and he curses another man's mother, who then curses his mother.'",
      "Even when upset with friends, never speak poorly of anyone's mom or dad."
    ],
    moralBn: "নিজের মা-বাবাকে সম্মান করতে হলে অন্য কারও মা-বাবাকেও কখনো খারাপ কথা বলব না।",
    moralEn: "Protect your parents' honor by never insulting anyone else's parents.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "নবীজি (সা.) কীভাবে একজন নিজের পিতা-মাতাকে গালি দেয় বলে বুঝিয়েছেন?",
      questionEn: "How does a person end up cursing their own parents?",
      optionsBn: ["অন্যের মা-বাবাকে গালি দিয়ে ফিরতি গালি ডেকে এনে", "ঘরে সালাম দিয়ে", "বেশি পড়াশোনা করে", "খেলাধুলা করে"],
      optionsEn: ["By insulting another's parents and provoking a reply", "By saying Salam", "By studying", "By playing"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৫৯৭৩) অনুযায়ী অন্যের মা-বাবাকে গালি দিলে সেও পাল্টা নিজের মা-বাবাকে গালি দেয়।",
      explanationEn: "Sahih al-Bukhari (5973) explains insulting others' parents brings insults back to one's own."
    }
  },
  {
    id: "parents-15",
    category: "parents",
    titleBn: "বাবার বন্ধুর সাথেও ইবনে উমর (রা.)-এর অসাধারণ সম্মান",
    titleEn: "Ibn Umar Honoring His Father's Friend",
    referenceBn: "সহিহ মুসলিম (২৫৫২)",
    referenceEn: "Sahih Muslim (2552)",
    summaryBn: "পিতা মারা যাওয়ার পরও তাঁর প্রিয় বন্ধুকে নিজের পাগড়ি ও বাহন উপহার দিয়ে আবদুল্লাহ ইবনে উমর (রা.) দেখিয়েছিলেন প্রকৃত আনুগত্য।",
    summaryEn: "Years after his father passed away, Ibn Umar gave his turban and donkey to his father's old friend to honor his dad.",
    contentBn: [
      "একবার হযরত আবদুল্লাহ ইবনে উমর (রা.) মক্কার পথে যাচ্ছিলেন। রাস্তায় একজন বেদুঈন ব্যক্তির সাথে দেখা হলে তিনি তাঁকে খুব সম্মানের সাথে সালাম দিলেন।",
      "এরপর নিজের মাথার পাগড়িটি খুলে তাঁকে পরিয়ে দিলেন এবং নিজের চড়ার গাধাটিও তাঁকে উপহার হিসেবে দিয়ে দিলেন!",
      "সঙ্গীরা অবাক হয়ে বললেন: ওনাকে এত সম্মান দিলেন কেন? ইবনে উমর (রা.) হেসে বললেন: ‘ইনি ছিলেন আমার বাবা উমর ইবনুল খাত্তাব (রা.)-এর প্রিয় বন্ধু।’",
      "আর আমি রাসুলুল্লাহ (সা.)-কে বলতে শুনেছি: ‘পিতা-মাতার মৃত্যুর পর সবচেয়ে বড় সদাচার হলো তাঁদের প্রিয় বন্ধুদের সাথে ভালো সম্পর্ক রাখা ও সম্মান করা।’"
    ],
    contentEn: [
      "While traveling toward Makkah, Abdullah ibn Umar (ra) met a desert traveler and greeted him with great warmth.",
      "To everyone's surprise, he placed his own turban on the man's head and gifted him the donkey he was riding!",
      "When companions wondered why, Ibn Umar explained that the man's father had been a beloved friend of his father, Umar (ra).",
      "He quoted the Prophet (pbuh): 'The finest act of dutifulness is for a person to keep ties with the loved ones of his father after he passes away.'"
    ],
    moralBn: "মা-বাবার বন্ধুবান্ধব ও আত্মীয়স্বজনকে সম্মান করাও মা-বাবার প্রতি ভালোবাসার অংশ।",
    moralEn: "Honoring your parents' friends is a beautiful form of devotion.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "হযরত ইবনে উমর (রা.) রাস্তায় দেখা হওয়া ওই ব্যক্তিকে নিজের পাগড়ি ও বাহন কেন দিলেন?",
      questionEn: "Why did Ibn Umar give his turban and mount to the traveler?",
      optionsBn: ["তিনি তাঁর বাবার প্রিয় বন্ধু ছিলেন বলে", "তিনি অচেনা ব্যবসায়ী ছিলেন বলে", "রাস্তা হারানোর কারণে", "টাকার বিনিময়ে"],
      optionsEn: ["He was connected to his father's close friend", "He was a trader", "He was lost", "For money"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৫৫২) অনুযায়ী তিনি বাবার বন্ধুকে সম্মান করতেই এই উপহার দিয়েছিলেন।",
      explanationEn: "Per Sahih Muslim (2552), honoring a father's friends is a noble act of devotion."
    }
  },
  {
    id: "parents-16",
    category: "parents",
    titleBn: "আবু হুরায়রা (রা.)-এর মায়ের জন্য হিদায়াতের দুআ",
    titleEn: "Abu Hurairah's Prayer for His Mother",
    referenceBn: "সহিহ মুসলিম (২৪৯১)",
    referenceEn: "Sahih Muslim (2491)",
    summaryBn: "মায়ের মন ইসলামের দিকে নরম করার জন্য হযরত আবু হুরায়রা (রা.) কাঁদতে কাঁদতে নবীজি (সা.)-এর কাছে দুআ চেয়েছিলেন।",
    summaryEn: "Crying softly for his mother's guidance, Abu Hurairah asked the Prophet (pbuh) to pray for her, and Allah answered.",
    contentBn: [
      "হযরত আবু হুরায়রা (রা.) তাঁর মাকে ভীষণ ভালোবাসতেন এবং প্রতিদিন তাঁকে ভালোবাসার সাথে ইসলামের দাওয়াত দিতেন।",
      "একদিন মা মনখারাপ করার মতো একটি কথা বললে আবু হুরায়রা (রা.) রাগ না করে কাঁদতে কাঁদতে নবীজি (সা.)-এর কাছে গেলেন এবং অনুরোধ করলেন: ‘হে আল্লাহর রাসুল! আমার মায়ের হিদায়াতের জন্য আল্লাহর কাছে দুআ করুন।’",
      "নবীজি (সা.) হাত তুলে দুআ করলেন: ‘হে আল্লাহ! আবু হুরায়রার মাকে হিদায়াত দান করুন।’",
      "খুশি হয়ে তিনি বাড়ি ফিরে দেখেন দরজা ভেতর থেকে বন্ধ, ভেতরে পানির শব্দ! গোসল সেরে বেরিয়ে এসেই তাঁর মা কালিমা পড়ে ইসলাম গ্রহণ করলেন! মায়ের ওপর রাগ না করে তাঁর জন্য দুআ করাই সবচেয়ে উত্তম।"
    ],
    contentEn: [
      "Abu Hurairah (ra) deeply loved his mother and gently invited her toward Islam.",
      "One day, hurt by a harsh reply, he did not yell back—he went weeping to the Prophet (pbuh) and asked him to pray for her guidance.",
      "The Prophet (pbuh) prayed: 'O Allah, guide the mother of Abu Hurairah.'",
      "Returning joyfully, Abu Hurairah waited patiently outside until his mother washed up, opened the door, and embraced Islam! Prayer works wonders."
    ],
    moralBn: "মা-বাবা কখনো মনখারাপ করা কথা বললেও রাগ না করে তাঁদের জন্য ভালো দুআ করব।",
    moralEn: "Never react with anger to parents; respond with love and sincere dua.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "হযরত আবু হুরায়রা (রা.) মনখারাপ হয়ে নবীজি (সা.)-এর কাছে কী চেয়েছিলেন?",
      questionEn: "What did Abu Hurairah ask the Prophet (pbuh) when feeling sad?",
      optionsBn: ["তাঁর মায়ের হিদায়াতের জন্য দুআ", "অন্য দেশে যাওয়ার অনুমতি", "নতুন পোশাক", "খাবার"],
      optionsEn: ["A dua for his mother's guidance", "Travel permission", "New clothes", "Food"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৪৯১) অনুযায়ী নবীজি (সা.)-এর দুআর ফলেই তাঁর মা ইসলাম গ্রহণ করেছিলেন।",
      explanationEn: "Per Sahih Muslim (2491), the Prophet's dua led directly to his mother's acceptance of Islam."
    }
  },
  {
    id: "parents-17",
    category: "parents",
    titleBn: "ঘর থেকে বের ও ফেরার সময় মাকে সালাম দেওয়া",
    titleEn: "Always Greeting Your Mother With Salam",
    referenceBn: "আল-আদাবুল মুফরাদ (১২) — হাসান/সহিহ",
    referenceEn: "Al-Adab al-Mufrad (12) — Authentic",
    summaryBn: "হযরত আবু হুরায়রা (রা.) ঘর থেকে বের হওয়ার আগে ও ফিরে এসেই মাকে সালাম ও দুআ দিতেন।",
    summaryEn: "Every time Abu Hurairah left or returned home, he greeted his mother lovingly and thanked her.",
    contentBn: [
      "হযরত আবু হুরায়রা (রা.) যখনই ঘর থেকে বের হতে চাইতেন, তখন মায়ের দরজার সামনে দাঁড়িয়ে মধুর কণ্ঠে বলতেন: ‘আসসালামু আলাইকি ইয়া উম্মাতাহ ওয়া রাহমাতুল্লাহি ওয়া বারাকাতুহ।’",
      "তাঁর মাও ভালোবাসায় জবাব দিতেন। তারপর আবু হুরায়রা (রা.) বলতেন: ‘আল্লাহ আপনার ওপর রহম করুন, যেভাবে আপনি আমাকে ছোটবেলায় বড় করেছেন।’",
      "আবার বাইরে থেকে ফিরে এসেও একইভাবে প্রথমেই মাকে সালাম দিতেন এবং তাঁর খোঁজখবর নিতেন।",
      "স্কুলে যাওয়ার সময় ও বাড়ি ফিরে এসে মা-বাবাকে সুন্দরভাবে সালাম দেওয়া ঘরের ভেতর বরকত ও ভালোবাসা বাড়িয়ে দেয়।"
    ],
    contentEn: [
      "Whenever Abu Hurairah (ra) left home, he paused at his mother's door and said: 'Assalamu alaiki, O mother, and Allah's mercy and blessings.'",
      "Then he prayed: 'May Allah have mercy on you just as you raised me when I was small.'",
      "Upon returning home, he repeated the exact same warm greeting first before doing anything else.",
      "Greeting mom and dad warmly when leaving and entering fills the home with love and barakah."
    ],
    moralBn: "ঘর থেকে বের হওয়া ও ফেরার সময় সবার আগে মা-বাবাকে সালাম দেব।",
    moralEn: "Always greet mom and dad first when leaving and returning home.",
    ageGroup: "4-10 years",
    quiz: {
      questionBn: "হযরত আবু হুরায়রা (রা.) বাড়ি ফিরে সবার আগে কী করতেন?",
      questionEn: "What did Abu Hurairah do first whenever returning home?",
      optionsBn: ["মাকে সালাম ও দুআ দিতেন", "ঘুমিয়ে পড়তেন", "বাইরে চলে যেতেন", "চুপ করে বসে থাকতেন"],
      optionsEn: ["Greeted his mother with Salam and dua", "Went to sleep", "Left again", "Stayed silent"],
      correctIndex: 0,
      explanationBn: "আল-আদাবুল মুফরাদ (১২) এ তাঁর এই সুন্দর সালাম ও দুআর অভ্যাসটি বর্ণিত হয়েছে।",
      explanationEn: "Al-Adab al-Mufrad (12) records his loving greetings to his mother."
    }
  },
  {
    id: "parents-18",
    category: "parents",
    titleBn: "মা-কে কাঁধে নিয়ে তাওয়াফ করলেও কি হক শোধ হয়?",
    titleEn: "Can Carrying One's Mother Repay Even One Breath?",
    referenceBn: "আল-আদাবুল মুফরাদ (১১) — সহিহ",
    referenceEn: "Al-Adab al-Mufrad (11) — Sahih",
    summaryBn: "ইয়েমেনের এক ব্যক্তি মাকে পিঠে নিয়ে কাবা তাওয়াফ করিয়েও একটি দীর্ঘশ্বাসের ঋণ শোধ করতে পারেননি।",
    summaryEn: "A devoted son carried his mother on his back around the Ka'bah, yet Ibn Umar told him it couldn't repay even one labor sigh.",
    contentBn: [
      "একবার ইয়েমেনের এক ব্যক্তি তাঁর বৃদ্ধ মাকে নিজের কাঁধে বহন করে পবিত্র কাবাঘর তাওয়াফ করছিলেন।",
      "তাঁর সাথে দেখা হলো সাহাবি আবদুল্লাহ ইবনে উমর (রা.)-এর। যুবকটি গর্বের সাথে নয়, বরং আশার সাথে জিজ্ঞেস করলেন: ‘আমি কি এভাবে আমার মায়ের ঋণ শোধ করতে পেরেছি?’",
      "ইবনে উমর (রা.) কোমলভাবে উত্তর দিলেন: ‘না, জন্ম দেওয়ার সময় মায়ের কষ্টের একটি দীর্ঘশ্বাসের ঋণও এখনো শোধ হয়নি!’",
      "তাই মা-বাবার জন্য ছোটখাটো কাজ করে কখনো মনে করা যাবে না যে অনেক করে ফেলেছি; বরং আজীবন বিনয়ী হয়ে তাঁদের সেবা করতে হবে।"
    ],
    contentEn: [
      "A man from Yemen carried his elderly mother on his back as he performed Tawaf around the Ka'bah.",
      "Seeing Abdullah ibn Umar (ra), he asked hopefully: 'Have I repaid my mother?'",
      "Ibn Umar replied gently: 'No, not even for a single sigh of her pain when she gave birth to you.'",
      "Our parents' sacrifices are priceless, reminding us to remain humble and grateful our whole lives."
    ],
    moralBn: "মা-বাবার ঋণ কখনো শোধ হয় না; তাই সবসময় কৃতজ্ঞ ও বিনয়ী হয়ে সেবা করব।",
    moralEn: "Parents' sacrifices can never be fully repaid, so serve them with humility.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "মাকে কাঁধে নিয়ে তাওয়াফ করা যুবককে ইবনে উমর (রা.) কী বলেছিলেন?",
      questionEn: "What did Ibn Umar tell the son carrying his mother around the Ka'bah?",
      optionsBn: ["তাঁর একটি দীর্ঘশ্বাসের ঋণও শোধ হয়নি", "সব ঋণ শোধ হয়ে গেছে", "আর সেবা লাগবে না", "বাড়ি চলে যাও"],
      optionsEn: ["Not even a single sigh of her pain was repaid", "All debts are paid", "Stop serving", "Go home"],
      correctIndex: 0,
      explanationBn: "আল-আদাবুল মুফরাদ (১১) অনুযায়ী জন্মের কষ্টের একটি দীর্ঘশ্বাসও শোধ হয় না।",
      explanationEn: "Per Al-Adab al-Mufrad (11), not even one painful sigh of childbirth can be repaid."
    }
  },
  {
    id: "parents-19",
    category: "parents",
    titleBn: "মায়ের পায়ের কাছেই থাকো — সেখানেই জান্নাত",
    titleEn: "Stay Close to Your Mother for Paradise",
    referenceBn: "সুনান আন-নাসায়ি (৩১০৪) — সহিহ",
    referenceEn: "Sunan an-Nasa'i (3104) — Sahih",
    summaryBn: "জাহিমা (রা.) জিহাদে যেতে চাইলে নবীজি (সা.) বললেন—তোমার মা জীবিত আছেন? তবে তাঁর পায়ের কাছেই (সেবায়) থাকো, ওখানেই জান্নাত।",
    summaryEn: "The Prophet (pbuh) told Jahimah to stay closely serving his mother, for Paradise lies right at her feet.",
    contentBn: [
      "সাহাবি জাহিমা (রা.) রাসুলুল্লাহ (সা.)-এর কাছে এসে বললেন: হে আল্লাহর রাসুল! আমি জিহাদে যেতে চাই এবং আপনার পরামর্শ নিতে এসেছি।",
      "নবীজি (সা.) জিজ্ঞেস করলেন: ‘তোমার মা কি জীবিত আছেন?’ তিনি বললেন: হ্যাঁ, আছেন।",
      "তখন নবীজি (সা.) বললেন: ‘তাহলে তাঁর কাছেই লেগে থাকো (তাঁর সেবা করো); কারণ জান্নাত তাঁর পায়ের নিচেই রয়েছে।’",
      "অর্থাৎ মায়ের প্রতি বিনয়ী হওয়া, তাঁর হাত-পা টিপে দেওয়া ও সকল ছোট-বড় কাজে সহযোগিতা করাই জান্নাত লাভের সবচেয়ে সহজ রাস্তা!"
    ],
    contentEn: [
      "Jahimah (ra) came to the Prophet (pbuh) seeking advice about going to battle.",
      "The Prophet (pbuh) asked: 'Do you have a mother?' He replied: 'Yes.'",
      "He told him: 'Stay with her (and serve her), for Paradise is beneath her feet.'",
      "Caring humbly for our mothers right at home opens the sweetest path to Jannah."
    ],
    moralBn: "মায়ের সেবার মধ্যেই লুকিয়ে আছে জান্নাত লাভের সহজ পথ।",
    moralEn: "Serving your mother diligently is a direct path toward Jannah.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "সুনান আন-নাসায়ি (৩১০৪) অনুযায়ী জান্নাত কোথায় অবস্থিত?",
      questionEn: "Where did the Prophet (pbuh) say Paradise lies in Sunan an-Nasa'i (3104)?",
      optionsBn: ["মায়ের পায়ের নিচে (মায়ের সেবায়)", "আকাশে", "বনে", "সাগরে"],
      optionsEn: ["Beneath the mother's feet", "In the clouds", "In a forest", "In the sea"],
      correctIndex: 0,
      explanationBn: "নবীজি (সা.) বলেছেন, মায়ের সেবাতেই জান্নাত রয়েছে।",
      explanationEn: "The Prophet (pbuh) told Jahimah to stay with his mother because Paradise is beneath her feet."
    }
  },
  {
    id: "parents-20",
    category: "parents",
    titleBn: "দুজন বৃদ্ধ পিতা-মাতা পেয়েও যে জান্নাত হারাল",
    titleEn: "A Great Opportunity to Enter Paradise",
    referenceBn: "সহিহ মুসলিম (২৫৫১)",
    referenceEn: "Sahih Muslim (2551)",
    summaryBn: "বৃদ্ধ পিতা-মাতাকে সেবা করার সুবর্ণ সুযোগ পেয়েও যারা অবহেলা করে, নবীজি (সা.) তাদের ব্যাপারে কঠোর সতর্কতা জানিয়েছেন।",
    summaryEn: "The Prophet (pbuh) warned against wasting the priceless opportunity of entering Paradise by serving elderly parents.",
    contentBn: [
      "একদিন রাসুলুল্লাহ (সা.) বললেন: ‘তার নাক ধুলায় মলিন হোক (সে ব্যর্থ হোক)!’ তিনবার তিনি এ কথা বললেন।",
      "সাহাবিরা জিজ্ঞেস করলেন: কার কথা বলছেন হে আল্লাহর রাসুল?",
      "নবীজি (সা.) বললেন: ‘যে ব্যক্তি তার বৃদ্ধ পিতা-মাতাকে—তাদের একজন বা দুজনকেই—পেল, কিন্তু তাদের সেবা করে জান্নাতে প্রবেশ করতে পারল না!’",
      "অর্থাৎ পিতা-মাতা বেঁচে থাকা আল্লাহর দেওয়া এক অমূল্য উপহার; প্রতিদিন তাঁদের সেবা করা আমাদের জান্নাতের দিকে এগিয়ে নিয়ে যায়।"
    ],
    contentEn: [
      "The Prophet (pbuh) once said three times: 'May he be humbled!'",
      "The companions asked whom he meant.",
      "He replied: 'The one who reaches old age with one or both of his parents, yet does not enter Paradise through serving them.'",
      "Having parents alive is a priceless gift—every moment of kindness is a step closer to Paradise."
    ],
    moralBn: "মা-বাবা বেঁচে থাকা এক বড় সুযোগ; কখনো তাঁদের সেবায় অবহেলা করব না।",
    moralEn: "Never neglect the precious blessing of serving parents while they are alive.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "সহিহ মুসলিম (২৫৫১) অনুযায়ী কাকে ব্যর্থ বলা হয়েছে?",
      questionEn: "Who was warned as missing a huge chance in Sahih Muslim (2551)?",
      optionsBn: ["বৃদ্ধ মা-বাবাকে পেয়েও সেবা করে জান্নাত না কামানো ব্যক্তি", "কম খেলাধুলা করা শিশু", "তাড়াতাড়ি ঘুমানো ব্যক্তি", "দরিদ্র মানুষ"],
      optionsEn: ["One who neglects serving elderly parents", "A child playing less", "An early sleeper", "A poor person"],
      correctIndex: 0,
      explanationBn: "বৃদ্ধ মা-বাবার সেবা না করে জান্নাত থেকে বঞ্চিত হওয়া ব্যক্তিকে সতর্ক করা হয়েছে।",
      explanationEn: "The hadith warns anyone who misses Paradise despite having elderly parents to serve."
    }
  },
  {
    id: "parents-21",
    category: "parents",
    titleBn: "আল্লাহর কাছে সবচেয়ে প্রিয় আমলের মধ্যে পিতা-মাতার সেবা",
    titleEn: "Honoring Parents Is Among the Most Beloved Deeds",
    referenceBn: "সহিহ বুখারি (৫২৭) ও সহিহ মুসলিম (৮৫)",
    referenceEn: "Sahih al-Bukhari (527) & Sahih Muslim (85)",
    summaryBn: "সময়মতো সালাতের ঠিক পরেই আল্লাহর কাছে সবচেয়ে প্রিয় আমল হলো পিতা-মাতার সাথে সুন্দর আচরণ।",
    summaryEn: "Right after praying on time, kindness to parents is named the most beloved deed to Allah.",
    contentBn: [
      "সাহাবি আবদুল্লাহ ইবনে মাসউদ (রা.) নবীজি (সা.)-কে জিজ্ঞেস করলেন: হে আল্লাহর রাসুল! কোন আমল আল্লাহর কাছে সবচেয়ে বেশি প্রিয়?",
      "নবীজি (সা.) প্রথমে বললেন: ‘সময়মতো সালাত আদায় করা।’",
      "তিনি জিজ্ঞেস করলেন: তারপর কোনটি? নবীজি (সা.) বললেন: ‘পিতা-মাতার সাথে সদ্ব্যবহার করা।’",
      "তিনি জিজ্ঞেস করলেন: তারপর কোনটি? নবীজি (সা.) বললেন: ‘আল্লাহর পথে সংগ্রাম করা।’ তাই সালাত পড়ার মতোই মা-বাবার সেবাও আমাদের রোজকার বড় আমল!"
    ],
    contentEn: [
      "Abdullah ibn Mas'ud (ra) asked the Prophet (pbuh): 'Which deed is most beloved to Allah?'",
      "He answered: 'Prayer offered at its proper time.'",
      "Asked what comes next, he replied: 'Being dutiful and kind to one's parents.'",
      "Asked again, he said: 'Striving in the path of Allah.' Kindness to parents sits right beside Salah!"
    ],
    moralBn: "সময়মতো নামাজ পড়ার ঠিক পরেই সবচেয়ে প্রিয় কাজ হলো মা-বাবার সেবা করা।",
    moralEn: "After Salah on time, kindness to parents is the deed Allah loves most.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "সহিহ বুখারি (৫২৭) অনুযায়ী সময়মতো সালাতের ঠিক পরেই কোন আমলটি সবচেয়ে প্রিয়?",
      questionEn: "Which deed comes immediately after timely Salah in Sahih al-Bukhari (527)?",
      optionsBn: ["পিতা-মাতার সাথে সদ্ব্যবহার", "বেশি ঘুমানো", "টাকা জমানো", "ভ্রমণ করা"],
      optionsEn: ["Kindness to parents", "Sleeping late", "Saving coins", "Traveling"],
      correctIndex: 0,
      explanationBn: "নবীজি (সা.) বলেছেন, সময়মতো সালাতের পরপরই পিতা-মাতার সাথে সদ্ব্যবহার সবচেয়ে প্রিয়।",
      explanationEn: "Being dutiful to parents ranks directly after prayer on time."
    }
  },
  {
    id: "parents-22",
    category: "parents",
    titleBn: "শিরকের পর সবচেয়ে বড় পাপ পিতা-মাতার অবাধ্যতা",
    titleEn: "Disobeying Parents Is a Major Sin",
    referenceBn: "সহিহ বুখারি (৫৯৭৬) ও সহিহ মুসলিম (৮৭)",
    referenceEn: "Sahih al-Bukhari (5976) & Sahih Muslim (87)",
    summaryBn: "নবীজি (সা.) আল্লাহর সাথে শিরক করার ঠিক পরেই পিতা-মাতার অবাধ্যতাকে সবচেয়ে বড় গুনাহ বলেছেন।",
    summaryEn: "The Prophet (pbuh) listed disobeying parents right after shirk among the greatest sins.",
    contentBn: [
      "একবার রাসুলুল্লাহ (সা.) সাহাবিদের বললেন: আমি কি তোমাদের সবচেয়ে বড় কবিরা গুনাহগুলোর কথা বলে দেব না? সাহাবিরা বললেন: অবশ্যই, হে আল্লাহর রাসুল!",
      "তখন নবীজি (সা.) বললেন: ‘আল্লাহর সাথে শিরক করা এবং পিতা-মাতার অবাধ্য হওয়া।’",
      "একথা শুনে আমরা বুঝতে পারি, মা-বাবার সাথে অসদাচরণ, জেদ করা বা তাঁদের মনে কষ্ট দেওয়া কোনো ছোট ভুল নয়।",
      "ছোট থেকেই আমরা ভালো কাজে মা-বাবার কথা শুনে চলার অভ্যাস গড়ে তুলব।"
    ],
    contentEn: [
      "The Prophet (pbuh) asked his companions: 'Shall I tell you about the greatest of major sins?'",
      "He then said: 'Associating partners with Allah (shirk), and being disobedient to parents.'",
      "This teaches children that being stubborn or disrespectful to mom and dad is a serious mistake.",
      "Always obey parents in goodness to earn Allah's forgiveness and love."
    ],
    moralBn: "কখনোই মা-বাবার অবাধ্য হব না এবং তাঁদের মনে কষ্ট দেব না।",
    moralEn: "Never be disobedient or hurtful toward your parents.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "আল্লাহর সাথে শিরক করার ঠিক পরেই কোন কাজটিকে বড় গুনাহ বলা হয়েছে?",
      questionEn: "Which sin is mentioned right after shirk in Sahih al-Bukhari (5976)?",
      optionsBn: ["পিতা-মাতার অবাধ্য হওয়া", "দেরিতে খাওয়া", "ছোট খেলনা হারানো", "পাখি দেখা"],
      optionsEn: ["Disobeying parents", "Eating late", "Losing a toy", "Watching birds"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৫৯৭৬) অনুযায়ী শিরকের পরপরই পিতা-মাতার অবাধ্যতা বড় গুনাহ।",
      explanationEn: "Disobeying parents is listed directly after shirk."
    }
  },
  {
    id: "parents-23",
    category: "parents",
    titleBn: "হযরত ইব্রাহিম (আ.)-এর বাবার সাথে কোমল ও ভদ্র ভাষা",
    titleEn: "Prophet Ibrahim's Gentle Speech to His Father",
    referenceBn: "আল-কুরআন: সূরা মারিয়াম (১৯:৪১-৪৭)",
    referenceEn: "Al-Quran: Surah Maryam (19:41-47)",
    summaryBn: "বাবা কঠোর কথা ও পাথর মারার হুমকি দেওয়ার পরও হযরত ইব্রাহিম (আ.) তাঁকে ‘হে আমার প্রিয় পিতা’ বলে সালাম দিয়ে কথা বলেছিলেন।",
    summaryEn: "Even when his father grew angry and threatened him, Prophet Ibrahim kept calling him 'O my father' and answered with Salam.",
    contentBn: [
      "হযরত ইব্রাহিম (আ.)-এর পিতা মূর্তি পূজা করতেন। ইব্রাহিম (আ.) তাঁকে অত্যন্ত বিনয় ও মমতার সাথে সত্যের পথে ডাকতেন।",
      "তিনি বারবার ‘ইয়া আবাতি’ (হে আমার প্রিয় পিতা!) বলে কথা বলতেন—একবারও কর্কশ শব্দ ব্যবহার করেননি।",
      "তাঁর বাবা রেগে গিয়ে বললেন: ‘তুমি যদি না থামো, তবে আমি তোমাকে পাথর মেরে তাড়িয়ে দেব!’",
      "তারপরও ইব্রাহিম (আ.) রাগ করেননি! বরং শান্ত কণ্ঠে বললেন: ‘সালামুন আলাইক (আপনার ওপর শান্তি বর্ষিত হোক)! আমি আমার রবের কাছে আপনার জন্য ক্ষমা প্রার্থনা করব।’"
    ],
    contentEn: [
      "Prophet Ibrahim's father worshiped idols, yet Ibrahim always invited him to the truth with deep gentleness.",
      "He lovingly addressed him 'O my father!' again and again without ever raising his voice.",
      "Even when his father threatened to stone him, Ibrahim replied peacefully: 'Peace be upon you! I will ask my Lord to forgive you.'",
      "What a breathtaking lesson in staying respectful and soft-spoken even when things are hard."
    ],
    moralBn: "পরিস্থিতি যেমনই হোক, বাবার সাথে সর্বদা ‘সালাম’ ও ভদ্র-নম্র ভাষায় কথা বলব।",
    moralEn: "Keep your tone gentle and respectful with parents even in difficult moments.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "বাবা রাগ করার পরও হযরত ইব্রাহিম (আ.) কী উত্তর দিয়েছিলেন?",
      questionEn: "How did Prophet Ibrahim reply when his father got angry?",
      optionsBn: ["সালাম দিয়ে ও তাঁর ক্ষমার জন্য দুআ করার কথা বলে", "উচ্চস্বরে তর্ক করে", "গালি দিয়ে", "জিনিস ভেঙে"],
      optionsEn: ["With peace (Salam) and promising to pray for him", "By shouting back", "By insulting him", "By breaking items"],
      correctIndex: 0,
      explanationBn: "সূরা মারিয়াম (১৯:৪৭) অনুযায়ী ইব্রাহিম (আ.) সালাম জানিয়ে তাঁর জন্য ক্ষমার দুআ করার প্রতিশ্রুতি দেন।",
      explanationEn: "Quran 19:47 quotes Ibrahim replying 'Peace be upon you; I will ask forgiveness for you.'"
    }
  },
  {
    id: "parents-24",
    category: "parents",
    titleBn: "মা-বাবার মৃত্যুর পরও তাঁদের জন্য ৪টি সুন্দর কাজ",
    titleEn: "Continuing Kindness After Parents Pass Away",
    referenceBn: "সুনান আবু দাউদ (৫১৪২) — হাসান/সহিহ",
    referenceEn: "Sunan Abi Dawud (5142) — Authentic",
    summaryBn: "মা-বাবা চলে যাওয়ার পরও দুআ, ক্ষমা প্রার্থনা, তাঁদের ওয়াদা পূরণ এবং বন্ধু ও আত্মীয়দের সম্মান করে সেবা চালিয়ে যাওয়া যায়।",
    summaryEn: "Children can keep honoring parents after death through dua, fulfilling promises, honoring friends, and keeping family ties.",
    contentBn: [
      "একবার এক ব্যক্তি নবীজি (সা.)-কে জিজ্ঞেস করলেন: হে আল্লাহর রাসুল! আমার পিতা-মাতার মৃত্যুর পর কি তাঁদের প্রতি সদাচার করার কোনো কাজ বাকি আছে?",
      "নবীজি (সা.) অত্যন্ত আশা জাগানিয়া উত্তর দিলেন: ‘হ্যাঁ! তাঁদের জন্য সালাত ও দুআ করা, তাঁদের জন্য আল্লাহর কাছে ক্ষমা প্রার্থনা করা।’",
      "‘তাঁদের দেওয়া কোনো ওয়াদা বা চুক্তি পূরণ করা, তাঁদের মাধ্যমে তৈরি হওয়া আত্মীয়তা বজায় রাখা এবং তাঁদের বন্ধুদের সম্মান করা।’",
      "মা-বাবা বেঁচে থাকলেও এবং চলে গেলেও তাঁদের জন্য প্রতিদিন হাত তুলে দুআ করাই সবচেয়ে মিষ্টি উপহার।"
    ],
    contentEn: [
      "A man asked the Prophet (pbuh): 'Is there any kindness left that I can show my parents after they pass away?'",
      "The Prophet (pbuh) replied: 'Yes! Praying for them, asking Allah's forgiveness for them,'",
      "'Fulfilling their promises, maintaining kinship tied through them, and honoring their friends.'",
      "A child's loving prayers keep reaching parents even after they leave this world."
    ],
    moralBn: "সর্বদা মা-বাবার জন্য দুআ ও ক্ষমা প্রার্থনা করা একটি চিরস্থায়ী নেক আমল।",
    moralEn: "Praying for your parents is a lifelong act of love.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "মা-বাবার মৃত্যুর পরও কোন কাজটির মাধ্যমে তাঁদের প্রতি সদাচার করা যায়?",
      questionEn: "Which deed continues to honor parents after they pass away?",
      optionsBn: ["তাঁদের জন্য দুআ, ক্ষমা প্রার্থনা ও বন্ধুদের সম্মান করা", "তাঁদের ভুলে যাওয়া", "আত্মীয়দের সাথে ঝগড়া করা", "রাগ করে থাকা"],
      optionsEn: ["Praying for them and honoring their friends", "Forgetting them", "Fighting relatives", "Staying angry"],
      correctIndex: 0,
      explanationBn: "সুনান আবু দাউদ (৫১৪২) এ দুআ, ইস্তিগফার, ওয়াদা পূরণ ও বন্ধুদের সম্মানের কথা এসেছে।",
      explanationEn: "Sunan Abi Dawud (5142) lists dua, forgiveness, fulfilling promises, and honoring friends."
    }
  },
  {
    id: "parents-25",
    category: "parents",
    titleBn: "নবীজি (সা.)-এর মায়ের কবরের পাশে অশ্রুসজল স্মৃতি",
    titleEn: "The Prophet's Tender Love for His Mother",
    referenceBn: "সহিহ মুসলিম (৯৭৬)",
    referenceEn: "Sahih Muslim (976)",
    summaryBn: "বছরের পর বছর পার হওয়ার পরও মায়ের কবর জিয়ারত করতে গিয়ে রাসুলুল্লাহ (সা.) আবেগে কেঁদেছিলেন।",
    summaryEn: "Years later, visiting his mother's grave, the Prophet (pbuh) wept softly out of tender love and memory.",
    contentBn: [
      "রাসুলুল্লাহ (সা.) যখন একদম ছোট্ট ছিলেন, তখনই তাঁর মা আমিনা ইন্তেকাল করেছিলেন।",
      "অনেক বছর পর মক্কা বিজয়ের আগে বা এক সফরে তিনি আল্লাহর অনুমতিক্রমে তাঁর মায়ের কবর জিয়ারত করতে গেলেন।",
      "সেখানে গিয়ে নবীজি (সা.) এতটাই কেঁদেছিলেন যে তাঁর চারপাশের সাহাবিরাও চোখের পানি ধরে রাখতে পারেননি!",
      "একজন সন্তানের হৃদয়ে মায়ের প্রতি ভালোবাসা কত গভীর হওয়া উচিত, আমাদের প্রিয় নবী (সা.) তা নিজের আচরণেই দেখিয়ে গেছেন।"
    ],
    contentEn: [
      "The Prophet (pbuh) lost his beloved mother Aminah when he was just a small child.",
      "Many years later, with Allah's permission, he visited her resting place.",
      "There he wept so tenderly that all the companions standing around him wept too.",
      "Even decades later, a noble heart never forgets the warmth and love of a mother."
    ],
    moralBn: "সর্বদা মা-বাবাকে গভীর ভালোবাসা ও মমতার সাথে স্মরণ করব।",
    moralEn: "Always hold love and gratitude for your parents in your heart.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "মায়ের কবর জিয়ারত করতে গিয়ে নবীজি (সা.) কী করেছিলেন?",
      questionEn: "What happened when the Prophet (pbuh) visited his mother's grave?",
      optionsBn: ["গভীর ভালোবাসায় কেঁদেছিলেন", "হেসেছিলেন", "খেলাধুলা করেছিলেন", "তাড়াতাড়ি দৌড়ে গিয়েছিলেন"],
      optionsEn: ["He wept tenderly out of love", "He laughed", "He played", "He hurried away"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (৯৭৬) অনুযায়ী তিনি এতটাই কেঁদেছিলেন যে সাহাবিরাও কেঁদে ফেলেছিলেন।",
      explanationEn: "Per Sahih Muslim (976), he wept deeply, moving the companions to tears."
    }
  },
  {
    id: "parents-26",
    category: "parents",
    titleBn: "নম্রতার ডানা নত করা ও পিতা-মাতার সম্মান",
    titleEn: "Lowering the Wing of Humility",
    referenceBn: "আল-কুরআন: সূরা আল-ইসরা (১৭:২৪)",
    referenceEn: "Al-Quran: Surah Al-Isra (17:24)",
    summaryBn: "পাখি যেমন তার ছানাকে ডানা দিয়ে মমতায় আগলে রাখে, তেমন বিনয় ও দয়ায় মা-বাবার সামনে নত হওয়ার শিক্ষা।",
    summaryEn: "Just as a bird softens its wings gently, Allah tells children to show complete humility and mercy to parents.",
    contentBn: [
      "আল্লাহ তাআলা সূরা আল-ইসরায় একটি খুব সুন্দর উপমা দিয়েছেন: ‘আর দয়াপরবশ হয়ে তাঁদের (পিতা-মাতার) সামনে বিনয়ের ডানা নত করে দাও।’",
      "খেয়াল করেছ? পাখি যখন তার বাচ্চাদের কাছে আসে বা বিশ্রাম নেয়, তখন ডানাগুলো নরম করে গুটিয়ে নেয়—অহংকার করে ফুলায় না।",
      "তেমনি মা-বাবার সামনে কখনো বুক ফুলিয়ে, রাগ করে বা অহংকার নিয়ে দাঁড়াব না।",
      "তাঁদের সামনে শান্ত, ভদ্র, হাসিমুখে ও বিনয়ী হয়ে থাকা আল্লাহর নির্দেশ।"
    ],
    contentEn: [
      "In Surah Al-Isra (17:24), Allah uses a gentle image: 'Lower to them the wing of humility out of mercy.'",
      "Just like a bird softens and lowers its wings carefully, children should stay calm, gentle, and humble before mom and dad.",
      "Never stomp around, slam doors, or raise your chin proudly when parents speak.",
      "Humility in front of parents warms the entire home."
    ],
    moralBn: "মা-বাবার সামনে সবসময় শান্ত, বিনয়ী ও হাসিমুখে থাকব।",
    moralEn: "Show gentle humility and kindness whenever speaking with parents.",
    ageGroup: "4-10 years",
    quiz: {
      questionBn: "সূরা আল-ইসরা (১৭:২৪) অনুযায়ী মা-বাবার সামনে কী নত করে দিতে বলা হয়েছে?",
      questionEn: "What does Allah tell us to lower before our parents in Quran 17:24?",
      optionsBn: ["বিনয়ের ডানা", "অহংকারের ঝান্ডা", "হাতের বই", "খেলনা"],
      optionsEn: ["The wing of humility", "A flag of pride", "A book", "A toy"],
      correctIndex: 0,
      explanationBn: "আয়াতে দয়াপরবশ হয়ে বিনয়ের ডানা নত করে দেওয়ার নির্দেশ দেওয়া হয়েছে।",
      explanationEn: "Quran 17:24 commands lowering the wing of humility out of mercy."
    }
  },
  {
    id: "parents-27",
    category: "parents",
    titleBn: "মা-বাবার কৃতজ্ঞতা আদায় করা আল্লাহর শুকরিয়ার সাথে যুক্ত",
    titleEn: "Thank Allah, and Thank Your Parents",
    referenceBn: "আল-কুরআন: সূরা লুকমান (৩১:১৪)",
    referenceEn: "Al-Quran: Surah Luqman (31:14)",
    summaryBn: "আল্লাহ বলেছেন—আমার প্রতি কৃতজ্ঞ হও এবং তোমার পিতা-মাতার প্রতিও কৃতজ্ঞ হও।",
    summaryEn: "Allah paired gratitude toward Himself directly with gratitude toward mom and dad.",
    contentBn: [
      "পবিত্র কুরআনের সূরা লুকমানের ১৪ নম্বর আয়াতে আল্লাহ তাআলা বলেন: ‘আমি মানুষকে তার পিতা-মাতার ব্যাপারে সদাচারের নির্দেশ দিয়েছি।’",
      "‘তার মা তাকে কষ্টের পর কষ্ট সহ্য করে গর্ভে ধারণ করেছেন এবং দুই বছর ধরে দুধ পান করিয়েছেন। তাই তুমি আমার কৃতজ্ঞতা আদায় করো এবং তোমার পিতা-মাতারও কৃতজ্ঞতা আদায় করো।’",
      "আমরা যখন মাকে ‘জাযাকিল্লাহু খায়রান’ বা ‘ধন্যবাদ মা’ এবং বাবাকে ‘ধন্যবাদ বাবা’ বলি, তখন তাঁদের সব ক্লান্তি মুহূর্তেই দূর হয়ে যায়।",
      "আল্লাহর শুকরিয়ার সাথে মা-বাবার শুকরিয়া আদায় করা মুমিনের সুন্দর গুণ।"
    ],
    contentEn: [
      "In Surah Luqman (31:14), Allah reminds us how mothers carry children through hardship upon hardship and nurse them for two years.",
      "Then Allah commands: 'Be grateful to Me and to your parents; to Me is the final return.'",
      "Saying 'Thank you, Mama' and 'JazakAllahu khairan, Baba' wipes away their tiredness instantly.",
      "A thankful child earns love from both Allah and parents."
    ],
    moralBn: "প্রতিদিন মা-বাবার ছোট-বড় প্রতিটি উপকারের জন্য ‘ধন্যবাদ’ ও ‘জাযাকাল্লাহু খায়রান’ বলব।",
    moralEn: "Say thank you and JazakAllahu khairan to your parents every day.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "সূরা লুকমান (৩১:১৪) অনুযায়ী আল্লাহর কৃতজ্ঞতার পরপরই কার কৃতজ্ঞতা আদায় করতে বলা হয়েছে?",
      questionEn: "Whose gratitude is paired with gratitude to Allah in Quran 31:14?",
      optionsBn: ["পিতা-মাতার", "দোকানদারের", "প্রতিবেশীর", "ভ্রমণকারীর"],
      optionsEn: ["Parents", "Shopkeepers", "Neighbors", "Travelers"],
      correctIndex: 0,
      explanationBn: "সূরা লুকমান (৩১:১৪) এ আল্লাহর শুকরিয়ার সাথে পিতা-মাতার শুকরিয়া আদায়ের নির্দেশ এসেছে।",
      explanationEn: "Quran 31:14 says: 'Be grateful to Me and to your parents.'"
    }
  },
  {
    id: "parents-28",
    category: "parents",
    titleBn: "শিরকের আদেশ ছাড়া সকল ভালো কাজে আনুগত্য",
    titleEn: "Respecting Parents Even When Disagreeing",
    referenceBn: "আল-কুরআন: সূরা লুকমান (৩১:১৫)",
    referenceEn: "Al-Quran: Surah Luqman (31:15)",
    summaryBn: "মা-বাবা যদি কখনো আল্লাহর অবাধ্য হওয়ার কথা বলেন, তবে শুধু সেটি মানা যাবে না—কিন্তু দুনিয়ায় তাঁদের সাথে তবুও ভালো ব্যবহার করতে হবে।",
    summaryEn: "Even if parents asked someone to commit shirk, obey Allah only—yet still accompany them kindly in daily life.",
    contentBn: [
      "সূরা লুকমানের ১৫ নম্বর আয়াতে আল্লাহ একটি অত্যন্ত ন্যায়পরায়ণ নীতি শিখিয়েছেন।",
      "যদি পিতা-মাতা কখনো আল্লাহর সাথে শিরক করতে চাপ দেন, তবে সে ক্ষেত্রে তাঁদের আনুগত্য করা যাবে না; কারণ সৃষ্টিকর্তার অবাধ্য হয়ে কোনো সৃষ্টির আনুগত্য করা যায় না।",
      "কিন্তু ঠিক এর পরই আল্লাহ বলেছেন: ‘তবুও দুনিয়াতে তাঁদের সাথে সদ্ভাবে ও উত্তম আচরণের সাথে বসবাস করবে।’",
      "এমনকি বড় মতভেদেও বেয়াদবি করা যাবে না; বরং বিনয়, সেবা ও ভালোবাসা বজায় রাখতে হবে।"
    ],
    contentEn: [
      "Surah Luqman (31:15) gives a crystal-clear, fair guideline for life.",
      "If parents ever pushed a child toward shirk, one must not obey in disobedience to Allah.",
      "Yet immediately Allah adds: 'But accompany them in this world with appropriate kindness.'",
      "Even in serious disagreement, politeness and gentle care must never disappear."
    ],
    moralBn: "শুধুমাত্র ভালো ও হালাল কাজে আনুগত্য করব, আর সম্মান ও ভদ্রতা কখনোই ছাড়ব না।",
    moralEn: "Never disobey Allah, yet always remain kind and polite to parents.",
    ageGroup: "7-12 years",
    quiz: {
      questionBn: "সূরা লুকমান (৩১:১৫) অনুযায়ী মতভেদ থাকলেও দুনিয়ায় মা-বাবার সাথে কেমন ব্যবহার করতে হবে?",
      questionEn: "How must you accompany parents in this world according to Quran 31:15?",
      optionsBn: ["সদ্ভাবে ও উত্তম আচরণের সাথে", "রাগ করে", "কথা বন্ধ করে", "অভদ্রভাবে"],
      optionsEn: ["With appropriate kindness", "With anger", "Silently forever", "Rudely"],
      correctIndex: 0,
      explanationBn: "আয়াতে স্পষ্টভাবে ‘দুনিয়াতে তাঁদের সাথে সদ্ভাবে বসবাস করবে’ বলা হয়েছে।",
      explanationEn: "Quran 31:15 instructs: 'Accompany them in this world with appropriate kindness.'"
    }
  },
  {
    id: "parents-29",
    category: "parents",
    titleBn: "নবী ইব্রাহিম (আ.)-এর পিতা-মাতার জন্য ক্ষমার দুআ",
    titleEn: "Prophet Ibrahim's Prayer for Parents on Judgment Day",
    referenceBn: "আল-কুরআন: সূরা ইব্রাহিম (১৪:৪১)",
    referenceEn: "Al-Quran: Surah Ibrahim (14:41)",
    summaryBn: "কিয়ামতের কঠিন দিনে হিসাবের সময় যেন আল্লাহ আমাদের, আমাদের পিতা-মাতাকে এবং সকল মুমিনকে ক্ষমা করেন—সেই মহান দুআ।",
    summaryEn: "Prophet Ibrahim prayed that Allah forgive him, his parents, and all believers on the Day of Account.",
    contentBn: [
      "পবিত্র কুরআনে হযরত ইব্রাহিম (আ.)-এর অনেকগুলো সুন্দর দুআ সংরক্ষিত আছে। তার মধ্যে একটি হলো সূরা ইব্রাহিমের ৪১ নম্বর আয়াত।",
      "তিনি দুআ করেছিলেন: ‘রব্বানাগফিরলি ওয়ালিওয়ালিদাইয়্যা ওয়ালিল মু’মিনিনা ইয়াওমা ইয়াকুমুল হিসাব।’",
      "অর্থ: হে আমাদের রব! যেদিন হিসাব কায়েম হবে, সেদিন আমাকে, আমার পিতা-মাতাকে এবং সকল মুমিনকে ক্ষমা করুন।",
      "আমরা প্রতিটি সালাতের শেষে সালাম ফেরানোর আগে এই দুআটি পড়তে পারি।"
    ],
    contentEn: [
      "Surah Ibrahim (14:41) preserves one of the most beloved prayers of Prophet Ibrahim (pbuh).",
      "He prayed: 'Our Lord, forgive me and my parents and the believers the Day the account is established.'",
      "It reminds children to remember their parents' forgiveness even for the Hereafter.",
      "You can say this blessed prayer right before finishing your daily Salah."
    ],
    moralBn: "নিজের সাথে সাথে মা-বাবার পরকালের ক্ষমার জন্যও প্রতিদিন দুআ করব।",
    moralEn: "Pray daily for Allah's forgiveness for yourself and your parents.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "সূরা ইব্রাহিম (১৪:৪১)-এ হিসাবের দিন কাদের জন্য ক্ষমা চাওয়া হয়েছে?",
      questionEn: "Whom does Quran 14:41 ask forgiveness for on the Day of Account?",
      optionsBn: ["নিজের, পিতা-মাতার ও সকল মুমিনের", "শুধু নিজের", "শুধু ধনীদের", "শুধু বন্ধুদের"],
      optionsEn: ["Self, parents, and all believers", "Only oneself", "Only the rich", "Only friends"],
      correctIndex: 0,
      explanationBn: "আয়াতে নিজের, পিতা-মাতার ও সকল মুমিনের জন্য ক্ষমা প্রার্থনা করা হয়েছে।",
      explanationEn: "Quran 14:41 asks forgiveness for oneself, parents, and all believers."
    }
  },
  {
    id: "parents-30",
    category: "parents",
    titleBn: "হযরত নূহ (আ.)-এর পিতা-মাতার জন্য দুআ",
    titleEn: "Prophet Nuh's Prayer for His Parents",
    referenceBn: "আল-কুরআন: সূরা নূহ (৭১:২৮)",
    referenceEn: "Al-Quran: Surah Nuh (71:28)",
    summaryBn: "দীর্ঘ সাড়ে নয়শো বছর দাওয়াত দেওয়ার পরও হযরত নূহ (আ.) তাঁর দুআয় প্রথমেই নিজের ও পিতা-মাতার ক্ষমা চেয়েছিলেন।",
    summaryEn: "Even after 950 years of calling to Allah, Prophet Nuh remembered his parents first in his dua for forgiveness.",
    contentBn: [
      "হযরত নূহ (আ.) ছিলেন আল্লাহর অন্যতম শ্রেষ্ঠ নবী ও রাসুল। সূরা নূহের শেষ আয়াতে তাঁর এক মমতাময় দুআ বর্ণিত হয়েছে।",
      "তিনি বললেন: ‘রব্বিগফিরলি ওয়ালিওয়ালিদাইয়্যা ওয়ালিমান দাখালা বাইতিয়া মু’মিনা।’",
      "অর্থ: হে আমার রব! আমাকে ক্ষমা করুন, আমার পিতা-মাতাকে ক্ষমা করুন এবং যে মুমিন হয়ে আমার ঘরে প্রবেশ করেছে তাকেও ক্ষমা করুন।",
      "পিতা-মাতাকে নিজের দুআয় কখনো না ভোলা নবীদের চিরন্তন আদর্শ।"
    ],
    contentEn: [
      "At the end of Surah Nuh (71:28), Allah preserves a heartfelt prayer of Prophet Nuh (pbuh).",
      "He prayed: 'My Lord, forgive me and my parents and whoever enters my house a believer.'",
      "After centuries of effort, he still placed his parents lovingly in his supplication.",
      "Let us always keep mom and dad in every prayer we raise."
    ],
    moralBn: "আমাদের প্রতিটি দুআর মধ্যে মা-বাবার নাম ও কল্যাণ স্মরণ করব।",
    moralEn: "Never leave your parents out of your daily prayers.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "সূরা নূহ (৭১:২৮)-এ নূহ (আ.) নিজের পরপরই কাদের ক্ষমার জন্য দুআ করেছেন?",
      questionEn: "Whom did Prophet Nuh pray for immediately after himself in Quran 71:28?",
      optionsBn: ["তাঁর পিতা-মাতার", "প্রতিবেশী রাজাদের", "শিকারিদের", "দোকানদারদের"],
      optionsEn: ["His parents", "Kings", "Hunters", "Merchants"],
      correctIndex: 0,
      explanationBn: "তিনি নিজের পরপরই পিতা-মাতা ও মুমিনদের ক্ষমার জন্য দুআ করেছিলেন।",
      explanationEn: "Quran 71:28 directly prays 'My Lord, forgive me and my parents.'"
    }
  },
  {
    id: "parents-31",
    category: "parents",
    titleBn: "আল্লাহর ইবাদতের পর সবচেয়ে বড় নির্দেশ পিতা-মাতার সেবা",
    titleEn: "Serving Parents Right After Tawhid",
    referenceBn: "আল-কুরআন: সূরা আল-বাকারা (২:৮৩) ও সূরা আন-নিসা (৪:৩৬)",
    referenceEn: "Al-Quran: Al-Baqarah (2:83) & An-Nisa (4:36)",
    summaryBn: "কুরআনের বহু জায়গায় আল্লাহ তাওহিদের ঠিক পরেই পিতা-মাতার সাথে সদ্ব্যবহারের নির্দেশ দিয়েছেন।",
    summaryEn: "Repeatedly across the Quran, Allah pairs worshiping Him alone directly with kindness to parents.",
    contentBn: [
      "পবিত্র কুরআনের সূরা আন-নিসার ৩৬ নম্বর আয়াতে আল্লাহ বলেছেন: ‘তোমরা আল্লাহর ইবাদত করো এবং তাঁর সাথে কাউকে শরিক করো না; আর পিতা-মাতার সাথে উত্তম ব্যবহার করো।’",
      "একইভাবে সূরা আল-বাকারার ৮৩ নম্বর আয়াতেও বনি ইসরাইলের কাছ থেকে যে প্রতিশ্রুতি নেওয়া হয়েছিল, তাতে তাওহিদের পরপরই ছিল পিতা-মাতার সাথে সদ্ব্যবহারের কথা।",
      "এ থেকে বোঝা যায়—তাওহিদের পর ইসলামের সবচেয়ে গুরুত্বপূর্ণ সামাজিক দায়িত্ব হলো মা-বাবার খেদমত করা।",
      "তাই ভালো মুসলিম হতে হলে সবার আগে ঘরের ভেতর ভালো সন্তান হতে হবে।"
    ],
    contentEn: [
      "In Surah An-Nisa (4:36), Allah commands: 'Worship Allah and associate nothing with Him, and to parents do good.'",
      "Likewise, in Surah Al-Baqarah (2:83), kindness to parents stands right beside worshiping Allah alone.",
      "To become a wonderful Muslim, start by becoming a wonderful son or daughter right at home.",
      "Respect and service to parents shine brighter than almost any other worldly action."
    ],
    moralBn: "ভালো মুসলিম হওয়ার প্রথম ধাপ হলো ভালো ও বাধ্য সন্তান হওয়া।",
    moralEn: "Being a good Muslim begins with being a kind, respectful child.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "সূরা আন-নিসা (৪:৩৬)-এ তাওহিদের ঠিক পরেই কার সাথে উত্তম ব্যবহার করতে বলা হয়েছে?",
      questionEn: "Whom does Quran 4:36 tell us to treat well right after worshiping Allah alone?",
      optionsBn: ["পিতা-মাতার সাথে", "শুধু সহপাঠীর সাথে", "শুধু শিক্ষকের সাথে", "শুধু ধনীদের সাথে"],
      optionsEn: ["Parents", "Only classmates", "Only teachers", "Only wealthy people"],
      correctIndex: 0,
      explanationBn: "তাওহিদ ও শিরক বর্জনের ঠিক পরপরই পিতা-মাতার সাথে সদ্ব্যবহারের আদেশ দেওয়া হয়েছে।",
      explanationEn: "Quran 4:36 directly places kindness to parents after Tawhid."
    }
  },
  {
    id: "parents-32",
    category: "parents",
    titleBn: "চল্লিশ বছর বয়সেও পিতা-মাতার জন্য কল্যাণ চাওয়া",
    titleEn: "A Lifelong Child's Gratitude at Forty",
    referenceBn: "আল-কুরআন: সূরা আল-আহকাফ (৪৬:১৫)",
    referenceEn: "Al-Quran: Surah Al-Ahqaf (46:15)",
    summaryBn: "মানুষ বড় হয়ে ৪০ বছরে পৌঁছালেও মা-বাবার ওপর আল্লাহর নিয়ামতের শুকরিয়া আদায় করে দুআ করতে শেখানো হয়েছে।",
    summaryEn: "Even at age forty, a grateful believer asks Allah's help to thank Him for blessings given to both parents.",
    contentBn: [
      "সূরা আল-আহকাফের ১৫ নম্বর আয়াতে আল্লাহ মায়ের গর্ভধারণ ও লালন-পালনের কষ্টের কথা স্মরণ করিয়ে দিয়েছেন।",
      "এরপর বলেছেন, মানুষ যখন পূর্ণ শক্তি ও চল্লিশ বছর বয়সে পৌঁছে যায়, তখন সে বলে: ‘হে আমার রব! আমাকে তাওফিক দিন যেন আমি আপনার সেই নিয়ামতের শুকরিয়া আদায় করতে পারি, যা আপনি আমাকে ও আমার পিতা-মাতাকে দিয়েছেন।’",
      "বয়স যতই বাড়ুক—ছোট্ট শিশু থেকে বড় মানুষ—মা-বাবার জন্য কৃতজ্ঞতা ও দুআ কখনো শেষ হয় না।",
      "তাই ছোট থেকেই আমরা কৃতজ্ঞ হৃদয় নিয়ে বেড়ে উঠব।"
    ],
    contentEn: [
      "Surah Al-Ahqaf (46:15) tenderly reminds us of the hardship a mother carries through pregnancy and nursing.",
      "Then it describes a wise person at forty praying: 'My Lord, enable me to be grateful for Your favor which You bestowed upon me and upon my parents.'",
      "Whether seven or forty, gratitude toward mom and dad never expires.",
      "Let's practice thanking Allah for our wonderful parents every day."
    ],
    moralBn: "ছোটবেলা থেকে বড় হওয়া পর্যন্ত সর্বদা মা-বাবার নিয়ামতের জন্য শুকরিয়া আদায় করব।",
    moralEn: "Never stop thanking Allah for the blessing of your parents.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "সূরা আল-আহকাফ (৪৬:১৫) অনুযায়ী কোন বয়সেও মানুষ মা-বাবার নিয়ামতের শুকরিয়ার দুআ করে?",
      questionEn: "Which age is mentioned in Quran 46:15 for praying with gratitude for parents?",
      optionsBn: ["চল্লিশ বছর বয়সে", "পাঁচ বছর বয়সে", "দশ বছর বয়সে", "পনেরো বছর বয়সে"],
      optionsEn: ["Forty years old", "Five", "Ten", "Fifteen"],
      correctIndex: 0,
      explanationBn: "সূরা আল-আহকাফের ১৫ নম্বর আয়াতে চল্লিশ বছর বয়সেও পিতা-মাতার নিয়ামতের শুকরিয়া করার কথা এসেছে।",
      explanationEn: "Quran 46:15 mentions reaching forty and praying with gratitude for parents."
    }
  },
  {
    id: "parents-33",
    category: "parents",
    titleBn: "অনেক সময় পিতা-মাতার সেবা রিজিক ও আয়ুতে বরকত আনে",
    titleEn: "Family Ties Bring Barakah in Life & Provision",
    referenceBn: "সহিহ বুখারি (২০৬৭) ও সহিহ মুসলিম (২৫৫৭)",
    referenceEn: "Sahih al-Bukhari (2067) & Sahih Muslim (2557)",
    summaryBn: "মা-বাবা ও আত্মীয়দের সাথে সুসম্পর্ক বজায় রাখলে আল্লাহ রিজিক ও জীবনে বরকত বাড়িয়ে দেন।",
    summaryEn: "The Prophet (pbuh) promised expanded provision and blessings in life for those who keep strong family ties.",
    contentBn: [
      "রাসুলুল্লাহ (সা.) বলেছেন: ‘যে ব্যক্তি ভালোবাসে যে তার রিজিক প্রশস্ত হোক এবং তার জীবনে বরকত হোক, সে যেন আত্মীয়তার সম্পর্ক বজায় রাখে।’",
      "আর আত্মীয়তার সবচেয়ে প্রথম ও সবচেয়ে কাছের সম্পর্ক হলো নিজের মা ও বাবা!",
      "যে ঘরে মা-বাবার সাথে ভালোবাসা, দয়া ও সম্মান থাকে, আল্লাহ সেই ঘরে শান্তি, আনন্দ ও বরকত দান করেন।",
      "ভাইবোন, দাদা-দাদি, নানা-নানি এবং মা-বাবার সাথে ভালো ব্যবহার করে আমরা এই বরকত অর্জন করব।"
    ],
    contentEn: [
      "The Prophet (pbuh) said: 'Whoever wishes for his provision to be expanded and his lifespan blessed should maintain ties of kinship.'",
      "And the very first and closest tie of kinship is with your own mom and dad!",
      "Homes filled with love for parents overflow with peace, barakah, and happiness.",
      "Honor parents, grandparents, and siblings to invite Allah's blessings."
    ],
    moralBn: "মা-বাবা ও আত্মীয়দের সাথে ভালো সম্পর্ক রাখলে জীবনে বরকত ও শান্তি আসে।",
    moralEn: "Honoring parents and family brings blessings and peace into life.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "সহিহ বুখারি (২০৬৭) অনুযায়ী আত্মীয়তা ও পিতা-মাতার সাথে সুসম্পর্ক রাখলে কী হয়?",
      questionEn: "What blessing comes from keeping strong family ties per Sahih al-Bukhari (2067)?",
      optionsBn: ["রিজিক প্রশস্ত হয় ও জীবনে বরকত বাড়ে", "মন খারাপ হয়", "সমস্যা বাড়ে", "কোনো লাভ নেই"],
      optionsEn: ["Expanded provision and blessed lifespan", "Sadness", "Trouble", "Nothing"],
      correctIndex: 0,
      explanationBn: "নবীজি (সা.) বলেছেন, এতে রিজিক বৃদ্ধি ও জীবনে বরকত হয়।",
      explanationEn: "The hadith promises expanded provision and blessed longevity."
    }
  },
  {
    id: "parents-34",
    category: "parents",
    titleBn: "পিতা-মাতার অনুমতি ছাড়া হঠাৎ বড় ভ্রমণে না যাওয়া",
    titleEn: "Asking Parents' Permission Before Going Out",
    referenceBn: "সহিহ বুখারি (৩০০৪) ও সহিহ মুসলিম (২৫৪৯)",
    referenceEn: "Sahih al-Bukhari (3004) & Sahih Muslim (2549)",
    summaryBn: "পিতা-মাতা দুশ্চিন্তা করবেন বলে তাঁদের না জানিয়ে বাইরে যাওয়া ঠিক নয়—তাঁদের অনুমতি নিয়ে বের হওয়া সুন্নাহ ও আদব।",
    summaryEn: "Asking mom and dad before heading out keeps them worry-free and reflects prophetic manners.",
    contentBn: [
      "এক সাহাবি যখন নবীজি (সা.)-এর কাছে জিহাদে যাওয়ার জন্য হাজির হলেন, তখন নবীজি (সা.) আগে জিজ্ঞেস করলেন তাঁর পিতা-মাতা বেঁচে আছেন কি না।",
      "এমনকি দ্বীনের এত বড় কাজের ক্ষেত্রেও তিনি পিতা-মাতার মন ও অবস্থার খোঁজ নিয়ে তাঁদের কাছে ফিরে যাওয়ার পরামর্শ দিলেন।",
      "ছোটরাও যদি খেলতে, বন্ধুর বাড়ি বা বাইরে যাওয়ার আগে মা-বাবাকে বলে ও অনুমতি নিয়ে যায়, তবে মা-বাবা দুশ্চিন্তা মুক্ত থাকেন।",
      "অনুমতি নেওয়া ও সময়মতো ফিরে আসা হলো ভালো সন্তানের সুন্দর পরিচয়।"
    ],
    contentEn: [
      "Before sending a young companion on a journey, the Prophet (pbuh) first asked about his parents' wellbeing and consent.",
      "Parents love us deeply and worry whenever they do not know where we are.",
      "Always ask permission before going out to play or visit a friend, and return right on time.",
      "Thoughtful manners keep parents' hearts calm and happy."
    ],
    moralBn: "বাইরে যাওয়ার আগে সবসময় মা-বাবার অনুমতি নিয়ে যাব এবং সময়মতো ফিরব।",
    moralEn: "Always ask your parents' permission before heading out.",
    ageGroup: "4-10 years",
    quiz: {
      questionBn: "বাইরে খেলতে যাওয়ার আগে ভালো বাচ্চাদের কী করা উচিত?",
      questionEn: "What should a polite child do before going outside to play?",
      optionsBn: ["মা-বাবার অনুমতি নেওয়া ও সময়মতো ফেরা", "চুপচাপ পালিয়ে যাওয়া", "মিথ্যা বলা", "দেরি করে ফেরা"],
      optionsEn: ["Ask permission and return on time", "Sneak out", "Lie", "Stay out late"],
      correctIndex: 0,
      explanationBn: "মা-বাবার অনুমতি নিয়ে বের হলে তাঁরা দুশ্চিন্তামুক্ত থাকেন এবং খুশি হন।",
      explanationEn: "Asking permission keeps parents peaceful and honors them."
    }
  },
  {
    id: "parents-35",
    category: "parents",
    titleBn: "নবীজি (সা.)-এর দুধমা হালিমা সাদিয়া (রা.)-এর প্রতি সম্মান",
    titleEn: "The Prophet Standing Up for His Foster Mother",
    referenceBn: "সুনান আবু দাউদ (৫১৪৪) — হাসান/সহিহ",
    referenceEn: "Sunan Abi Dawud (5144) — Authentic",
    summaryBn: "শিশুকালে যিনি দুধ পান করিয়েছিলেন, সেই দুধমায়ের প্রতিও নবীজি (সা.) উঠে দাঁড়িয়ে নিজের চাদর বিছিয়ে সম্মান করতেন।",
    summaryEn: "Even decades later, the Prophet (pbuh) spread his own cloak on the ground to honor his foster family.",
    contentBn: [
      "রাসুলুল্লাহ (সা.) শুধু জন্মদাত্রী মায়েরই নয়, বরং ছোটবেলায় যাঁরা তাঁকে লালন-পালন করেছেন তাঁদেরও আজীবন ভীষণ সম্মান করতেন।",
      "তাঁর দুধপান করানোর পরিবারের একজন এলে তিনি সাদরে বরণ করতেন। এমনকি তাঁর দুধ-বাবা বা দুধমা ও দুধভাই-বোন এলে তিনি নিজের চাদর বিছিয়ে তাঁদের বসতে দিতেন!",
      "এই আচরণ আমাদের শেখায়—যিনি আমাদের ছোটবেলায় যত্ন নিয়েছেন বা শিখিয়েছেন, তাঁদের কাউকে কখনো ভুলতে নেই।",
      "দাদি, নানি, ফুফু, খালা এবং শিক্ষক—সবার প্রতিই আমরা সম্মান দেখাব।"
    ],
    contentEn: [
      "The Prophet (pbuh) deeply respected not only his birth mother, but also those who cared for him in infancy.",
      "Whenever members of his foster mother Halimah's family visited, he greeted them warmly and even laid his cloak down for them to sit.",
      "Never forget the kindness of anyone who helped raise, feed, or teach you when you were little.",
      "Show respect to grandparents, aunts, uncles, and teachers too."
    ],
    moralBn: "মা-বাবাসহ যাঁরা আমাদের ছোটবেলায় যত্ন নিয়েছেন, তাঁদের সবাইকে সম্মান করব।",
    moralEn: "Honor everyone who cared for you during childhood.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "দুধমায়ের পরিবার দেখা করতে এলে নবীজি (সা.) কীভাবে সম্মান দেখাতেন?",
      questionEn: "How did the Prophet (pbuh) honor his foster mother's family?",
      optionsBn: ["সাদরে বরণ করে চাদর বিছিয়ে বসতে দিতেন", "চলে যেতে বলতেন", "চুপ থাকতেন", "দরজা বন্ধ করতেন"],
      optionsEn: ["Warmly welcoming them and offering his cloak", "Asking them to leave", "Ignoring them", "Closing the door"],
      correctIndex: 0,
      explanationBn: "নবীজি (সা.) তাঁদের সাদরে বরণ করে নিজের চাদর বিছিয়ে বসতে দিতেন।",
      explanationEn: "The Prophet (pbuh) honored them warmly and spread his cloak for them."
    }
  },
  {
    id: "parents-36",
    category: "parents",
    titleBn: "নরম ও সম্মানজনক কথা: ‘কাওলাম কারীমা’",
    titleEn: "Speak Noble & Gentle Words",
    referenceBn: "আল-কুরআন: সূরা আল-ইসরা (১৭:২৩)",
    referenceEn: "Al-Quran: Surah Al-Isra (17:23)",
    summaryBn: "মা-বাবা কিছু জিজ্ঞেস করলে কর্কশ বা বিরক্তির সুরে নয়—সম্মানজনক ও মিষ্টি ভাষায় উত্তর দেওয়া আল্লাহর নির্দেশ।",
    summaryEn: "Allah commands children to answer parents using 'Qawlan Karima'—noble, soft, and respectful words.",
    contentBn: [
      "আল্লাহ তাআলা সূরা আল-ইসরার ২৩ নম্বর আয়াতে শুধু ‘উফ’ বলতেই নিষেধ করেননি, বরং কীভাবে কথা বলতে হবে তাও শিখিয়েছেন।",
      "তিনি বলেছেন: ‘ওয়া কুল লাহুমা কাওলাম কারীমা’ — আর তাঁদের সাথে সম্মানজনক ও মর্যাদাপূর্ণ কথা বলো।",
      "যেমন: ‘জি আম্মু’, ‘জি আব্বু’, ‘এখনই আসছি’, ‘দয়া করে বলুন’—এসব ছোট্ট মিষ্টি শব্দে মা-বাবার মন আনন্দে ভরে ওঠে।",
      "ভদ্র ও মিষ্টি কথার জন্য কোনো টাকা লাগে না, কিন্তু এর সওয়াব অনেক বড়!"
    ],
    contentEn: [
      "Quran 17:23 not only forbids irritation—it teaches the exact way to speak: 'Qawlan Karima' (noble, gracious words).",
      "Simple loving replies like 'Yes, Mama,' 'Coming right now, Baba,' or 'Please tell me' brighten parents' hearts.",
      "Kind words cost zero money, yet earn tremendous reward from Allah.",
      "Speak softly even when tired or busy."
    ],
    moralBn: "‘জি আম্মু’, ‘জি আব্বু’ বলে সবসময় মিষ্টি ও সম্মানজনক কথা বলব।",
    moralEn: "Use sweet, noble words like 'Yes, Mama' and 'Yes, Baba' every day.",
    ageGroup: "4-10 years",
    quiz: {
      questionBn: "‘কাওলাম কারীমা’ অর্থ কী?",
      questionEn: "What does 'Qawlan Karima' mean in Quran 17:23?",
      optionsBn: ["সম্মানজনক ও নম্র কথা", "চিৎকার করে কথা", "রাগান্বিত কথা", "মিথ্যা কথা"],
      optionsEn: ["Noble and respectful speech", "Shouting", "Angry words", "Lies"],
      correctIndex: 0,
      explanationBn: "‘কাওলাম কারীমা’ মানে মা-বাবার সাথে মর্যাদাপূর্ণ ও নম্র ভাষায় কথা বলা।",
      explanationEn: "It means speaking noble, gentle, and respectful words."
    }
  },
  {
    id: "parents-37",
    category: "parents",
    titleBn: "নবীজি (সা.) ও ‘কেয়ামতের আগে মায়ের দাসী হয়ে যাওয়া’ সতর্কতা",
    titleEn: "Never Treat Your Mother Like a Servant",
    referenceBn: "সহিহ বুখারি (৫০) ও সহিহ মুসলিম (৮)",
    referenceEn: "Sahih al-Bukhari (50) & Sahih Muslim (8)",
    summaryBn: "হাদিসে জিবরিলে উল্লেখ আছে—সন্তান নিজের মায়ের সাথে মালিকের মতো আচরণ করলে তা হবে কিয়ামতের মন্দ আলামত।",
    summaryEn: "In Hadith Jibril, a child ordering their mother around like a servant is named a grave sign of the Last Hour.",
    contentBn: [
      "বিখ্যাত ‘হাদিসে জিবরিল’-এ জিবরাইল (আ.) নবীজি (সা.)-কে কিয়ামতের আলামত সম্পর্কে জিজ্ঞেস করেছিলেন।",
      "নবীজি (সা.) বলেছিলেন: একটি আলামত হলো যখন দাসী তার মনিবকে জন্ম দেবে—অনেক মুহাদ্দিস ব্যাখ্যা করেছেন, এর অর্থ সন্তান বড় হয়ে নিজের মায়ের ওপর হুকুম চালাবে, যেন মা তার কাজের মানুষ!",
      "একটু ভেবে দেখো—মা সারাদিন রান্না করেন, ঘর গুছান, কাপড় ধুয়ে দেন; আমরা কি কখনো মায়ের ওপর রাগ করে হুকুম চালাতে পারি? কখনোই না!",
      "বরং নিজের কাজ নিজে করব এবং মাকে হাসিমুখে সাহায্য করব।"
    ],
    contentEn: [
      "In the famous Hadith of Jibril, the Prophet (pbuh) mentioned signs of the Last Hour, including when a slave woman gives birth to her master.",
      "Scholars explain this reflects a tragic time when children grow arrogant and order their own mothers around rudely.",
      "A mother cooks, cleans, and cares tirelessly—never speak to her like a servant!",
      "Pick up your own toys, help tidy up, and offer assistance with a smile."
    ],
    moralBn: "মায়ের ওপর কখনো হুকুম চালাব না; বরং নিজের কাজ নিজে করে মাকে সাহায্য করব।",
    moralEn: "Never order your mother around; help her cheerfully with chores.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "হাদিস থেকে আমরা মায়ের সাথে কেমন আচরণ না করার শিক্ষা পাই?",
      questionEn: "What behavior toward a mother must we strictly avoid?",
      optionsBn: ["তাঁর ওপর অহংকার করে হুকুম চালানো", "তাঁকে সাহায্য করা", "তাঁকে সালাম দেওয়া", "তাঁর জন্য দুআ করা"],
      optionsEn: ["Ordering her around arrogantly", "Helping her", "Greeting her", "Praying for her"],
      correctIndex: 0,
      explanationBn: "মায়ের ওপর হুকুম চালানো নয়, বরং বিনয় ও সহযোগিতা দেখানোই মুমিনের আদর্শ।",
      explanationEn: "We must serve our mothers with humility rather than bossing them around."
    }
  },
  {
    id: "parents-38",
    category: "parents",
    titleBn: "হযরত মুসা (আ.)-এর মায়ের বুকে শান্তি ফিরিয়ে দেওয়া",
    titleEn: "Allah Reuniting Baby Musa With His Mother",
    referenceBn: "আল-কুরআন: সূরা আল-কাসাস (২৮:১২-১৩)",
    referenceEn: "Al-Quran: Surah Al-Qasas (28:12-13)",
    summaryBn: "শিশু মুসা (আ.) কোনো নারীর দুধ পান করেননি—অবশেষে আল্লাহ তাঁকে তাঁর মায়ের কোলেই ফিরিয়ে দেন যেন মায়ের চোখ শীতল হয়।",
    summaryEn: "Baby Musa refused every nurse until Allah returned him safely to his mother's arms to soothe her heart.",
    contentBn: [
      "ফেরাউনের অত্যাচার থেকে বাঁচাতে আল্লাহর আদেশে হযরত মুসা (আ.)-এর মা ছোট্ট শিশু মুসাকে একটি ঝুড়িতে করে নীলনদে ভাসিয়ে দিয়েছিলেন।",
      "ফেরাউনের স্ত্রী শিশুটিকে কুড়িয়ে পেলেন। অনেক ধাত্রী এলেন শিশুটিকে দুধ খাওয়াতে, কিন্তু আল্লাহর কুদরতে শিশু মুসা অন্য কারও দুধই মুখে নিলেন না!",
      "তখন মুসা (আ.)-এর বোন সাহস করে নিজের মায়ের কথা জানালেন। এভাবেই আল্লাহ মুসাকে আবার তাঁর মায়ের কোলেই ফিরিয়ে দিলেন।",
      "আল্লাহ কুরআনে বলেছেন: ‘এভাবেই আমি তাঁকে তাঁর মায়ের কাছে ফিরিয়ে দিলাম, যাতে তাঁর চোখ জুড়ায় এবং তিনি দুশ্চিন্তা না করেন।’ মায়ের মনকে আল্লাহ এতই ভালোবাসেন!"
    ],
    contentEn: [
      "By Allah's command, baby Musa's mother placed him gently in a basket on the Nile to protect him from Pharaoh.",
      "When Pharaoh's household found the baby, Allah made Musa refuse the milk of every wet nurse.",
      "Bravely, Musa's sister suggested his own mother, and Allah reunited them safely!",
      "Allah says He returned Musa to his mother 'that her eye might be comforted and she not grieve'—showing how dearly Allah honors a mother's heart."
    ],
    moralBn: "আল্লাহ মায়ের মন ও ভালোবাসাকে অত্যন্ত সম্মান করেন; তাই আমরাও মাকে কষ্ট দেব না।",
    moralEn: "Allah Himself treasures a mother's comfort, so never break her heart.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "আল্লাহ কেন শিশু মুসা (আ.)-কে আবার তাঁর মায়ের কাছে ফিরিয়ে দিলেন?",
      questionEn: "Why did Allah return baby Musa to his mother in Quran 28:13?",
      optionsBn: ["যেন মায়ের চোখ শীতল হয় ও দুশ্চিন্তা দূর হয়", "খেলতে যাওয়ার জন্য", "দৌড় প্রতিযোগিতার জন্য", "ভ্রমণের জন্য"],
      optionsEn: ["So her eyes would be comforted and grief removed", "To play", "For a race", "To travel"],
      correctIndex: 0,
      explanationBn: "সূরা আল-কাসাস (২৮:১৩) এ বলা হয়েছে মায়ের চোখ জুড়াতে ও দুশ্চিন্তা দূর করতে।",
      explanationEn: "Quran 28:13 states it was to comfort her eye and ease her grief."
    }
  },
  {
    id: "parents-39",
    category: "parents",
    titleBn: "মা-বাবার জন্য দান-সদকা করলেও সওয়াব পৌঁছে যায়",
    titleEn: "Charity Given on Behalf of a Mother",
    referenceBn: "সহিহ বুখারি (১৩৮৮) ও সহিহ মুসলিম (১০০৪)",
    referenceEn: "Sahih al-Bukhari (1388) & Sahih Muslim (1004)",
    summaryBn: "মা হঠাৎ মারা গেলে এক সাহাবি তাঁর পক্ষ থেকে সদকা করার অনুমতি চাইলে নবীজি (সা.) বললেন—হ্যাঁ, এতে অবশ্যই সওয়াব পৌঁছাবে।",
    summaryEn: "When a companion asked if giving charity on behalf of his deceased mother would benefit her, the Prophet (pbuh) said yes!",
    contentBn: [
      "এক সাহাবি রাসুলুল্লাহ (সা.)-এর কাছে এসে বললেন: হে আল্লাহর রাসুল! আমার মা হঠাৎ মারা গেছেন এবং কোনো ওসিয়ত করে যেতে পারেননি।",
      "আমার মনে হয় তিনি কথা বলার সুযোগ পেলে দান করতেন। আমি যদি তাঁর পক্ষ থেকে দান-সদকা করি, তবে কি তাঁর সওয়াব হবে?",
      "নবীজি (সা.) সঙ্গে সঙ্গেই উত্তর দিলেন: ‘হ্যাঁ, অবশ্যই তাঁর সওয়াব হবে!’",
      "অন্য সহিহ বর্ণনায় সা‘দ ইবনে উবাদা (রা.) তাঁর মায়ের নামে একটি পানির কূপ খনন করে সদকা করেছিলেন। এটাই পিতা-মাতার প্রতি অসীম ভালোবাসার নিদর্শন।"
    ],
    contentEn: [
      "A man told the Prophet (pbuh) that his mother passed away suddenly without making a will.",
      "He asked: 'If I give charity on her behalf, will she receive its reward?'",
      "The Prophet (pbuh) assured him: 'Yes!'",
      "In another authentic narration, Sa'd ibn Ubadah dug a well as ongoing charity (Sadaqah) in honor of his mother."
    ],
    moralBn: "মা-বাবার নামে ভালো কাজ ও দান-সদকা করা তাঁদের প্রতি ভালোবাসার এক সুন্দর উপহার।",
    moralEn: "Giving charity in honor of parents is a wonderful lasting gift.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "মায়ের পক্ষ থেকে সদকা করলে কি তাঁর সওয়াব পৌঁছাবে বলে নবীজি (সা.) জানিয়েছেন?",
      questionEn: "Did the Prophet (pbuh) confirm charity benefits a deceased mother?",
      optionsBn: ["হ্যাঁ, অবশ্যই পৌঁছাবে", "না", "শুধু রাতে", "জানা নেই"],
      optionsEn: ["Yes, it certainly benefits her", "No", "Only at night", "Unknown"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (১৩৮৮) অনুযায়ী নবীজি (সা.) বলেছেন ‘হ্যাঁ’।",
      explanationEn: "In Sahih al-Bukhari (1388), the Prophet (pbuh) answered 'Yes!'"
    }
  },
  {
    id: "parents-40",
    category: "parents",
    titleBn: "মা-বাবাকে চুরি করে নয়, খুশি মনে উপহার দেওয়া",
    titleEn: "Your Wealth Also Supports Your Parents",
    referenceBn: "সহিহ বুখারি (২৬২৭) ও সুনান আবু দাউদ (৩৫৩০) — সহিহ",
    referenceEn: "Sahih al-Bukhari & Sunan Abi Dawud (3530) — Sahih",
    summaryBn: "সন্তান বড় হয়ে উপার্জন করলে তার সম্পদে পিতা-মাতারও সুন্দর অধিকার ও সম্মান রয়েছে।",
    summaryEn: "A child's blessings and earnings should always bring comfort and gratitude to mom and dad.",
    contentBn: [
      "একবার এক ব্যক্তি নবীজি (সা.)-এর কাছে অভিযোগ করে বললেন যে তাঁর বাবা তাঁর সম্পদ থেকে নেন।",
      "তখন নবীজি (সা.) এক গভীর কথা শোনালেন: ‘তুমি ও তোমার সম্পদ তোমার বাবারই (অর্থাৎ বাবাও তোমার কল্যাণ ও সম্মানের অংশীদার)।’",
      "মা-বাবা আমাদের ছোটবেলায় সব কিছু উজাড় করে দিয়েছেন। বড় হলে আমরা যদি তাঁদের জন্য ভালোবাসা নিয়ে কিছু কিনে দিই বা খরচ করি, তবে তাঁদের মন গর্বে ও আনন্দে ভরে ওঠে।",
      "ঈদে বা ছুটির দিনে নিজের জমানো টিফিনের টাকা থেকে মা-বাবাকে ছোট্ট একটি উপহার দেওয়াও দারুণ সুন্দর কাজ!"
    ],
    contentEn: [
      "A man once came to the Prophet (pbuh) concerned that his father used part of his wealth.",
      "The Prophet (pbuh) reminded him: 'You and your wealth belong to your father'—highlighting how deeply parents sacrifice for children first.",
      "When we grow up and share our earnings lovingly, it brings smiles of joy to mom and dad.",
      "Even as a kid, buying a tiny flower or card for parents from your savings shows great love."
    ],
    moralBn: "নিজের জিনিস ও উপার্জন থেকে মা-বাবাকে খুশি মনে উপহার দেব ও খরচ করব।",
    moralEn: "Share lovingly with your parents and surprise them with small kind gifts.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "ছোট্ট সঞ্চয় থেকে মা-বাবাকে ছোট্ট উপহার দিলে কী হয়?",
      questionEn: "What happens when kids share a small gift with mom and dad?",
      optionsBn: ["তাঁদের মন আনন্দে ভরে ওঠে ও ভালোবাসা বাড়ে", "তাঁরা রাগ করেন", "সওয়াব কমে যায়", "কিছুই হয় না"],
      optionsEn: ["It fills their hearts with joy and deepens love", "They get angry", "Rewards decrease", "Nothing"],
      correctIndex: 0,
      explanationBn: "ভালোবাসার সাথে উপহার দেওয়া সুন্নাহ এবং মা-বাবার মন খুশি করার সুন্দর উপায়।",
      explanationEn: "Giving gifts spreads love and brings happiness to parents."
    }
  },
  {
    id: "parents-41",
    category: "parents",
    titleBn: "ঘরের কাজে মা-বাবাকে সাহায্য করা সুন্নাহ",
    titleEn: "Helping Around the House Is Sunnah",
    referenceBn: "সহিহ বুখারি (৬৭৬)",
    referenceEn: "Sahih al-Bukhari (676)",
    summaryBn: "আমাদের প্রিয় নবী (সা.) নিজেও ঘরের কাজে পরিবারের সবাইকে সাহায্য করতেন—এটি ছোটদের জন্য দারুণ অনুপ্রেরণা।",
    summaryEn: "The Prophet (pbuh) joyfully helped his family with everyday chores at home.",
    contentBn: [
      "একবার একজন হযরত আয়েশা (রা.)-কে জিজ্ঞেস করলেন: নবীজি (সা.) ঘরের ভেতর কী করতেন?",
      "আয়েশা (রা.) বললেন: ‘তিনি তাঁর পরিবারের কাজে সাহায্য করতেন; আর যখন সালাতের সময় হতো, তখন তিনি সালাতের জন্য বের হতেন।’",
      "পৃথিবীর সর্বশ্রেষ্ঠ মানুষ হয়েও তিনি কখনো ঘরের কাজকে ছোট ভাবেননি।",
      "তাই টেবিল সাজানো, নিজের বিছানা গোছানো, প্লেট রাখা বা মাকে পানি এগিয়ে দেওয়া—সবই নবীজি (সা.)-এর সুন্দর সুন্নাহ!"
    ],
    contentEn: [
      "Someone asked Aisha (ra): 'What did the Prophet (pbuh) do inside his house?'",
      "She replied: 'He used to serve his family (helping with chores), and when prayer time came, he went out for Salah.'",
      "Even the greatest human ever born gladly helped out at home.",
      "Making your bed, bringing water, and putting dishes away all follow the Prophet's Sunnah!"
    ],
    moralBn: "নবীজি (সা.)-এর সুন্নাহ অনুসরণ করে প্রতিদিন ঘরের ছোটখাটো কাজে মা-বাবাকে সাহায্য করব।",
    moralEn: "Follow the Sunnah by helping mom and dad cheerfully at home.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "সহিহ বুখারি (৬৭৬) অনুযায়ী নবীজি (সা.) ঘরের ভেতর কী করতেন?",
      questionEn: "What did the Prophet (pbuh) do inside the home per Sahih al-Bukhari (676)?",
      optionsBn: ["পরিবারের কাজে সাহায্য করতেন", "সারাদিন ঘুমাতেন", "ঘর এলোমেলো করতেন", "কারও সাথে কথা বলতেন না"],
      optionsEn: ["Helped his family with chores", "Slept all day", "Made messes", "Never spoke"],
      correctIndex: 0,
      explanationBn: "তিনি নিজের পরিবারের দৈনন্দিন কাজে হাত লাগাতেন এবং সালাতের সময় মসজিদে যেতেন।",
      explanationEn: "Aisha (ra) reported he actively helped his family until prayer time."
    }
  },
  {
    id: "parents-42",
    category: "parents",
    titleBn: "নফল সালাতের চেয়েও মায়ের ডাকে সাড়া দেওয়া উত্তম",
    titleEn: "The Story of Jurayj — Answering Mom's Call",
    referenceBn: "সহিহ বুখারি (২৪৮২) ও সহিহ মুসলিম (২৫৫০)",
    referenceEn: "Sahih al-Bukhari (2482) & Sahih Muslim (2550)",
    summaryBn: "বনি ইসরাইলের ইবাদতকারী জুরাইজ নফল সালাতের মাঝে মায়ের ডাকে সাড়া না দেওয়ায় বড় পরীক্ষায় পড়েছিলেন।",
    summaryEn: "Jurayj chose optional prayer over answering his mother's call, leading to a difficult test until Allah cleared his name.",
    contentBn: [
      "বনি ইসরাইলের যুগে জুরাইজ নামে এক অত্যন্ত ইবাদতকারী ব্যক্তি ছিলেন। একদিন তিনি নফল সালাতে দাঁড়িয়ে ছিলেন, এমন সময় তাঁর মা এসে ডাকলেন: ‘হে জুরাইজ!’",
      "জুরাইজ দ্বিধায় পড়ে গেলেন: হে আল্লাহ! একদিকে আমার মা, অন্যদিকে আমার সালাত! তিনি সালাত চালিয়ে গেলেন এবং মায়ের ডাকে সাড়া দিলেন না।",
      "পরপর তিনদিন এমন হলে তাঁর মা মনখারাপ করে একটি বদদুআ করলেন, যার ফলে জুরাইজ এক কঠিন অপবাদ ও পরীক্ষার সম্মুখীন হলেন—যদিও পরে আল্লাহর কুদরতে একটি নবজাতক শিশু কথা বলে তাঁকে নির্দোষ প্রমাণ করল।",
      "এই সত্য ঘটনা থেকে আমরা শিখি—মা-বাবার ডাকে দেরি না করে দ্রুত ও আনন্দের সাথে সাড়া দেওয়া অত্যন্ত জরুরি।"
    ],
    contentEn: [
      "Long ago, a devout worshiper named Jurayj was praying optional Salah when his mother called out: 'O Jurayj!'",
      "Torn between his prayer and his mother, he kept praying instead of pausing to answer her.",
      "After this happened three times, his saddened mother made a prayer that brought a severe test upon him—though Allah miraculously cleared his innocence through a speaking baby.",
      "From this story in Sahih al-Bukhari, we learn how vital it is to answer mom's call promptly and lovingly."
    ],
    moralBn: "মা-বাবা ডাকলে দেরি বা অবহেলা না করে সঙ্গে সঙ্গে সুন্দরভাবে সাড়া দেব।",
    moralEn: "Answer your mother's call promptly and warmly without delay.",
    ageGroup: "7-12 years",
    quiz: {
      questionBn: "জুরাইজের ঘটনা থেকে মা-বাবার ডাক সম্পর্কে আমরা কী শিক্ষা পাই?",
      questionEn: "What lesson does Jurayj's story teach about a mother's call?",
      optionsBn: ["অবহেলা না করে দ্রুত ও আদবের সাথে সাড়া দেওয়া", "কানে না শোনা", "রেগে যাওয়া", "ঘুমিয়ে থাকা"],
      optionsEn: ["Respond promptly and respectfully", "Ignore her", "Get angry", "Keep sleeping"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (২৪৮২) অনুযায়ী মায়ের ডাকে সাড়া না দেওয়ার কারণেই তিনি পরীক্ষায় পড়েছিলেন।",
      explanationEn: "Per Sahih al-Bukhari (2482), answering a mother promptly carries tremendous weight."
    }
  },
  {
    id: "parents-43",
    category: "parents",
    titleBn: "মা-বাবা ও আত্মীয়ের প্রতি সদ্ব্যবহারে মনের প্রশান্তি",
    titleEn: "Respecting Elders and Loving Parents Together",
    referenceBn: "জামে তিরমিজি (১৯১৯) — সহিহ",
    referenceEn: "Jami` at-Tirmidhi (1919) — Sahih",
    summaryBn: "নবীজি (সা.) বলেছেন—যে ছোটদের স্নেহ করে না ও বড়দের সম্মান করে না, সে আমাদের দলভুক্ত নয়।",
    summaryEn: "The Prophet (pbuh) taught that mercy to the young and respect for elders are hallmarks of our faith.",
    contentBn: [
      "রাসুলুল্লাহ (সা.) ইরশাদ করেছেন: ‘সে ব্যক্তি আমাদের (আদর্শের) অন্তর্ভুক্ত নয়, যে আমাদের ছোটদের স্নেহ করে না এবং আমাদের বড়দের সম্মান করে না।’",
      "আমাদের জীবনের সবচেয়ে বড় ও প্রিয় বড় মানুষ হলেন আমাদের মা ও বাবা, দাদা-দাদি এবং নানা-নানি।",
      "তাঁরা ঘরে ঢুকলে উঠে দাঁড়ানো, বসার জায়গা ছেড়ে দেওয়া এবং তাঁদের আগে কথা না বলে মনোযোগ দিয়ে শোনা বড়দের প্রতি সম্মানের দারুণ নিদর্শন।",
      "যে শিশু বড়দের সম্মান করে, সে বড় হয়ে সবার ভালোবাসা পায়।"
    ],
    contentEn: [
      "The Prophet (pbuh) said: 'He is not one of us who does not show mercy to our young ones and honor our elders.'",
      "Our dearest elders are our mom, dad, grandmothers, and grandfathers.",
      "Offering them the best seat, listening quietly when they speak, and greeting them first shows beautiful Islamic manners.",
      "Children who respect elders earn love from Allah and everyone around them."
    ],
    moralBn: "মা-বাবা ও দাদা-দাদিকে সম্মান করব এবং ছোট ভাইবোনদের ভালোবাসব।",
    moralEn: "Honor your parents and elders, and be gentle with younger siblings.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "জামে তিরমিজি (১৯১৯) অনুযায়ী বড়দের সাথে আমাদের কেমন আচরণ করা উচিত?",
      questionEn: "How should we treat elders according to Tirmidhi (1919)?",
      optionsBn: ["সম্মান ও শ্রদ্ধা করা", "অবহেলা করা", "উচ্চস্বরে তর্ক করা", "বিরক্ত করা"],
      optionsEn: ["With honor and respect", "With neglect", "By arguing", "By annoying them"],
      correctIndex: 0,
      explanationBn: "বড়দের সম্মান করা ও ছোটদের স্নেহ করা নবীজি (সা.)-এর স্পষ্ট নির্দেশ।",
      explanationEn: "Respecting elders and caring for the young is a core teaching of Islam."
    }
  },
  {
    id: "parents-44",
    category: "parents",
    titleBn: "মা-বাবার জন্য পবিত্র কুরআনের তিন দোয়া ও ওয়াদা",
    titleEn: "Protecting Parents' Hearts from Sadness",
    referenceBn: "আল-কুরআন: সূরা আল-আনআম (৬:১৫১)",
    referenceEn: "Al-Quran: Surah Al-An'am (6:151)",
    summaryBn: "আল্লাহ তাঁর ইবাদতের পরপরই পিতা-মাতার সাথে সদ্ব্যবহারকে দশটি মহান উপদেশের শীর্ষে রেখেছেন।",
    summaryEn: "In the core moral commands of Surah Al-An'am, kindness to parents stands right after Tawhid.",
    contentBn: [
      "সূরা আল-আনআমের ১৫১ নম্বর আয়াতে আল্লাহ তাআলা মানবজাতির জন্য অত্যন্ত গুরুত্বপূর্ণ কিছু নির্দেশ দিয়েছেন।",
      "প্রথমে বলেছেন: আল্লাহর সাথে কাউকে শরিক করবে না। ঠিক এর পরের বাক্যেই বলেছেন: ‘আর পিতা-মাতার সাথে উত্তম আচরণ করবে।’",
      "এর অর্থ—পিতা-মাতাকে কষ্ট দেওয়া কখনোই গ্রহণযোগ্য নয়, বরং তাঁদের যত্ন ও সম্মান করা আমাদের ফরজ দায়িত্ব।",
      "প্রতিদিন ঘুম থেকে উঠে মা-বাবার মুখে হাসি ফোটানোর একটি ছোট্ট ভালো কাজ করব।"
    ],
    contentEn: [
      "In Surah Al-An'am (6:151), Allah outlines fundamental commandments for a righteous life.",
      "First: associate nothing with Allah. Second, immediately after: 'And to parents, do good.'",
      "That placement shows honoring mom and dad is a lifelong pillar of good character.",
      "Try doing one small thing every single morning to make your parents smile."
    ],
    moralBn: "প্রতিদিন অন্তত একটি ভালো কাজ করে মা-বাবার মুখে হাসি ফোটাব।",
    moralEn: "Do at least one thoughtful thing daily to bring a smile to your parents.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "সূরা আল-আনআম (৬:১৫১) অনুযায়ী শিরক না করার ঠিক পরেই কী করতে বলা হয়েছে?",
      questionEn: "What is commanded immediately after avoiding shirk in Quran 6:151?",
      optionsBn: ["পিতা-মাতার সাথে উত্তম আচরণ", "নতুন কাপড় কেনা", "দূরে ঘুরতে যাওয়া", "অলস থাকা"],
      optionsEn: ["Doing good to parents", "Buying clothes", "Traveling far", "Being lazy"],
      correctIndex: 0,
      explanationBn: "সূরা আল-আনআমের ১৫১ নম্বর আয়াতে তাওহিদের ঠিক পরেই পিতা-মাতার সাথে সদ্ব্যবহারের নির্দেশ এসেছে।",
      explanationEn: "Quran 6:151 commands kindness to parents directly after avoiding shirk."
    }
  },
  {
    id: "parents-45",
    category: "parents",
    titleBn: "নবীজি (সা.)-এর শিক্ষা: কোমলতা সব কিছুকে সুন্দর করে",
    titleEn: "Gentleness Beautifies Every Home",
    referenceBn: "সহিহ মুসলিম (২৫৯৪)",
    referenceEn: "Sahih Muslim (2594)",
    summaryBn: "মা-বাবার সাথে কথা বলা ও কাজকর্মে কোমলতা থাকলে ঘরটি জান্নাতের টুকরোর মতো সুন্দর হয়ে ওঠে।",
    summaryEn: "The Prophet (pbuh) said gentleness beautifies everything it enters—especially inside the family home.",
    contentBn: [
      "রাসুলুল্লাহ (সা.) বলেছেন: ‘যে জিনিসের মধ্যে কোমলতা ও নম্রতা থাকে, তা তাকে সুন্দর করে দেয়; আর যে জিনিস থেকে কোমলতা তুলে নেওয়া হয়, তা অসুন্দর হয়ে যায়।’",
      "অন্য হাদিসে আছে: আল্লাহ যখন কোনো পরিবারের কল্যাণ চান, তখন সেই পরিবারের মাঝে নম্রতা ও কোমলতা দান করেন।",
      "তাই মা-বাবার সাথে কখনো চিৎকার করে কথা বলব না; ভুল হলে দ্রুত ‘সরি আব্বু/আম্মু, আমাকে মাফ করে দিন’ বলব।",
      "কোমল কথা ও শান্ত আচরণই একটি পরিবারকে সুখী রাখে।"
    ],
    contentEn: [
      "The Prophet (pbuh) taught: 'Kindness (gentleness) is not found in anything except that it beautifies it, and is not removed from anything except that it makes it flawed.'",
      "When we speak gently at home, even ordinary moments feel peaceful and warm.",
      "If you ever make a mistake, apologize swiftly with 'I'm sorry, Mama/Baba.'",
      "Soft words make every family shine."
    ],
    moralBn: "ভুল হলে দেরি না করে মা-বাবার কাছে নম্রভাবে ক্ষমা চাইব।",
    moralEn: "When you make a mistake, apologize gently to your parents right away.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "সহিহ মুসলিম (২৫৯৪) অনুযায়ী কোন গুণটি যেকোনো কাজ ও ঘরকে সুন্দর করে?",
      questionEn: "What quality beautifies everything according to Sahih Muslim (2594)?",
      optionsBn: ["কোমলতা ও নম্রতা", "রাগ ও জেদ", "অহংকার", "চিৎকার"],
      optionsEn: ["Gentleness and kindness", "Anger", "Arrogance", "Shouting"],
      correctIndex: 0,
      explanationBn: "নবীজি (সা.) বলেছেন, কোমলতা ও নম্রতা সব কিছুকেই সুন্দর করে তোলে।",
      explanationEn: "Gentleness makes every action and home beautiful."
    }
  },
  {
    id: "parents-46",
    category: "parents",
    titleBn: "মা-বাবাকে দেখিয়ে সত্য বলা ও বিশ্বাস অর্জন করা",
    titleEn: "Always Telling Parents the Truth",
    referenceBn: "সহিহ বুখারি (৬০৯৪) ও সহিহ মুসলিম (২৬০৭)",
    referenceEn: "Sahih al-Bukhari (6094) & Sahih Muslim (2607)",
    summaryBn: "সত্যবাদিতা মানুষকে জান্নাতের পথে নিয়ে যায়; মা-বাবার সাথে কখনো মিথ্যা না বলা বিশ্বস্ত সন্তানের গুণ।",
    summaryEn: "Truthfulness leads to Paradise, and being honest with mom and dad builds deep trust and peace.",
    contentBn: [
      "রাসুলুল্লাহ (সা.) বলেছেন: ‘সত্যবাদিতা মানুষকে নেক কাজের দিকে নিয়ে যায়, আর নেক কাজ নিয়ে যায় জান্নাতের দিকে।’",
      "কোনো জিনিস ভেঙে গেলে বা হোমওয়ার্ক শেষ না হলে অনেক বাচ্চা ভয়ে মা-বাবার কাছে মিথ্যা বলে।",
      "কিন্তু সত্য বললে হয়তো একটু শাসন হতে পারে, তবুও মা-বাবা বুঝতে পারবেন যে তাঁদের সন্তান সৎ ও সাহসী!",
      "মিথ্যা মা-বাবার বিশ্বাস ভেঙে দেয়, আর সত্য মা-বাবাকে গর্বিত ও নিশ্চিন্ত করে।"
    ],
    contentEn: [
      "The Prophet (pbuh) said: 'Truthfulness leads to righteousness, and righteousness leads to Paradise.'",
      "Sometimes kids feel scared to admit a broken cup or unfinished homework.",
      "Yet telling mom and dad the truth builds lasting trust, respect, and peace in your heart.",
      "Honesty makes parents proud of your bravery."
    ],
    moralBn: "ভয় লাগলেও মা-বাবার সাথে কখনো মিথ্যা বলব না; সবসময় সত্য বলব।",
    moralEn: "Always tell your parents the truth, even when you feel nervous.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "সহিহ বুখারি (৬০৯৪) অনুযায়ী সত্যবাদিতা মানুষকে কোথায় নিয়ে যায়?",
      questionEn: "Where does truthfulness lead according to Sahih al-Bukhari (6094)?",
      optionsBn: ["নেক কাজ ও জান্নাতের দিকে", "ক্ষতির দিকে", "ঝগড়ার দিকে", "অলসতার দিকে"],
      optionsEn: ["Righteousness and Paradise", "Loss", "Arguments", "Laziness"],
      correctIndex: 0,
      explanationBn: "সত্যবাদিতা নেক কাজের মাধ্যমে মানুষকে জান্নাতে পৌঁছে দেয়।",
      explanationEn: "Truthfulness leads to righteousness and ultimately to Paradise."
    }
  },
  {
    id: "parents-47",
    category: "parents",
    titleBn: "নবীজি (সা.)-এর শিক্ষা: মা-বাবার ওপর রাগ সংবরণ",
    titleEn: "Controlling Anger With Parents",
    referenceBn: "সহিহ বুখারি (৬১১৬)",
    referenceEn: "Sahih al-Bukhari (6116)",
    summaryBn: "‘রাগ কোরো না’—নবীজি (সা.)-এর এই সংক্ষিপ্ত উপদেশ মেনে চললে মা-বাবার সাথে কখনো ঝগড়া বা বেয়াদবি হবে না।",
    summaryEn: "Remembering the Prophet's short advice 'Do not get angry' stops harsh words before they happen.",
    contentBn: [
      "একবার এক ব্যক্তি রাসুলুল্লাহ (সা.)-এর কাছে এসে বললেন: আমাকে এমন একটি ছোট উপদেশ দিন যা আমি সারাজীবন মনে রাখতে পারব।",
      "নবীজি (সা.) বললেন: ‘লা তাগদাব’ — রাগ কোরো না!",
      "লোকটি বারবার জিজ্ঞেস করলেন, আর নবীজি (সা.) প্রতিবারই একই উত্তর দিলেন: ‘রাগ কোরো না!’",
      "যখন মা-বাবা খেলতে না দেন বা কোনো কারণে মানা করেন, তখন রাগ না করে চুপচাপ একটু পানি পান করে নেওয়া ও শান্ত থাকা একজন বুদ্ধিমান শিশুর লক্ষণ।"
    ],
    contentEn: [
      "A man asked the Prophet (pbuh) for brief, lifelong advice.",
      "The Prophet (pbuh) replied: 'Do not get angry!' Even when asked repeatedly, he gave the exact same golden advice.",
      "When parents say 'no' to extra screen time or late play, they say it out of love for our safety.",
      "Take a deep breath, stay calm, and obey happily."
    ],
    moralBn: "মা-বাবা কোনো কিছুতে মানা করলে রাগ ও জেদ করব না; শান্তভাবে মেনে নেব।",
    moralEn: "Never lose your temper when parents say no; stay calm and patient.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "সহিহ বুখারি (৬১১৬)-এ নবীজি (সা.) বারবার কোন ছোট্ট উপদেশটি দিয়েছিলেন?",
      questionEn: "Which short advice did the Prophet (pbuh) repeat in Sahih al-Bukhari (6116)?",
      optionsBn: ["রাগ কোরো না", "বেশি খাও", "সারাদিন ঘুমাও", "একা বসে থাকো"],
      optionsEn: ["Do not get angry", "Eat more", "Sleep all day", "Sit alone"],
      correctIndex: 0,
      explanationBn: "নবীজি (সা.) বারবার ‘লা তাগদাব’ বা ‘রাগ কোরো না’ বলে উপদেশ দিয়েছিলেন।",
      explanationEn: "He repeatedly advised: 'Do not get angry.'"
    }
  },
  {
    id: "parents-48",
    category: "parents",
    titleBn: "হযরত মুসা (আ.) ও তাঁর মায়ের আদেশ ও সাহস",
    titleEn: "Trusting Parents' Loving Guidance",
    referenceBn: "আল-কুরআন: সূরা আল-কাসাস (২৮:১১)",
    referenceEn: "Al-Quran: Surah Al-Qasas (28:11)",
    summaryBn: "মা যখন মুসা (আ.)-এর বোনকে বললেন ‘তার পেছনে পেছনে নজর রাখো’, বোনটি বিশ্বস্ততার সাথে মায়ের সেই কথা পালন করেছিল।",
    summaryEn: "Musa's older sister faithfully obeyed her mother's careful instruction and kept watch over her baby brother.",
    contentBn: [
      "শিশু মুসা (আ.)-কে ঝুড়িতে ভাসিয়ে দেওয়ার পর তাঁর মা মুসার বোনকে বললেন: ‘তুমি তার পেছনে পেছনে গিয়ে দূর থেকে খোঁজ রাখো।’",
      "মেয়েটি মায়ের কথা এক মুহূর্তও অবহেলা করেনি। সে বুদ্ধিমত্তা ও সাহসের সাথে দূর থেকে নজর রেখেছিল যেন কেউ বুঝতে না পারে।",
      "এই বাধ্য থাকার ফলেই সে সঠিক সময়ে গিয়ে নিজের মায়ের কথা প্রস্তাব করতে পেরেছিল এবং ছোট্ট ভাইকে মায়ের কোলে ফিরিয়ে আনতে পেরেছিল।",
      "মায়ের দেওয়া বুদ্ধিমত্তাপূর্ণ নির্দেশ মন দিয়ে শোনা পরিবারের জন্য বিশাল কল্যাণ বয়ে আনে।"
    ],
    contentEn: [
      "After placing baby Musa on the river, his mother asked his sister: 'Follow him carefully from afar.'",
      "She obeyed loyally and bravely, keeping quiet watch from a safe distance.",
      "Because she listened faithfully, she stepped forward at the perfect moment to reunite baby Musa with their mother!",
      "Listening carefully to parents brings safety and amazing blessings."
    ],
    moralBn: "মা-বাবার দেওয়া দায়িত্ব মন দিয়ে ও বিশ্বস্ততার সাথে পালন করব।",
    moralEn: "Carry out tasks entrusted by your parents faithfully and bravely.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "হযরত মুসা (আ.)-এর বোন কীভাবে মায়ের নির্দেশ পালন করেছিল?",
      questionEn: "How did Musa's sister obey her mother in Quran 28:11?",
      optionsBn: ["সাহস ও বিশ্বস্ততার সাথে দূর থেকে নজর রেখে", "বাড়ি চলে গিয়ে", "ভয়ে ঘুমিয়ে পড়ে", "খেলতে বসে"],
      optionsEn: ["Bravely and faithfully watching from afar", "Going back home", "Falling asleep", "Playing"],
      correctIndex: 0,
      explanationBn: "সূরা আল-কাসাস (২৮:১১) অনুযায়ী সে সতর্কতার সাথে নজর রেখেছিল।",
      explanationEn: "She loyally tracked the basket as instructed by her mother."
    }
  },
  {
    id: "parents-49",
    category: "parents",
    titleBn: "ঘরের সবার আগে মা-বাবার খেদমত ও কৃতজ্ঞতা",
    titleEn: "Serving Mom & Dad First With a Smile",
    referenceBn: "সহিহ বুখারি (৫৯৭১) ও সূরা আল-আনকাবুত (২৯:৮)",
    referenceEn: "Sahih al-Bukhari (5971) & Quran (29:8)",
    summaryBn: "আল্লাহ কুরআনে মানুষকে তাঁর পিতা-মাতার সাথে সদ্ব্যবহার করার ওসিয়ত করেছেন।",
    summaryEn: "Allah directly entrusted humanity with the duty of showing consistent kindness to parents.",
    contentBn: [
      "সূরা আল-আনকাবুতের ৮ নম্বর আয়াতে আল্লাহ তাআলা বলেন: ‘আর আমি মানুষকে তার পিতা-মাতার সাথে উত্তম ব্যবহার করার নির্দেশ (ওসিয়ত) দিয়েছি।’",
      "মনে রেখো, যে কথাটি আল্লাহ নিজেই ‘ওসিয়ত’ হিসেবে দিয়েছেন, তা কত বড় ও পবিত্র দায়িত্ব!",
      "বাইরে বন্ধুদের সামনে হাসিমুখে থাকার চেয়েও বেশি জরুরি হলো ঘরের ভেতর মা-বাবার সামনে হাসিমুখে থাকা ও তাঁদের কাজে সাহায্য করা।",
      "ভালো ব্যবহার শুরু হোক আমাদের নিজের ঘর থেকেই।"
    ],
    contentEn: [
      "In Surah Al-Ankabut (29:8), Allah declares: 'And We have enjoined upon mankind goodness to parents.'",
      "Being cheerful with friends outside is lovely, yet being cheerful and helpful with mom and dad at home matters even more!",
      "Start every day by greeting them brightly and offering help.",
      "Good character always shines brightest inside the family."
    ],
    moralBn: "সবার আগে ঘরের ভেতর মা-বাবার সাথে হাসিমুখে ও সুন্দর আচরণ করব।",
    moralEn: "Show your brightest smile and finest manners to your parents first.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "সূরা আল-আনকাবুত (২৯:৮) এ আল্লাহ মানুষকে কার প্রতি উত্তম আচরণের ওসিয়ত করেছেন?",
      questionEn: "Whom has Allah enjoined goodness toward in Quran 29:8?",
      optionsBn: ["পিতা-মাতার প্রতি", "শুধু অচেনাদের প্রতি", "শুধু রাজাদের প্রতি", "শুধু বড়দের প্রতি"],
      optionsEn: ["Parents", "Only strangers", "Only kings", "Only celebrities"],
      correctIndex: 0,
      explanationBn: "সূরা আল-আনকাবুত (২৯:৮) অনুযায়ী আল্লাহ পিতা-মাতার প্রতি সদ্ব্যবহারের নির্দেশ দিয়েছেন।",
      explanationEn: "Quran 29:8 commands mankind to show goodness to parents."
    }
  },
  {
    id: "parents-50",
    category: "parents",
    titleBn: "মা-বাবার জন্য প্রতিদিন একটি ভালো প্রতিজ্ঞা",
    titleEn: "A Daily Promise of Love for Mom & Dad",
    referenceBn: "আল-কুরআন: সূরা আল-ইসরা (১৭:২৩-২৪) ও সহিহ মুসলিম (২৫৪৮)",
    referenceEn: "Al-Quran (17:23-24) & Sahih Muslim (2548)",
    summaryBn: "মা-বাবার সেবা, নম্র ভাষা, আনুগত্য ও প্রতিদিনের দুআ—এই ৪টি অভ্যাসেই গড়ে উঠবে একজন আদর্শ নেককার সন্তান।",
    summaryEn: "Four simple daily habits—gentle words, helping hands, obedience in good, and sincere dua—shape a truly dutiful child.",
    contentBn: [
      "কুরআন ও সহিহ হাদিসের আলোকে আমরা পিতা-মাতার সাথে সুন্দর আচরণের অসংখ্য শিক্ষা জানলাম। চলো আজ থেকেই ৪টি সহজ প্রতিজ্ঞা করি:",
      "১) মা-বাবাকে সালাম দেব এবং কখনো বিরক্ত হয়ে ‘উফ’ বলব না বা উচ্চস্বরে কথা বলব না।",
      "২) ভালো কাজে তাঁদের কথা শুনব এবং ঘরের ছোটখাটো কাজে হাসিমুখে সাহায্য করব।",
      "৩) কোনো ভুল হলে সঙ্গে সঙ্গে ক্ষমা চাইব এবং কখনো মিথ্যা বলব না।",
      "৪) প্রতিদিন তাঁদের জন্য দুআ করব: ‘রব্বির হামহুমা কামা রব্বায়ানি সাগীরা’। ইনশাআল্লাহ আল্লাহ আমাদের সবাইকে নেককার সন্তান বানাবেন!"
    ],
    contentEn: [
      "From the Holy Quran and Sahih Sunnah, we learned so many treasures about honoring parents. Let's make 4 simple daily promises:",
      "1) Greet mom and dad warmly, and never say 'Uff' or raise our voices.",
      "2) Listen promptly in goodness and help joyfully with everyday chores.",
      "3) Speak the truth and apologize right away if we make a mistake.",
      "4) Pray every day: 'Rabbirhamhuma kama rabbayani saghira.' May Allah bless us all to be loving, righteous children!"
    ],
    moralBn: "ভালো কথা, আনুগত্য, সাহায্য ও দুআর মাধ্যমেই আমরা মা-বাবার প্রিয় নেককার সন্তান হব।",
    moralEn: "Gentle words, obedience, helping hands, and daily dua make a righteous child.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "আদর্শ নেককার সন্তানের প্রতিদিনের ৪টি অভ্যাসের মধ্যে কোনটি অবশ্যই থাকবে?",
      questionEn: "Which habit belongs in every dutiful child's daily promise?",
      optionsBn: ["সালাম, নম্র কথা, সাহায্য ও মা-বাবার জন্য দুআ", "রাগ ও জেদ করা", "মিথ্যা বলা", "উচ্চস্বরে চিৎকার"],
      optionsEn: ["Salam, gentle words, helping, and daily dua", "Anger", "Lying", "Shouting"],
      correctIndex: 0,
      explanationBn: "কুরআন ও সহিহ সুন্নাহ অনুযায়ী সালাম, বিনয়, সাহায্য ও দুআ হলো নেককার সন্তানের বৈশিষ্ট্য।",
      explanationEn: "Greetings, gentleness, helpfulness, and dua define a dutiful child."
    }
  }
];
