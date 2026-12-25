// 100% Authentic Sahih Hadith & Quran stories and lessons on behavior with friends and relatives (বন্ধু-বান্ধব ও আত্মীয়দের সঙ্গে আচরণ)
// Strictly cited from Sahih al-Bukhari, Sahih Muslim, Al-Adab al-Mufrad (Sahih), Sahih-graded Sunan reports, and Al-Quran.

export interface FriendsRelativesStoryItem {
  id: string;
  category: 'friendsRelatives';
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

export const FRIENDS_RELATIVES_STORIES: FriendsRelativesStoryItem[] = [
  {
    id: "fr-1",
    category: "friendsRelatives",
    titleBn: "আত্মীয়তার সম্পর্ক রাখলে রিজিক ও আয়ু বাড়ে",
    titleEn: "Keeping Kinship Ties Brings Barakah in Life",
    referenceBn: "সহিহ বুখারি (৫৯৮৫) ও সহিহ মুসলিম (২৫৫৭)",
    referenceEn: "Sahih al-Bukhari (5985) & Sahih Muslim (2557)",
    summaryBn: "যে ব্যক্তি চায় তার রিজিক বৃদ্ধি পাক ও হায়াতে বরকত হোক, সে যেন আত্মীয়দের সাথে সুসম্পর্ক বজায় রাখে।",
    summaryEn: "Whoever wishes for increased sustenance and blessing in lifespan should maintain strong ties with relatives.",
    contentBn: [
      "একদিন ছোট্ট সাদ নানাবাড়িতে গিয়ে দাদু, মামা ও খালাদের সাথে খুব সুন্দরভাবে সময় কাটাল। ফেরার সময় তার বাবা তাকে একটি সুন্দর হাদিস শোনালেন।",
      "নবীজি (সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম) বলেছেন: যে ব্যক্তি চায় তার রিজিকে প্রশস্ততা আসুক এবং তার জীবনে বরকত ও দীর্ঘায়ু হোক, সে যেন আত্মীয়-স্বজনের সাথে সম্পর্ক বজায় রাখে।",
      "সাদ অবাক হয়ে বলল, 'বাবা, তাহলে তো খালামণিদের খোঁজ নেওয়া আর চাচাতো ভাই-বোনদের সাথে ভালো ব্যবহার করাও অনেক বড় নেক কাজ!'",
      "বাবা হেসে বললেন, 'হ্যাঁ বাবা! মাঝেমধ্যে ফোন করা, সালাম দেওয়া, অসুস্থ হলে দেখতে যাওয়া—এসবই আত্মীয়তার হক আদায় করার সহজ উপায়।'"
    ],
    contentEn: [
      "Little Saad visited his grandparents, uncles, and aunts and spent a joyful day with them. On the way home, his father shared a wonderful hadith.",
      "The Prophet (peace be upon him) said: Whoever loves that his provision be expanded and his lifespan be blessed, let him uphold the ties of kinship.",
      "Saad smiled in surprise and said, 'So checking on my aunts and being kind to my cousins is a huge good deed!'",
      "His father replied, 'Yes! Calling them, offering salam, and visiting them when they are unwell are easy ways to fulfill family ties.'"
    ],
    moralBn: "আত্মীয়দের খোঁজখবর রাখলে আল্লাহ জীবনে ও রিজিকে বরকত দেন।",
    moralEn: "Maintaining family ties brings Allah's blessings into our provision and life.",
    ageGroup: "4-10 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী আত্মীয়তার সম্পর্ক রাখলে কী হয়?",
      questionEn: "According to the hadith, what happens when we keep ties with relatives?",
      optionsBn: ["রিজিক ও জীবনে বরকত বাড়ে", "সময়ের অপচয় হয়", "বন্ধু কমে যায়", "শুধু কষ্ট বাড়ে"],
      optionsEn: ["Sustenance and life are blessed", "Time is wasted", "Friends decrease", "Only trouble increases"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৫৯৮৫)-এ নবীজি (সা.) জানিয়েছেন আত্মীয়তার সম্পর্ক রাখলে রিজিক ও আয়ুতে বরকত হয়।",
      explanationEn: "In Sahih al-Bukhari (5985), upholding kinship ties brings blessings in sustenance and lifespan."
    }
  },
  {
    id: "fr-2",
    category: "friendsRelatives",
    titleBn: "তিন দিনের বেশি রাগ করে কথা বন্ধ রাখা যাবে না",
    titleEn: "Never Stay Angry Over Three Days",
    referenceBn: "সহিহ বুখারি (৬০৭৭) ও সহিহ মুসলিম (২৫৬০)",
    referenceEn: "Sahih al-Bukhari (6077) & Sahih Muslim (2560)",
    summaryBn: "দুই বন্ধুর মধ্যে ঝগড়া হলেও তিন দিনের বেশি মুখ ফিরিয়ে রাখা হালাল নয়—যে আগে সালাম দেয় সে-ই উত্তম।",
    summaryEn: "Two Muslims may not stop speaking for over three days; the better one is the first to greet with salam.",
    contentBn: [
      "খেলার মাঠে বল নিয়ে তানভীর আর রাফির মধ্যে একটু ভুল বোঝাবুঝি হলো। দুজনই রাগ করে পরের দিন আর কথা বলল না।",
      "তৃতীয় দিন তানভীরের মা তাকে ডেকে বললেন, 'বাবা, নবীজি (সা.) বলেছেন কোনো মুসলিমের জন্য তিন দিনের বেশি তার ভাইয়ের সাথে কথা বন্ধ রাখা বৈধ নয়।'",
      "তিনি আরও বললেন, 'যখন দুজন দেখা হলে মুখ ফিরিয়ে নেয়, তখন তাদের মধ্যে সেই ব্যক্তিই উত্তম যে আগে সালাম দেয়!'",
      "তানভীর তখনই গিয়ে রাফিকে হেসে বলল, 'আসসালামু আলাইকুম বন্ধু, চলো আবার একসাথে খেলি।' দুজনের মনই আনন্দে ভরে গেল।"
    ],
    contentEn: [
      "Tanvir and Rafi had a small misunderstanding over a ball during playtime and stopped talking to each other.",
      "On the third day, Tanvir's mother reminded him of the hadith: It is not lawful for a Muslim to forsake his brother for more than three days.",
      "She added, 'When they meet and turn away, the better of the two is the one who initiates the greeting of salam!'",
      "Tanvir walked right up to Rafi with a smile and said, 'Assalamu Alaikum, friend! Let's play together again.' Both felt peaceful and happy."
    ],
    moralBn: "রাগ পুষে না রেখে আগেই সালাম দিয়ে বন্ধুর সাথে মিলে যাওয়াই উত্তম।",
    moralEn: "Do not hold grudges; the best person is the one who greets first to make peace.",
    ageGroup: "4-11 years",
    quiz: {
      questionBn: "দুই বন্ধুর মধ্যে কথা বন্ধ হলে তাদের মধ্যে উত্তম কে?",
      questionEn: "When two friends stop speaking, who is the better one?",
      optionsBn: ["যে আগে সালাম দেয়", "যে বেশি দিন রাগ করে", "যে সবার কাছে অভিযোগ করে", "যে দূরে পালিয়ে যায়"],
      optionsEn: ["The one who gives salam first", "The one who stays angry longer", "The one who complains", "The one who runs away"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৬০৭৭) ও মুসলিমে বলা হয়েছে, যে প্রথমে সালাম দেয় সেই উত্তম।",
      explanationEn: "Sahih al-Bukhari (6077) and Muslim state the better one is the first to greet."
    }
  },
  {
    id: "fr-3",
    category: "friendsRelatives",
    titleBn: "আল্লাহর জন্য ভাইকে দেখতে যাওয়ার পুরস্কার",
    titleEn: "Visiting a Friend Purely for Allah",
    referenceBn: "সহিহ মুসলিম (২৫৬৭)",
    referenceEn: "Sahih Muslim (2567)",
    summaryBn: "দূরের গ্রামে শুধু আল্লাহর ভালোবাসার কারণে একজন ভাইয়ের সাথে দেখা করতে গেলে আল্লাহ তাঁকেও ভালোবাসেন।",
    summaryEn: "A traveler visited his brother in another town solely for Allah's sake, and an angel told him Allah loves him.",
    contentBn: [
      "একজন ভালো মানুষ দূরের এক গ্রামে তাঁর প্রিয় ভাইয়ের সাথে দেখা করতে রওনা হলেন। রাস্তায় আল্লাহ একজন ফেরেশতাকে মানুষের রূপে পাঠিয়ে দিলেন।",
      "ফেরেশতা জিজ্ঞাসা করলেন, 'আপনি কোথায় যাচ্ছেন?' লোকটি বললেন, 'এই গ্রামে আমার এক ভাই আছেন, তাঁর সাথে দেখা করতে যাচ্ছি।'",
      "ফেরেশতা জানতে চাইলেন, 'তাঁর কাছ থেকে কি কোনো টাকা বা উপকার পাওনা আছে?' লোকটি বললেন, 'না! আমি শুধু আল্লাহর সন্তুষ্টির জন্যই তাঁকে ভালোবাসি।'",
      "তখন ফেরেশতা সুসংবাদ দিলেন: 'আমি আল্লাহর পক্ষ থেকে এসেছি তোমাকে জানাতে—তুমি যেমন আল্লাহর জন্য তাঁকে ভালোবেসেছ, আল্লাহও তোমাকে তেমনই ভালোবাসেন!'"
    ],
    contentEn: [
      "A righteous man set out to visit his brother in another village. Along the road, Allah sent an angel in human form to meet him.",
      "The angel asked, 'Where are you going?' The man replied, 'I am visiting a brother of mine in this village.'",
      "The angel asked, 'Does he owe you any favor or money?' The man answered, 'No! I love him only for the sake of Allah.'",
      "The angel shared glad tidings: 'I am a messenger from Allah to tell you that Allah loves you just as you have loved your brother for His sake!'"
    ],
    moralBn: "কোনো স্বার্থ ছাড়া কেবল আল্লাহর সন্তুষ্টির জন্য বন্ধু ও আত্মীয়কে ভালোবাসা উচিত।",
    moralEn: "Loving friends and relatives purely for Allah earns Allah's own love.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "লোকটি কেন দূরের গ্রামে তাঁর ভাইকে দেখতে গিয়েছিলেন?",
      questionEn: "Why did the man travel to visit his brother?",
      optionsBn: ["কেবল আল্লাহর সন্তুষ্টির জন্য ভালোবাসা থেকে", "টাকা ধার চাইতে", "বেড়াতে যাওয়ার জন্য", "ব্যবসার চুক্তি করতে"],
      optionsEn: ["Out of love solely for Allah's sake", "To borrow money", "Just for sightseeing", "For a business deal"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৫৬৭)-এ এসেছে, নিঃস্বার্থভাবে আল্লাহর জন্য ভালোবাসলে আল্লাহও তাকে ভালোবাসেন।",
      explanationEn: "Sahih Muslim (2567) teaches that loving someone purely for Allah earns Allah's love."
    }
  },
  {
    id: "fr-4",
    category: "friendsRelatives",
    titleBn: "অন্যের জন্য যা পছন্দ করো, নিজের জন্যও তাই পছন্দ করো",
    titleEn: "Love for Your Brother What You Love for Yourself",
    referenceBn: "সহিহ বুখারি (১৩) ও সহিহ মুসলিম (৪৫)",
    referenceEn: "Sahih al-Bukhari (13) & Sahih Muslim (45)",
    summaryBn: "প্রকৃত ঈমানের পরিচয় হলো বন্ধু ও আত্মীয়দের ভালো কিছু কামনা করা ঠিক নিজের মতোই।",
    summaryEn: "True faith means wishing the same goodness for friends and relatives as we wish for ourselves.",
    contentBn: [
      "জায়নাবের হাতে ছিল দুটি পেন্সিল—একটি একদম নতুন রঙিন, আরেকটি পুরোনো ছোট। তার কাজিন মারিয়াম আঁকার জন্য একটি পেন্সিল চাইল।",
      "জায়নাব প্রথমে পুরোনোটা দিতে চাইল, কিন্তু তখনই তার মনে পড়ে গেল প্রিয় নবীজির (সা.) একটি অমূল্য বাণী: 'তোমাদের কেউ প্রকৃত মুমিন হতে পারবে না, যতক্ষণ না সে তার ভাইয়ের জন্য তাই পছন্দ করে, যা নিজের জন্য পছন্দ করে।'",
      "সাথে সাথেই জায়নাব হাসিমুখে নতুন রঙিন পেন্সিলটি মারিয়ামকে এগিয়ে দিল।",
      "মারিয়াম খুব খুশি হয়ে বলল, 'জাযাকিল্লাহু খাইরান আপু!' ভালো জিনিস ভাগ করে নিলে বন্ধুত্ব ও ঈমান দুটোই সুন্দর হয়।"
    ],
    contentEn: [
      "Zaynab had two pencils: a brand-new colorful one and a short old one. Her cousin Maryam asked to borrow a pencil for drawing.",
      "Zaynab almost handed over the old one, then remembered the Prophet's words: 'None of you truly believes until he loves for his brother what he loves for himself.'",
      "Immediately, Zaynab smiled and offered Maryam the bright new pencil instead.",
      "Maryam beamed with gratitude. Sharing what we truly love makes both friendship and faith shine."
    ],
    moralBn: "বন্ধু ও আত্মীয়দের জন্যও ভালো জিনিস ও মঙ্গল কামনা করাই পূর্ণ ঈমান।",
    moralEn: "Wishing the very best for our brothers and sisters is a sign of complete faith.",
    ageGroup: "4-11 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী প্রকৃত মুমিন হওয়ার একটি শর্ত কী?",
      questionEn: "What is one sign of true faith in this hadith?",
      optionsBn: ["নিজের মতো ভাইয়ের জন্যও ভালো কিছু চাওয়া", "সবসময় সেরাটা নিজের জন্য লুকিয়ে রাখা", "কারো সাথে না খেলা", "অন্যের খেলনা নিয়ে নেওয়া"],
      optionsEn: ["Loving for your brother what you love for yourself", "Keeping the best only for yourself", "Never playing with others", "Taking others' toys"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (১৩) ও মুসলিম (৪৫)-এ এই সুন্দর শিক্ষার কথা বলা হয়েছে।",
      explanationEn: "Sahih al-Bukhari (13) and Muslim (45) teach this core principle of faith."
    }
  },
  {
    id: "fr-5",
    category: "friendsRelatives",
    titleBn: "যিনি সম্পর্ক ছিন্ন করেন, তাঁর সাথেও সম্পর্ক জোড়া লাগানো",
    titleEn: "Reconnecting With Those Who Cut Ties",
    referenceBn: "সহিহ বুখারি (৫৯৯১)",
    referenceEn: "Sahih al-Bukhari (5991)",
    summaryBn: "ভালো ব্যবহারের বদলে ভালো ব্যবহার করাই যথেষ্ট নয়; প্রকৃত আত্মীয়তা রক্ষাকারী সেই, যে সম্পর্ক ভাঙলে নিজেই এগিয়ে এসে জোড়া লাগায়।",
    summaryEn: "The true upholder of kinship is not merely the one who repays kindness, but the one who reconnects when ties are severed.",
    contentBn: [
      "অনেক সময় কোনো আত্মীয় রাগ করে কথা বলেন না বা আমাদের দাওয়াত দেন না। তখন আমরাও ভাবি—'ওরা কথা বলছে না, আমরাও বলব না!'",
      "কিন্তু নবীজি (সা.) আমাদের আরও বড় মহত্ত্ব শিখিয়েছেন। সহিহ বুখারিতে তিনি বলেছেন: প্রতিদান দেওয়া ব্যক্তি প্রকৃত আত্মীয়তা রক্ষাকারী নয়; বরং প্রকৃত আত্মীয়তা রক্ষাকারী সে-ই, যার সাথে সম্পর্ক ছিন্ন করা হলেও সে তা জোড়া লাগিয়ে দেয়।",
      "তাই কেউ অভিমানে দূরে সরে গেলে আমরা বিনয়ের সাথে সালাম পাঠাব, খোঁজ নেব এবং সুন্দর আচরণ করব।",
      "এতেই আল্লাহর কাছে আমাদের সম্মান অনেক উঁচু হয়ে যাবে।"
    ],
    contentEn: [
      "Sometimes a relative stops calling or visiting out of hurt feelings, and we might feel like ignoring them too.",
      "The Prophet (peace be upon him) taught us something nobler: 'The one who maintains kinship is not the one who merely reciprocates, but the one who reconnects the tie when it is cut off.'",
      "So even when someone pulls away, we can take the first gentle step with a warm greeting and kindness.",
      "That bravery and humility earns immense honor with Allah."
    ],
    moralBn: "কেউ সম্পর্ক ভাঙলে নিজে এগিয়ে গিয়ে জোড়া লাগানোই সবচেয়ে বড় গুণ।",
    moralEn: "True greatness is reaching out to mend ties even when others pull away.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "হাদিসে প্রকৃত আত্মীয়তা রক্ষাকারী কাকে বলা হয়েছে?",
      questionEn: "Who is called the true upholder of kinship in this hadith?",
      optionsBn: ["যে সম্পর্ক ছিন্ন হলেও তা জোড়া লাগায়", "যে শুধু উপহারের বদলে উপহার দেয়", "যে ঝগড়া বাড়িয়ে দেয়", "যে সালাম দেওয়া বন্ধ রাখে"],
      optionsEn: ["The one who reconnects when ties are cut", "One who only repays gifts", "One who escalates fights", "One who stops greeting"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৫৯৯১)-এ বলা হয়েছে, ছিন্ন সম্পর্ক জোড়া লাগানোই প্রকৃত সিলাতুর রাহম।",
      explanationEn: "Sahih al-Bukhari (5991) highlights reconnecting broken kinship ties."
    }
  },
  {
    id: "fr-6",
    category: "friendsRelatives",
    titleBn: "বন্ধু ও আত্মীয়কে উপহার দিলে ভালোবাসা বাড়ে",
    titleEn: "Giving Gifts Builds Love Among Us",
    referenceBn: "আল-আদাবুল মুফরাদ (৫৯৪, সহিহ)",
    referenceEn: "Al-Adab al-Mufrad (594, Sahih)",
    summaryBn: "ছোট্ট একটি উপহারও মানুষের মনের অভিমান দূর করে এবং গভীর ভালোবাসা সৃষ্টি করে।",
    summaryEn: "Even a small thoughtful gift removes hard feelings and brings hearts closer in love.",
    contentBn: [
      "ফাতিমা তার হাতে আঁকা একটি সুন্দর ফুলের কার্ড বানিয়ে তার ফুফু আর বান্ধবী সাদিয়াকে উপহার দিল। কার্ডটি পেয়ে দুজনেরই চোখ খুশিতে চমকে উঠল!",
      "তার মা বললেন, 'তুমি কি জানো, আমাদের প্রিয় নবীজি (সা.) বলেছেন: তোমরা পরস্পরকে উপহার দাও, এতে তোমাদের মাঝে ভালোবাসা বৃদ্ধি পাবে!'",
      "উপহার মানে সবসময় দামি জিনিস নয়। একটি সুন্দর বই, নিজের আঁকা ছবি, কয়েকটি খেজুর বা মিষ্টি কলমও দারুণ উপহার হতে পারে।",
      "ভালোবাসার সাথে দেওয়া ছোট উপহার সম্পর্ককে ফুলের মতো সতেজ রাখে।"
    ],
    contentEn: [
      "Fatimah drew a bright flower card and gifted it to her aunt and her friend Sadia. Both smiled warmly the moment they received it.",
      "Her mother told her, 'The Prophet (peace be upon him) said: Exchange gifts with one another, and you will love one another!'",
      "A gift does not have to be expensive—a story card, a few dates, or a neat pencil can brighten someone's heart.",
      "Thoughtful gifts keep friendships and family bonds blooming."
    ],
    moralBn: "ছোট হলেও আন্তরিক উপহার দিলে পারস্পরিক ভালোবাসা বৃদ্ধি পায়।",
    moralEn: "Exchanging simple, sincere gifts strengthens love and harmony.",
    ageGroup: "4-10 years",
    quiz: {
      questionBn: "উপহার বিনিময় করলে কী উপকার হয়?",
      questionEn: "What is the benefit of exchanging gifts?",
      optionsBn: ["পারস্পরিক ভালোবাসা বাড়ে", "ঝগড়া বেড়ে যায়", "মন খারাপ হয়", "কিছুই হয় না"],
      optionsEn: ["Mutual love increases", "Arguments grow", "Feelings get hurt", "Nothing changes"],
      correctIndex: 0,
      explanationBn: "নবীজি (সা.) বলেছেন: তাহাদু তাহাব্বু—উপহার দাও, ভালোবাসা বৃদ্ধি পাবে।",
      explanationEn: "The hadith teaches: Exchange gifts and you will love one another."
    }
  },
  {
    id: "fr-7",
    category: "friendsRelatives",
    titleBn: "অসুস্থ বন্ধু ও আত্মীয়কে দেখতে যাওয়ার অসীম সওয়াব",
    titleEn: "Visiting the Sick Is Like Walking in Paradise Gardens",
    referenceBn: "সহিহ মুসলিম (২৫৬৮)",
    referenceEn: "Sahih Muslim (2568)",
    summaryBn: "যে ব্যক্তি কোনো অসুস্থ মুসলিম ভাইয়ের খোঁজ নিতে যায়, সে যেন জান্নাতের ফলের বাগানে বিচরণ করে।",
    summaryEn: "A Muslim who visits a sick brother remains in the harvest of Paradise until returning home.",
    contentBn: [
      "আহমেদের সহপাঠী ইব্রাহিম জ্বরে অসুস্থ হয়ে দুই দিন স্কুলে আসতে পারেনি। আহমেদের বাবা তাকে নিয়ে ইব্রাহিমের বাসায় দেখতে গেলেন।",
      "ইব্রাহিমের পাশে বসে আহমেদ নবীজির শেখানো দুআ পড়ল: 'লা বা’সা তাহুরুন ইনশাআল্লাহ'—কোনো ভয় নেই, ইনশাআল্লাহ এটি তোমাকে পবিত্র করবে।",
      "বের হওয়ার সময় বাবা শোনালেন: সহিহ মুসলিমে নবীজি (সা.) বলেছেন, একজন মুসলিম যখন তার অসুস্থ ভাইকে দেখতে যায়, ফিরে আসা পর্যন্ত সে যেন জান্নাতের ফল বাগানে অবস্থান করে!",
      "ইব্রাহিমও বন্ধুকে পাশে দেখে অনেক সুস্থ ও আনন্দিত বোধ করল।"
    ],
    contentEn: [
      "Ahmad's classmate Ibrahim missed school for two days due to fever, so Ahmad went with his father to visit him.",
      "Sitting gently by the bed, Ahmad recited the Sunnah dua: 'La ba'sa tahurun in sha Allah'—no harm, it will be a purification if Allah wills.",
      "On the way out, his father reminded him: Sahih Muslim tells us that whoever visits a sick brother stays in the garden of Paradise until returning.",
      "Seeing his friend's care cheered Ibrahim up right away."
    ],
    moralBn: "অসুস্থ বন্ধু বা আত্মীয়কে দেখতে গেলে তাঁদের মন ভালো হয় ও আমরা বিশাল সওয়াব পাই।",
    moralEn: "Visiting the sick brings comfort to them and great Paradise rewards for us.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "অসুস্থ ভাইকে দেখতে গেলে ফিরে আসা পর্যন্ত আমরা কীসের মধ্যে থাকি?",
      questionEn: "Where is a believer considered to be while visiting a sick brother?",
      optionsBn: ["জান্নাতের ফলের বাগানে", "অন্ধকার ঘরে", "সাধারণ বাজারে", "লম্বা মরুভূমিতে"],
      optionsEn: ["In the garden/harvest of Paradise", "In a dark room", "In a regular market", "In a desert"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৫৬৮)-এ অসুস্থ ব্যক্তিকে দেখতে যাওয়ার এই মর্যাদা বর্ণিত হয়েছে।",
      explanationEn: "Sahih Muslim (2568) mentions being in the garden (khurfah) of Paradise."
    }
  },
  {
    id: "fr-8",
    category: "friendsRelatives",
    titleBn: "বন্ধুর সাথে হাসিমুখে কথা বলাও সদকা",
    titleEn: "A Warm Smile to a Friend Is Charity",
    referenceBn: "জামে তিরমিজি (১৯৫৬, সহিহ)",
    referenceEn: "Jami' at-Tirmidhi (1956, Sahih)",
    summaryBn: "পকেটে টাকা না থাকলেও বন্ধু ও আত্মীয়দের সাথে হাসিমুখে দেখা করা এক সুন্দর সদকা।",
    summaryEn: "Even without money, greeting friends and relatives with a warm smile counts as charity.",
    contentBn: [
      "ছোট্ট ইউসুফ ভাবত, সদকা মানে শুধু গরিবদের টাকা দেওয়া। একদিন তার বড় ভাই বলল, 'ইউসুফ, তুমি তো প্রতিদিনই বিনামূল্যে সদকা করতে পারো!'",
      "ইউসুফ অবাক হয়ে জানতে চাইল, 'কীভাবে ভাইয়া?' ভাই তখন হাদিস শোনাল: 'তোমার ভাইয়ের সামনে তোমার হাসিমুখও একটি সদকা।'",
      "পরের দিন স্কুলে ও আত্মীয়ের বাসায় ইউসুফ গোমড়া মুখের বদলে সবাইকে মিষ্টি হাসি দিয়ে সালাম দিল।",
      "দেখা গেল, তার হাসি দেখে অন্যদেরও মন ভালো হয়ে গেল এবং সবাই তার সাথে আনন্দে কথা বলতে শুরু করল!"
    ],
    contentEn: [
      "Little Yusuf thought charity only meant giving coins. One day his older brother told him he could give charity every day for free!",
      "He shared the hadith: 'Your smiling in the face of your brother is charity for you.'",
      "The next day at school and with relatives, Yusuf greeted everyone with a cheerful smile instead of a frown.",
      "His smile spread happiness to everyone around him."
    ],
    moralBn: "সবার সাথে হাসিমুখে কথা বলা সুন্নাহ ও সহজ একটি সদকা।",
    moralEn: "Greeting friends and family with a cheerful smile is both Sunnah and charity.",
    ageGroup: "3-10 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী টাকা ছাড়াই সহজ একটি সদকা কী?",
      questionEn: "What is an easy charity we can give without money?",
      optionsBn: ["ভাইয়ের দিকে হাসিমুখে তাকানো", "রাগ করে মুখ ঘোরানো", "উচ্চস্বরে চিৎকার করা", "একা বসে থাকা"],
      optionsEn: ["Smiling warmly at your brother", "Turning away in anger", "Shouting loudly", "Sitting alone"],
      correctIndex: 0,
      explanationBn: "জামে তিরমিজি (১৯৫৬, সহিহ)-এ হাসিমুখকে সদকা বলা হয়েছে।",
      explanationEn: "Jami' at-Tirmidhi (1956, Sahih) states smiling at your brother is charity."
    }
  },
  {
    id: "fr-9",
    category: "friendsRelatives",
    titleBn: "আত্মীয়কে দান করলে দ্বিগুণ সওয়াব",
    titleEn: "Double Reward for Charity to Relatives",
    referenceBn: "সহিহ বুখারি (১৪৬৬) ও সহিহ মুসলিম (১০০০)",
    referenceEn: "Sahih al-Bukhari (1466) & Sahih Muslim (1000)",
    summaryBn: "দরিদ্র আত্মীয়কে সাহায্য করলে একটি সদকার সওয়াব এবং আরেকটি আত্মীয়তা রক্ষার সওয়াব—দুটোই পাওয়া যায়।",
    summaryEn: "Helping a needy relative earns two rewards: one for charity and one for maintaining kinship ties.",
    contentBn: [
      "ঈদের আগে মা ও বাবা তাদের জমানো টাকা থেকে দূরের একজন অসহায় আত্মীয়কে নতুন কাপড় ও খাবার পাঠালেন।",
      "ছোট্ট আমিনা জিজ্ঞাসা করল, 'মা, আমরা অন্য কাউকে না দিয়ে আগে ওনাকে দিলাম কেন?'",
      "মা বললেন, 'নবীজি (সা.) বলেছেন: সাধারণ দরিদ্রকে দিলে এক গুণ সদকার সওয়াব হয়; আর দরিদ্র আত্মীয়কে দিলে দ্বিগুণ সওয়াব—একটি সদকার, আরেকটি আত্মীয়তা রক্ষার!'",
      "আমিনা তখন নিজের মাটির ব্যাংক থেকেও কিছু টাকা বের করে সেই উপহারের সাথে দিল।"
    ],
    contentEn: [
      "Before Eid, Amina's parents sent new clothes and groceries to a struggling relative.",
      "Amina asked why they prioritized their relative first.",
      "Her mother explained the Prophet's teaching: 'Charity to a needy person is one reward, while charity to a needy relative is two rewards—one for charity and one for kinship!'",
      "Excited by the double reward, Amina gladly added coins from her savings jar."
    ],
    moralBn: "প্রথমে অসহায় আত্মীয়দের খোঁজ নিয়ে সাহায্য করলে দ্বিগুণ সওয়াব মিলে।",
    moralEn: "Helping relatives in need brings double blessings from Allah.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "অসহায় আত্মীয়কে দান করলে কয়টি সওয়াব পাওয়া যায়?",
      questionEn: "How many rewards are given for charity to a needy relative?",
      optionsBn: ["দুটি—সদকা ও আত্মীয়তা রক্ষার", "মাত্র একটি", "কোনোটিই নয়", "শুধু ধন্যবাদ"],
      optionsEn: ["Two—charity and kinship", "Only one", "None", "Just a thank you"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (১৪৬৬) ও মুসলিম (১০০০)-এ দুটি সওয়াবের সুসংবাদ দেওয়া হয়েছে।",
      explanationEn: "Sahih al-Bukhari (1466) and Muslim (1000) confirm the twofold reward."
    }
  },
  {
    id: "fr-10",
    category: "friendsRelatives",
    titleBn: "বন্ধুর গোপন দোষ ঢেকে রাখার পুরস্কার",
    titleEn: "Concealing a Friend's Fault",
    referenceBn: "সহিহ মুসলিম (২৫৮০)",
    referenceEn: "Sahih Muslim (2580)",
    summaryBn: "যে কেউ তার বন্ধুর ছোটখাটো দোষ সবার সামনে প্রচার না করে গোপন রাখে, আল্লাহও কেয়ামতের দিন তার দোষ গোপন রাখবেন।",
    summaryEn: "Whoever shields the fault of a fellow Muslim, Allah will shield his faults in this world and the Hereafter.",
    contentBn: [
      "ক্লাসে তাড়াহুড়ো করে খেলতে গিয়ে সাহিলের হাত থেকে রঙের বোতল পড়ে গিয়েছিল। সে খুব লজ্জা পেল। অন্য এক ছেলে সবাইকে ডেকে সাহিলকে নিয়ে হাসতে যাচ্ছিল।",
      "তখন তার বন্ধু জুবায়ের সাহিলের পাশে দাঁড়িয়ে বলল, 'সমস্যা নেই, চলো চুপচাপ মুছে ফেলি।' সে কাউকে ডেকে লজ্জা দিল না।",
      "নবীজি (সা.) বলেছেন: যে ব্যক্তি দুনিয়াতে কোনো মুসলিমের দোষ ঢেকে রাখে, আল্লাহ দুনিয়া ও আখিরাতে তার দোষ ঢেকে রাখবেন!",
      "সাহিল মনে মনে কৃতজ্ঞ হলো এবং পরের দিন নিজেও অন্যদের ভুল নিয়ে কখনো হাসেনি।"
    ],
    contentEn: [
      "Sahil accidentally spilled paint in class and felt embarrassed. Another child started calling everyone to laugh at him.",
      "His friend Zubayr quickly stood beside him and said quietly, 'It's okay, let's wipe it up together,' without exposing or shaming him.",
      "The Prophet (peace be upon him) said: 'Whoever conceals the fault of a Muslim, Allah will conceal his faults in this world and the Hereafter.'",
      "Sahil felt deeply relieved and promised never to mock anyone's mistake either."
    ],
    moralBn: "বন্ধুর ভুল নিয়ে সবাইকে ডেকে লজ্জা না দিয়ে নম্রভাবে সাহায্য ও গোপন করা উচিত।",
    moralEn: "Never humiliate friends over mistakes; help them quietly and guard their dignity.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "কোনো বন্ধুর দোষ ঢেকে রাখলে আল্লাহ কী প্রতিদান দেবেন?",
      questionEn: "What reward does Allah promise for concealing a Muslim's fault?",
      optionsBn: ["দুনিয়া ও আখিরাতে তার দোষ ঢেকে রাখবেন", "তাকে বকা দেবেন", "বন্ধুত্ব ভেঙে দেবেন", "কোনো পুরস্কার নেই"],
      optionsEn: ["Allah conceals his faults in both worlds", "Allah scolds him", "Friendship ends", "No reward"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৫৮০)-এ এই মহান পুরস্কারের কথা বলা হয়েছে।",
      explanationEn: "Sahih Muslim (2580) gives this promise for shielding a Muslim's fault."
    }
  },
  {
    id: "fr-11",
    category: "friendsRelatives",
    titleBn: "বিপদে বন্ধুর পাশে দাঁড়ালে আল্লাহ পাশে থাকেন",
    titleEn: "Helping a Friend Brings Allah's Help",
    referenceBn: "সহিহ মুসলিম (২৬৯৯)",
    referenceEn: "Sahih Muslim (2699)",
    summaryBn: "যতক্ষণ একজন বান্দা তার ভাইয়ের সাহায্যে ব্যস্ত থাকে, আল্লাহও ততক্ষণ সেই বান্দার সাহায্যে থাকেন।",
    summaryEn: "Allah continuously aids a servant as long as the servant is aiding his brother.",
    contentBn: [
      "খালিদ স্কুলে যাওয়ার পথে দেখল তার প্রতিবেশী ও আত্মীয় ছোট্ট ইমরানের ব্যাগ ছিঁড়ে সব বই রাস্তায় ছড়িয়ে পড়েছে।",
      "খালিদেরও দেরি হচ্ছিল, তবু সে দৌড়ে না গিয়ে থামল, বইগুলো গুছিয়ে দিল এবং নিজের এক্সট্রা কাপড়ের ব্যাগে বইগুলো ভরে ইমরানকে স্কুলে পৌঁছে দিল।",
      "শিক্ষক ঘটনাটি শুনে পুরো ক্লাসকে একটি অসাধারণ হাদিস শোনালেন: 'বান্দা যতক্ষণ তার ভাইয়ের সাহায্যে থাকে, আল্লাহ ততক্ষণ তার সাহায্যে থাকেন!'",
      "বিপদের সময় বন্ধু ও আত্মীয়দের হাত ধরাই সত্যিকারের ভালোবাসা।"
    ],
    contentEn: [
      "On his way to school, Khalid saw his cousin Imran's torn bag scatter books across the sidewalk.",
      "Even though Khalid was hurrying, he stopped, gathered every book, tucked them into his spare cloth bag, and walked Imran inside.",
      "Their teacher praised him and shared the hadith: 'Allah helps the servant as long as the servant helps his brother.'",
      "Standing beside friends during hard moments shows true brotherhood."
    ],
    moralBn: "অন্যকে সাহায্য করলে আল্লাহ স্বয়ং আমাদের সাহায্য করেন।",
    moralEn: "When we rush to help others, Allah Himself supports us.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "আল্লাহ কখন বান্দার সাহায্যে থাকেন?",
      questionEn: "When does Allah continue to help His servant?",
      optionsBn: ["যতক্ষণ বান্দা তার ভাইয়ের সাহায্যে থাকে", "যখন বান্দা অন্যকে একা ফেলে চলে যায়", "যখন কেউ ঝগড়া করে", "যখন কেউ অহংকার করে"],
      optionsEn: ["As long as the servant helps his brother", "When leaving others alone", "When arguing", "When showing pride"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৬৯৯)-এ নবীজি (সা.) এই অসাধারণ সুসংবাদ দিয়েছেন।",
      explanationEn: "Sahih Muslim (2699) teaches Allah assists those who assist their brothers."
    }
  },
  {
    id: "fr-12",
    category: "friendsRelatives",
    titleBn: "ভালো কথা বলো, নতুবা চুপ থাকো",
    titleEn: "Speak Good Words or Remain Silent",
    referenceBn: "সহিহ বুখারি (৬০১৮) ও সহিহ মুসলিম (৪৭)",
    referenceEn: "Sahih al-Bukhari (6018) & Sahih Muslim (47)",
    summaryBn: "বন্ধু বা আত্মীয়দের সাথে আড্ডায় কটু কথা না বলে সুন্দর কথা বলাই ঈমানের চিহ্ন।",
    summaryEn: "A believer honors friends and guests by speaking kindly or choosing silence over hurtful words.",
    contentBn: [
      "রাহাত একদিন তার চাচাতো ভাইয়ের নতুন জামা দেখে মজা করে বলল, 'এটা তো একদম বেমানান লাগছে!' ভাইয়ের মনটা সাথে সাথে খারাপ হয়ে গেল।",
      "রাহাতের বাবা তাকে বুঝিয়ে বললেন, 'কথা তীরের মতো—বের হয়ে গেলে আর ফেরত নেওয়া যায় না।'",
      "তিনি নবীজির (সা.) হাদিস শোনালেন: 'যে ব্যক্তি আল্লাহ ও আখিরাতে বিশ্বাস করে, সে যেন ভালো কথা বলে অথবা চুপ থাকে!'",
      "রাহাত তখনই দুঃখ প্রকাশ করে বলল, 'মাফ করো ভাইয়া, তোমার জামাটা তো খুব পরিষ্কার আর সুন্দর!' ভাই আবার হেসে উঠল।"
    ],
    contentEn: [
      "Rahat carelessly joked that his cousin's new shirt looked silly, and his cousin's face fell.",
      "His father gently said, 'Words are like arrows—once spoken, they cannot be pulled back.'",
      "He quoted the Prophet: 'Whoever believes in Allah and the Last Day should speak good or remain silent.'",
      "Rahat apologized warmly and complimented his cousin's neat outfit, bringing the smile right back."
    ],
    moralBn: "মন ভাঙার মতো কথা বলার চেয়ে চুপ থাকা এবং প্রশংসামূলক ভালো কথা বলাই উত্তম।",
    moralEn: "Choose kind words that heal hearts, or keep quiet rather than hurting someone.",
    ageGroup: "4-11 years",
    quiz: {
      questionBn: "হাদিসে ভালো কথা বলতে না পারলে কী করতে বলা হয়েছে?",
      questionEn: "According to the hadith, what should we do if we cannot speak good words?",
      optionsBn: ["চুপ থাকতে", "রাগ দেখাতে", "মিথ্যা বলতে", "ঠাট্টা করতে"],
      optionsEn: ["Remain silent", "Show anger", "Tell a lie", "Tease others"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৬০১৮) ও মুসলিম (৪৭)-এ বলা হয়েছে ভালো কথা বলতে নতুবা চুপ থাকতে।",
      explanationEn: "Sahih al-Bukhari (6018) and Muslim (47) teach speaking good or keeping silent."
    }
  },
  {
    id: "fr-13",
    category: "friendsRelatives",
    titleBn: "অতিথি আত্মীয় ও বন্ধুকে সম্মান করা",
    titleEn: "Honoring Guests Warmly",
    referenceBn: "সহিহ বুখারি (৬০১৮) ও সহিহ মুসলিম (৪৭)",
    referenceEn: "Sahih al-Bukhari (6018) & Sahih Muslim (47)",
    summaryBn: "বাসায় কোনো বন্ধু বা আত্মীয় এলে হাসিমুখে বরণ করে আপ্যায়ন করা ঈমানের অংশ।",
    summaryEn: "Welcoming visiting relatives and friends graciously is a hallmark of true faith.",
    contentBn: [
      "হঠাৎ একদিন সন্ধ্যাবেলা গ্রাম থেকে নুসরাতের ফুফু ও ছোট চাচাতো ভাইয়েরা বেড়াতে এলো। নুসরাত খেলনা গুছিয়ে রাখল, সবাইকে সালাম দিল এবং ঠান্ডা পানি এগিয়ে দিল।",
      "দাদু খুশি হয়ে বললেন, 'মাশাআল্লাহ নুসরাত! মেহমান এলে ঘরটা রহমতে ভরে যায়।'",
      "নবীজি (সা.) বলেছেন: যে ব্যক্তি আল্লাহ ও শেষ দিবসের প্রতি ঈমান রাখে, সে যেন তার মেহমানের সম্মান করে।",
      "অতিথিদের সাথে ভালো ব্যবহার করলে শুধু তারা নয়, আল্লাহও খুশি হন!"
    ],
    contentEn: [
      "One evening, Nusrat's aunt and cousins arrived unexpectedly from the village. Nusrat tidied the room, greeted them with salam, and offered cool water.",
      "Her grandfather beamed, 'Mashallah! Guests bring mercy into a home.'",
      "The Prophet (peace be upon him) said: 'Whoever believes in Allah and the Last Day should honor his guest.'",
      "Warm hospitality delights guests and pleases Allah."
    ],
    moralBn: "বাড়িতে আসা প্রতিটি বন্ধু ও আত্মীয়কে হাসিমুখে আপ্যায়ন করা ঈমানের পরিচয়।",
    moralEn: "Honoring guests with warmth and respect is part of strong faith.",
    ageGroup: "4-11 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী ঈমানের একটি গুরুত্বপূর্ণ পরিচয় কী?",
      questionEn: "What is an important sign of faith mentioned in this hadith?",
      optionsBn: ["মেহমানের সম্মান করা", "মেহমান দেখে দরজা বন্ধ করা", "বিরক্ত হওয়া", "খাবার লুকিয়ে রাখা"],
      optionsEn: ["Honoring the guest", "Closing the door on guests", "Getting annoyed", "Hiding food"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৬০১৮) ও মুসলিম (৪৭)-এ মেহমানের সম্মানের নির্দেশ এসেছে।",
      explanationEn: "Sahih al-Bukhari (6018) and Muslim (47) command honoring guests."
    }
  },
  {
    id: "fr-14",
    category: "friendsRelatives",
    titleBn: "হিংসা, গুপ্তচরবৃত্তি ও বিদ্বেষ ত্যাগ করো",
    titleEn: "No Envy, Spying, or Hatred Among Friends",
    referenceBn: "সহিহ বুখারি (৬০৬৪) ও সহিহ মুসলিম (২৫৬৩)",
    referenceEn: "Sahih al-Bukhari (6064) & Sahih Muslim (2563)",
    summaryBn: "বন্ধু বা আত্মীয়দের ওপর হিংসা না করে, গোপন খোঁজ না নিয়ে এবং বিদ্বেষ ভুলে ভাই হয়ে থাকো।",
    summaryEn: "Avoid suspicion, spying, envy, and hatred—live together as caring brothers for Allah.",
    contentBn: [
      "ক্লাসে তারিক পরীক্ষায় প্রথম হওয়ায় সামি একটু মন খারাপ করে ভাবল, 'কেন ও প্রথম হলো, আমি না!'",
      "তখন তার মা তাকে বুকে টেনে বললেন, 'হিংসা মনের শান্তি খেয়ে ফেলে, বাবা। বন্ধু ভালো করলে মাশাআল্লাহ বলা উচিত।'",
      "নবীজি (সা.) বলেছেন: তোমরা পরস্পর হিংসা করো না, বিদ্বেষ রেখো না, গোপন দোষ খুঁজো না এবং সম্পর্ক ছিন্ন করো না; বরং তোমরা আল্লাহর বান্দা হিসেবে পরস্পর ভাই হয়ে থাকো!",
      "পরের দিন সামি তারিককে অভিনন্দন জানাল এবং দুজন একসাথে পড়াশোনা শুরু করল।"
    ],
    contentEn: [
      "When Tariq topped the class test, Sami felt a sting of envy and frowned.",
      "His mother gently reminded him, 'Envy steals peace from your heart. When a friend succeeds, say Mashallah!'",
      "The Prophet taught: 'Do not envy one another, do not hate one another, do not spy, and do not turn away—be brothers, O servants of Allah!'",
      "The next day Sami congratulated Tariq, and they happily studied together."
    ],
    moralBn: "হিংসা ও বিদ্বেষ ঝেড়ে ফেলে বন্ধুদের সাফল্যে খুশি হওয়া শিখতে হবে।",
    moralEn: "Replace envy with congratulations and live like true brothers.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "নবীজি (সা.) আমাদের হিংসা ও বিদ্বেষ বাদ দিয়ে কীভাবে থাকতে বলেছেন?",
      questionEn: "How did the Prophet tell us to live instead of harboring envy?",
      optionsBn: ["আল্লাহর বান্দা হিসেবে ভাই হয়ে থাকতে", "একে অন্যের সাথে কথা বন্ধ রাখতে", "দোষ খুঁজে বেড়াতে", "সবসময় রাগ করতে"],
      optionsEn: ["As brothers and servants of Allah", "Stop speaking", "Spy on faults", "Stay angry"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৬০৬৪) ও মুসলিম (২৫৬৩)-এ ভাই হয়ে থাকার নির্দেশ দেওয়া হয়েছে।",
      explanationEn: "Sahih al-Bukhari (6064) and Muslim (2563) command true brotherhood."
    }
  },
  {
    id: "fr-15",
    category: "friendsRelatives",
    titleBn: "বন্ধুর অনুপস্থিতিতে গোপনে তার জন্য দুআ করা",
    titleEn: "Secretly Praying for Your Friend",
    referenceBn: "সহিহ মুসলিম (২৭৩২)",
    referenceEn: "Sahih Muslim (2732)",
    summaryBn: "বন্ধু বা আত্মীয় না জানলেও তার মঙ্গলের জন্য দুআ করলে ফেরেশতারা আমাদের জন্যও একই দুআ করেন।",
    summaryEn: "When we pray secretly for a friend, an angel responds: 'Ameen, and may you have the same!'",
    contentBn: [
      "হামজার প্রিয় বন্ধু ওমর শহরের বাইরে নতুন স্কুলে ভর্তি হয়েছে। একদিন ফজরের নামাজের পর হামজা দুহাত তুলে চুপিচুপি দুআ করল, 'হে আল্লাহ, আমার বন্ধু ওমরকে ভালো রেখো ও তার পড়াশোনায় বরকত দাও।'",
      "দাদু শুনতে পেয়ে হেসে বললেন, 'তুমি জানো হামজা, তুমি তো নিজের জন্যও সবচেয়ে বড় দুআ করে ফেললে!'",
      "কারণ সহিহ মুসলিমে নবীজি (সা.) বলেছেন: কোনো মুসলিম যখন তার ভাইয়ের অনুপস্থিতিতে তার জন্য দুআ করে, তখন একজন নিযুক্ত ফেরেশতা বলে ওঠেন—আমিন, এবং তোমার জন্যও অনুরূপ হোক!",
      "তাই প্রতিদিন নামাজের পর বন্ধু আর আত্মীয়দের জন্য গোপনে দুআ করা দারুণ একটি নেক কাজ।"
    ],
    contentEn: [
      "Hamza's close friend Umar moved to a new school in another city. After Fajr, Hamza quietly prayed, 'O Allah, bless Umar and help him succeed.'",
      "His grandfather smiled, 'Hamza, you just brought the sweetest prayer upon yourself too!'",
      "Sahih Muslim states that whenever a Muslim prays for an absent brother, an angel says: 'Ameen, and for you the very same!'",
      "Secret prayers for friends and relatives double the blessings for everyone."
    ],
    moralBn: "গোপনে বন্ধু ও আত্মীয়দের জন্য দুআ করলে ফেরেশতারা আমাদের জন্যও আমিন বলেন।",
    moralEn: "Praying secretly for others brings an angel's prayer right back to us.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "ভাইয়ের অনুপস্থিতিতে দুআ করলে ফেরেশতারা কী বলেন?",
      questionEn: "What do angels say when we pray secretly for an absent friend?",
      optionsBn: ["আমিন, এবং তোমার জন্যও অনুরূপ হোক", "চুপ করো", "জোরে বলো", "কিছুই বলেন না"],
      optionsEn: ["Ameen, and for you the same", "Be quiet", "Speak louder", "Nothing"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৭৩২)-এ ফেরেশতাদের এই দুআর কথা স্পষ্টভাবে এসেছে।",
      explanationEn: "Sahih Muslim (2732) confirms the angel replies: 'And for you the same!'"
    }
  },
  {
    id: "fr-16",
    category: "friendsRelatives",
    titleBn: "নবীজি (সা.) ছোটদেরকেও আগে সালাম দিতেন",
    titleEn: "Greeting Children With Salam",
    referenceBn: "সহিহ বুখারি (৬২৪৭) ও সহিহ মুসলিম (২১৬৮)",
    referenceEn: "Sahih al-Bukhari (6247) & Sahih Muslim (2168)",
    summaryBn: "আনাস (রা.) বলেন, নবীজি (সা.) খেলতে থাকা শিশুদের পাশ দিয়ে যাওয়ার সময়ও তাদের সালাম দিতেন।",
    summaryEn: "Anas (may Allah be pleased with him) reported the Prophet warmly greeted children with salam when passing by.",
    contentBn: [
      "একদিন ছোট বাচ্চারা গলির ধারে আনন্দে খেলছিল। সেই পথ দিয়ে হেঁটে যাচ্ছিলেন আমাদের প্রিয় নবীজি (সা.)।",
      "তিনি শিশুদের দেখে মুখ ফিরিয়ে চলে যাননি; বরং থেমে হাসিমুখে বললেন: 'আসসালামু আলাইকুম!'",
      "ছোট্ট আনাস (রা.) এই সুন্দর ঘটনাটি মনে রেখেছিলেন এবং বড় হয়েও ছোটদের দেখলেই আগে সালাম দিতেন।",
      "বড় হোক বা ছোট—সকল আত্মীয় ও বন্ধুকে সালাম দিলে সবার মনেই ভালোবাসা জন্মায়।"
    ],
    contentEn: [
      "Once a group of children were happily playing when our beloved Prophet (peace be upon him) walked past.",
      "He did not ignore them—he smiled warmly and greeted them: 'Assalamu Alaikum!'",
      "Young Anas (may Allah be pleased with him) cherished this memory and greeted children the same way when he grew older.",
      "Offering salam to both elders and younger kids builds warmth in every heart."
    ],
    moralBn: "ছোট-বড় সবাইকে হাসিমুখে সালাম দেওয়া প্রিয় নবীজির (সা.) সুন্দর সুন্নাহ।",
    moralEn: "Greeting both young and old with salam is a beloved Sunnah.",
    ageGroup: "3-10 years",
    quiz: {
      questionBn: "খেলতে থাকা শিশুদের পাশ দিয়ে যাওয়ার সময় নবীজি (সা.) কী করতেন?",
      questionEn: "What did the Prophet do when passing by children at play?",
      optionsBn: ["তাদের সালাম দিতেন", "তাড়া করে দিতেন", "কথা না বলে চলে যেতেন", "ধমক দিতেন"],
      optionsEn: ["Greeted them with salam", "Chased them away", "Walked past silently", "Scolded them"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৬২৪৭) ও মুসলিম (২১৬৮)-এ নবীজির শিশুদের সালাম দেওয়ার কথা বর্ণিত।",
      explanationEn: "Sahih al-Bukhari (6247) and Muslim (2168) record him greeting children with salam."
    }
  },
  {
    id: "fr-17",
    category: "friendsRelatives",
    titleBn: "বড়দের সম্মান ও ছোটদের প্রতি স্নেহ",
    titleEn: "Respect Elders and Show Mercy to the Young",
    referenceBn: "জামে তিরমিজি (১৯১৯, সহিহ)",
    referenceEn: "Jami' at-Tirmidhi (1919, Sahih)",
    summaryBn: "আমাদের সমাজে শান্তি বজায় রাখতে ছোটদের আদর ও বড়দের শ্রদ্ধা করা অপরিহার্য।",
    summaryEn: "Showing mercy to younger ones and respecting elders keeps every family peaceful.",
    contentBn: [
      "পারিবারিক অনুষ্ঠানে ছোট বোনটিকে খেলনা নিয়ে কাঁদতে দেখে বড় ভাই আদনান তাকে কোলে বসিয়ে সান্ত্বনা দিল। আবার দাদাকে সিঁড়ি দিয়ে নামতে দেখে দৌড়ে গিয়ে হাত ধরল।",
      "নবীজি (সা.) কঠোরভাবে সতর্ক করে বলেছেন: যে ব্যক্তি আমাদের ছোটদের প্রতি স্নেহ করে না এবং বড়দের সম্মান করে না, সে আমাদের দলভুক্ত নয়।",
      "আদনানের দাদা খুশি হয়ে তার মাথায় হাত রেখে দুআ করলেন।",
      "পরিবারে ও বন্ধুমহলে বড়দের শ্রদ্ধা ও ছোটদের মায়া করাই ইসলামের সৌন্দর্য।"
    ],
    contentEn: [
      "At a family gathering, Adnan comforted his crying younger sister and then hurried to hold his grandfather's hand on the stairs.",
      "The Prophet warned: 'He is not of us who does not show mercy to our young and respect our elders.'",
      "His grandfather gently placed a hand on his head and prayed for him.",
      "Mercy for the young and honor for elders make families shine with peace."
    ],
    moralBn: "ছোটদের স্নেহ ও বড়দের শ্রদ্ধা করলে পরিবারে শান্তি ও বরকত থাকে।",
    moralEn: "Loving the young and respecting elders creates a truly blessed family.",
    ageGroup: "4-11 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী বড়দের ও ছোটদের সাথে আমাদের কেমন আচরণ করা উচিত?",
      questionEn: "How should we treat elders and younger children?",
      optionsBn: ["ছোটদের স্নেহ ও বড়দের সম্মান", "ছোটদের ধমক ও বড়দের অবহেলা", "দুজনের সাথেই রাগ", "কারো সাথে কথা না বলা"],
      optionsEn: ["Mercy to young and respect to elders", "Scold young and ignore elders", "Anger at both", "Avoid everyone"],
      correctIndex: 0,
      explanationBn: "জামে তিরমিজি (১৯১৯, সহিহ)-এ এই শিক্ষাই দেওয়া হয়েছে।",
      explanationEn: "Jami' at-Tirmidhi (1919, Sahih) teaches mercy to the young and honor for elders."
    }
  },
  {
    id: "fr-18",
    category: "friendsRelatives",
    titleBn: "বন্ধুকে মজা করেও ভয় দেখানো যাবে না",
    titleEn: "Never Frighten a Friend Even as a Joke",
    referenceBn: "সুনানে আবু দাউদ (৫০০৪, সহিহ)",
    referenceEn: "Sunan Abi Dawud (5004, Sahih)",
    summaryBn: "হঠাৎ পেছন থেকে ভয় দেখানো বা চমকে দেওয়া নবীজি (সা.) নিষেধ করেছেন।",
    summaryEn: "Startling or scaring another Muslim—even playfully—is strictly forbidden in the Sunnah.",
    contentBn: [
      "ফাহিম একদিন দরজার আড়ালে লুকিয়ে থেকে তার ছোট ভাই আর বন্ধুকে হঠাৎ জোরে 'বুউ!' বলে ভয় দেখাল। তারা খুব চমকে গিয়ে কাঁদতে শুরু করল।",
      "বাবা এসে ফাহিমকে নরম করে বললেন, 'এভাবে ভয় দেখানো কিন্তু ইসলামের আদব নয়!'",
      "নবীজি (সা.) বলেছেন: কোনো মুসলিমের জন্য অপর মুসলিমকে ভয় দেখানো বৈধ নয়।",
      "ফাহিম নিজের ভুল বুঝতে পেরে ক্ষমা চাইল এবং আর কখনো কাউকে ভয় না দেখানোর প্রতিজ্ঞা করল।"
    ],
    contentEn: [
      "Fahim hid behind a door and shouted to scare his brother and friend. They jumped in fright and nearly cried.",
      "His father gently explained that startling people is not good Islamic manners.",
      "The Prophet (peace be upon him) said: 'It is not lawful for a Muslim to frighten another Muslim.'",
      "Fahim apologized right away and promised to play safe, kind jokes instead."
    ],
    moralBn: "মজা করেও কোনো বন্ধু বা আত্মীয়কে ভয় দেখানো উচিত নয়।",
    moralEn: "Never scare a friend or sibling even as a prank.",
    ageGroup: "4-11 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী মজা করে বন্ধুকে ভয় দেখানো কি ঠিক?",
      questionEn: "Is it okay to frighten a friend as a joke?",
      optionsBn: ["না, এটি মোটেও বৈধ নয়", "হ্যাঁ, খুব ভালো কাজ", "শুধু রাতে ঠিক", "প্রতিদিন করা যায়"],
      optionsEn: ["No, it is forbidden", "Yes, very good", "Only at night", "Every day"],
      correctIndex: 0,
      explanationBn: "সুনানে আবু দাউদ (৫০০৪, সহিহ)-এ কোনো মুসলিমকে ভয় দেখানো নিষেধ করা হয়েছে।",
      explanationEn: "Sunan Abi Dawud (5004, Sahih) forbids frightening another Muslim."
    }
  },
  {
    id: "fr-19",
    category: "friendsRelatives",
    titleBn: "মজা করেও বন্ধুর জিনিস লুকিয়ে রাখা যাবে না",
    titleEn: "Do Not Take a Friend's Belongings Playfully",
    referenceBn: "সুনানে আবু দাউদ (৫০০৩, সহিহ)",
    referenceEn: "Sunan Abi Dawud (5003, Sahih)",
    summaryBn: "বন্ধুর পেন্সিল, জুতা বা টিফিন বক্স মজা করেও লুকিয়ে নেওয়া নবীজি (সা.) নিষেধ করেছেন।",
    summaryEn: "Taking a friend's item even as a joke is prohibited; return it immediately.",
    contentBn: [
      "স্কুলের মাঠে রফিক মজা করে নাবিলের জুতাজোড়া লুকিয়ে রাখল। নাবিল অনেক খুঁজে না পেয়ে মন খারাপ করে কাঁদো কাঁদো হয়ে গেল।",
      "রফিক তখন হাসতে হাসতে জুতা ফেরত দিল, কিন্তু শিক্ষক তাকে বুঝিয়ে দিলেন—নবীজি (সা.) বলেছেন: তোমাদের কেউ যেন মজা করেও বা ইচ্ছাকৃতভাবে তার ভাইয়ের জিনিস না নেয়। আর নিলে যেন সাথে সাথে ফিরিয়ে দেয়!",
      "মজা করতে গিয়ে বন্ধুকে চিন্তায় ফেলা কখনোই ভালো কাজ নয়।",
      "রফিক ক্ষমা চেয়ে বলল, 'সরি নাবিল, আর কখনো এমন করব না।'"
    ],
    contentEn: [
      "At school, Rafiq hid Nabil's shoes as a prank. Nabil grew worried and upset while searching for them.",
      "The teacher kindly reminded Rafiq of the hadith: 'None of you should take the belongings of his brother, either in jest or seriously; and if he does, let him return it.'",
      "Making a friend anxious is never true fun.",
      "Rafiq apologized warmly and returned the shoes immediately."
    ],
    moralBn: "মজা করেও অন্যের জিনিস লুকিয়ে রেখে কষ্ট দেওয়া উচিত নয়।",
    moralEn: "Never hide a friend's belongings even playfully.",
    ageGroup: "4-11 years",
    quiz: {
      questionBn: "কেউ ভুল করে বন্ধুর জিনিস নিলে কী করা উচিত?",
      questionEn: "What should someone do if they took a friend's item?",
      optionsBn: ["সাথে সাথে ফিরিয়ে দিয়ে ক্ষমা চাওয়া", "আরও লুকিয়ে রাখা", "অন্য কাউকে দিয়ে দেওয়া", "চুপ করে থাকা"],
      optionsEn: ["Return it right away and apologize", "Hide it deeper", "Give it to someone else", "Say nothing"],
      correctIndex: 0,
      explanationBn: "সুনানে আবু দাউদ (৫০০৩, সহিহ)-এ সাথে সাথে ফেরত দেওয়ার নির্দেশ এসেছে।",
      explanationEn: "Sunan Abi Dawud (5003, Sahih) commands returning the item immediately."
    }
  },
  {
    id: "fr-20",
    category: "friendsRelatives",
    titleBn: "গীবত বা পেছনে দুর্নাম করা বন্ধুর সাথে বিশ্বাসঘাতকতা",
    titleEn: "Never Backbite Behind a Friend's Back",
    referenceBn: "সহিহ মুসলিম (২৫৮৯)",
    referenceEn: "Sahih Muslim (2589)",
    summaryBn: "বন্ধুর অনুপস্থিতিতে তার এমন কথা বলা যা সে শুনলে কষ্ট পাবে—সেটিই গীবত ও মহাপাপ।",
    summaryEn: "Saying something about a brother behind his back that he would dislike is backbiting (ghibah).",
    contentBn: [
      "একদিন কয়েকজন মিলে বলছিল, 'সাকিব তো ঠিকমতো দৌড়াতেই পারে না, খুব অলস!'",
      "সেখানে থাকা তামিম বলল, 'থামো বন্ধুরা! সাকিব এখানে নেই, ওর পেছনে এমন কথা বলা তো গীবত।'",
      "সাহাবারা নবীজিকে (সা.) জিজ্ঞাসা করেছিলেন, গীবত কী? তিনি বলেছিলেন: তোমার ভাইয়ের ব্যাপারে এমন কিছু বলা, যা সে পছন্দ করবে না—এমনকি তা সত্য হলেও সেটি গীবত!",
      "সবাই লজ্জিত হয়ে কথা বদলে ফেলল এবং সাকিবের ভালো গুণগুলোর প্রশংসা করতে শুরু করল।"
    ],
    contentEn: [
      "Some kids started whispering behind Sakib's back that he was slow and clumsy.",
      "Tamim spoke up courageously, 'Stop! Sakib isn't here—talking like that behind his back is ghibah!'",
      "In Sahih Muslim, the Prophet defined backbiting as mentioning your brother in a way he dislikes—even if it is true.",
      "Everyone felt sorry and began talking about Sakib's kind heart instead."
    ],
    moralBn: "কারো অনুপস্থিতিতে তার দোষ বলা থেকে বিরত থাকো এবং বন্ধুদেরও থামাও।",
    moralEn: "Protect absent friends by refusing to backbite or listen to gossip.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "কোনো বন্ধুর অনুপস্থিতিতে তার অপছন্দনীয় সত্য কথা বলা কী?",
      questionEn: "What is it called to say something true that an absent brother dislikes?",
      optionsBn: ["গীবত (পরনিন্দা)", "প্রশংসা", "সদকা", "সুন্নাহ"],
      optionsEn: ["Backbiting (Ghibah)", "Praise", "Charity", "Sunnah"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৫৮৯)-এ গীবতের এই স্পষ্ট সংজ্ঞা এসেছে।",
      explanationEn: "Sahih Muslim (2589) defines this exact act as ghibah (backbiting)."
    }
  },
  {
    id: "fr-21",
    category: "friendsRelatives",
    titleBn: "ঝগড়ারত দুই বন্ধুকে মিলিয়ে দেওয়ার সওয়াব",
    titleEn: "Making Peace Between Two Friends",
    referenceBn: "সহিহ বুখারি (২৬৯২) ও সহিহ মুসলিম (২৬০৫)",
    referenceEn: "Sahih al-Bukhari (2692) & Sahih Muslim (2605)",
    summaryBn: "দুই বন্ধু বা আত্মীয়ের মধ্যে ঝগড়া হলে সত্যিকারের মীমাংসা করে দেওয়া বিশাল নেক কাজ।",
    summaryEn: "Reconciling two quarreling people with kind words is a noble act rewarded by Allah.",
    contentBn: [
      "খেলার নিয়ম নিয়ে আরিফ ও মাহির মধ্যে ঝগড়া বেধে গেল। কেউ কারও মুখ দেখতে চাইছিল না।",
      "তাদের কমন বন্ধু সিফাত কারো পক্ষ নিয়ে ঝগড়া বাড়াল না। সে আরিফের কাছে গিয়ে বলল, 'মাহি তো তোমাকে খুব ভালো বন্ধু ভাবে।' আবার মাহির কাছে গিয়ে বলল, 'আরিফও মন খারাপ করে আছে।'",
      "নবীজি (সা.) বলেছেন: যে ব্যক্তি মানুষের মধ্যে মীমাংসা করে দেয় এবং ভালো কথা পৌঁছে দেয়, সে মিথ্যাবাদী নয়—বরং সে মহান কল্যাণকর কাজ করে।",
      "একটু পরই আরিফ ও মাহি আবার হাত মিলিয়ে হেসে খেলতে শুরু করল!"
    ],
    contentEn: [
      "Arif and Mahi argued over game rules and stopped speaking.",
      "Their friend Sifat refused to take sides. Instead, he reminded Arif how much Mahi valued their friendship, and told Mahi how sad Arif felt.",
      "The Prophet (peace be upon him) praised peacemakers who convey goodwill to reconcile hearts.",
      "Soon Arif and Mahi shook hands and returned to playing joyfully."
    ],
    moralBn: "ঝগড়া না লাগিয়ে বরং মিষ্টি কথায় দুই বন্ধুকে মিলিয়ে দেওয়া উত্তম চরিত্র।",
    moralEn: "Be a peacemaker who brings quarreling friends back together.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "দুই বন্ধুর ঝগড়া হলে আমাদের কী করা উচিত?",
      questionEn: "What should we do when two friends argue?",
      optionsBn: ["ভালো কথা বলে দুজনকে মিলিয়ে দেওয়া", "আগুন আরও বাড়িয়ে দেওয়া", "ভিডিও করে সবাইকে দেখানো", "দুজনের পেছনেই দুর্নাম করা"],
      optionsEn: ["Speak goodwill to reconcile them", "Make the fight worse", "Record it to mock them", "Gossip about both"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (২৬৯২) ও মুসলিম (২৬০৫)-এ মানুষের মধ্যে মীমাংসার উচ্চ মর্যাদা রয়েছে।",
      explanationEn: "Sahih al-Bukhari (2692) and Muslim (2605) praise those who reconcile people."
    }
  },
  {
    id: "fr-22",
    category: "friendsRelatives",
    titleBn: "বন্ধুকে বলা: 'আমি আল্লাহর জন্য তোমাকে ভালোবাসি'",
    titleEn: "Telling a Friend You Love Them for Allah",
    referenceBn: "সুনানে আবু দাউদ (৫১২৪, সহিহ)",
    referenceEn: "Sunan Abi Dawud (5124, Sahih)",
    summaryBn: "ভালো কোনো বন্ধুকে আল্লাহর জন্য ভালোবাসলে তাকে মুখ ফুটে জানিয়ে দেওয়া সুন্নাহ।",
    summaryEn: "If you truly love your brother for Allah's sake, let him know!",
    contentBn: [
      "একদিন এক ব্যক্তি নবীজির (সা.) পাশে বসা ছিলেন। আরেকজন সাহাবি সেখান দিয়ে গেলেন। লোকটি বললেন, 'হে আল্লাহর রাসুল, আমি এই ব্যক্তিকে ভালোবাসি!'",
      "নবীজি (সা.) জিজ্ঞাসা করলেন, 'তুমি কি তাঁকে জানিয়েছ?' তিনি বললেন, 'না।' নবীজি বললেন, 'যাও, তাঁকে জানিয়ে দাও!'",
      "লোকটি দৌড়ে গিয়ে বললেন: 'ইন্নি উহিব্বুকা ফিল্লাহ'—আমি আল্লাহর জন্য তোমাকে ভালোবাসি। উত্তরে তিনি বললেন: 'আহাব্বাকাল্লাজি আহবাবতানি লাহু'—যাঁর জন্য তুমি আমাকে ভালোবেসেছ, তিনিও তোমাকে ভালোবাসুন!",
      "কী সুন্দর, পবিত্র একটি বন্ধুত্বের দুআ!"
    ],
    contentEn: [
      "A man sat with the Prophet (peace be upon him) and mentioned that he loved a passing companion for Allah's sake.",
      "The Prophet asked, 'Have you told him?' When the man said no, the Prophet said, 'Go and tell him!'",
      "The man hurried over and said, 'Inni uhibbuka fillah—I love you for the sake of Allah!' His brother replied, 'May the One for whose sake you love me love you too!'",
      "What a warm and blessed Sunnah greeting for true friends."
    ],
    moralBn: "সৎ বন্ধুকে আল্লাহর জন্য ভালোবাসলে তা সুন্দরভাবে জানিয়ে দেওয়া সুন্নাহ।",
    moralEn: "Telling a righteous friend you love them for Allah deepens the bond.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "কেউ 'আমি আল্লাহর জন্য তোমাকে ভালোবাসি' বললে উত্তরে কী বলা সুন্নাহ?",
      questionEn: "What is the Sunnah reply when someone says 'I love you for Allah'?",
      optionsBn: ["যাঁর জন্য ভালোবাসো তিনিও তোমাকে ভালোবাসুন", "আমার সময় নেই", "কেন বললে?", "চুপ করে থাকা"],
      optionsEn: ["May He for whose sake you love me love you", "I have no time", "Why say that?", "Stay silent"],
      correctIndex: 0,
      explanationBn: "সুনানে আবু দাউদ (৫১২৪, সহিহ)-এ এই সুন্দর উত্তরটি শেখানো হয়েছে।",
      explanationEn: "Sunan Abi Dawud (5124, Sahih) records this exact beautiful reply."
    }
  },
  {
    id: "fr-23",
    category: "friendsRelatives",
    titleBn: "বন্ধুর ভুল ক্ষমা করলে আল্লাহ সম্মান বাড়িয়ে দেন",
    titleEn: "Forgiving Others Raises Your Honor",
    referenceBn: "সহিহ মুসলিম (২৫৮৮)",
    referenceEn: "Sahih Muslim (2588)",
    summaryBn: "ক্ষমা করে দিলে কেউ ছোট হয় না; বরং আল্লাহ তার সম্মান আরও উঁচু করে দেন।",
    summaryEn: "Forgiveness never lowers a person—Allah only increases the forgiver in honor.",
    contentBn: [
      "মাযিনের প্রিয় গল্পের বইয়ের একটা পাতা ভুল করে তার বন্ধু আদিলের হাতে ছিঁড়ে গেল। আদিল খুব ভয় পেয়ে ক্ষমা চাইল।",
      "অন্য বন্ধুরা বলল, 'তুমি ওকে ছাড়বে না, বকা দাও!' কিন্তু মাযিন শান্ত হয়ে বলল, 'আরে ব্যাপার না, ভুল হয়ে গেছে। আমি টেপ লাগিয়ে নেব।'",
      "নবীজি (সা.) বলেছেন: ক্ষমা করে দেওয়ার কারণে আল্লাহ বান্দার সম্মান কেবল বাড়িয়েই দেন!",
      "রাগ ধরে রাখার চেয়ে ক্ষমা করে দেওয়া অনেক সাহসী ও সুন্দর কাজ।"
    ],
    contentEn: [
      "Adil accidentally tore a page of Mazin's favorite storybook and apologized nervously.",
      "Other kids urged Mazin to scold him, but Mazin smiled calmly, 'It's okay—it was an accident. I'll tape it right up.'",
      "The Prophet assured us: 'Allah only increases a servant in honor through forgiveness.'",
      "Forgiving freely takes greater strength than holding a grudge."
    ],
    moralBn: "ক্ষমা করলে কেউ ছোট হয় না, বরং আল্লাহর কাছে তার মর্যাদা বাড়ে।",
    moralEn: "Forgiveness makes a person stronger and raises their honor with Allah.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী ক্ষমা করে দিলে আল্লাহ বান্দার কী বাড়িয়ে দেন?",
      questionEn: "What does Allah increase when a person forgives?",
      optionsBn: ["তার সম্মান ও মর্যাদা", "তার দুর্বলতা", "তার ক্ষতি", "তার রাগ"],
      optionsEn: ["His honor and dignity", "His weakness", "His loss", "His anger"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৫৮৮)-এ বলা হয়েছে ক্ষমা করলে আল্লাহ সম্মান বৃদ্ধি করেন।",
      explanationEn: "Sahih Muslim (2588) promises honor for those who forgive."
    }
  },
  {
    id: "fr-24",
    category: "friendsRelatives",
    titleBn: "নম্র আচরণ যেকোনো সম্পর্ককে সুন্দর করে",
    titleEn: "Gentleness Beautifies Every Relationship",
    referenceBn: "সহিহ মুসলিম (২৫৯৪)",
    referenceEn: "Sahih Muslim (2594)",
    summaryBn: "কঠোরতা নয়, নম্রতা ও মমতা থাকলেই বন্ধু ও আত্মীয়দের সাথে সম্পর্ক মধুর হয়।",
    summaryEn: "Whenever gentleness is found in a matter, it beautifies it; without it, things turn harsh.",
    contentBn: [
      "ছোট ভাই যখন কাজ করতে গিয়ে দুধের গ্লাস ফেলে দিল, তখন বড় আপু চিৎকার না করে শান্তভাবে বলল, 'কোনো ব্যাপার না, চলো আমরা একসাথে মুছে ফেলি।'",
      "নবীজি (সা.) বলেছেন: যে জিনিসের মধ্যে নম্রতা থাকে, তা সেটি সৌন্দর্যমণ্ডিত করে; আর যেখান থেকে নম্রতা উঠে যায়, তা ত্রুটিপূর্ণ ও অসুন্দর হয়ে পড়ে।",
      "ছোট ভাই তখন আপুর কথা আরও মনোযোগ দিয়ে শুনতে লাগল।",
      "নরম কণ্ঠস্বর ও কোমল আচরণ সবার হৃদয় জয় করে।"
    ],
    contentEn: [
      "When a little brother spilled his milk cup, his older sister stayed calm and said, 'No worries, let's wipe it together.'",
      "The Prophet (peace be upon him) said: 'Gentleness is not found in anything except that it beautifies it, and it is not removed from anything except that it mars it.'",
      "Because of her gentleness, her brother happily listened and learned to be careful.",
      "Soft speech and kind patience win every heart."
    ],
    moralBn: "রাগ ও কর্কশ কণ্ঠ বাদ দিয়ে নম্র আচরণ করাই প্রিয় নবীজির (সা.) শিক্ষা।",
    moralEn: "Gentleness makes every friendship and home shine with beauty.",
    ageGroup: "4-11 years",
    quiz: {
      questionBn: "কোন জিনিস যেকোনো কাজ ও সম্পর্ককে সুন্দর করে তোলে?",
      questionEn: "What beautifies everything it is placed in?",
      optionsBn: ["নম্রতা ও কোমল আচরণ", "চিৎকার করা", "রাগ দেখানো", "অহংকার"],
      optionsEn: ["Gentleness and softness", "Shouting", "Showing anger", "Arrogance"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৫৯৪)-এ নম্রতার এই অসাধারণ গুণের কথা বলা হয়েছে।",
      explanationEn: "Sahih Muslim (2594) teaches that gentleness beautifies everything."
    }
  },
  {
    id: "fr-25",
    category: "friendsRelatives",
    titleBn: "রাস্তা থেকে কষ্টদায়ক জিনিস সরানো",
    titleEn: "Removing Harm From the Path",
    referenceBn: "সহিহ মুসলিম (১৯১৪)",
    referenceEn: "Sahih Muslim (1914)",
    summaryBn: "বন্ধু বা আত্মীয়দের চলার পথে থাকা কাঁটা বা পাথর সরিয়ে দিলে আল্লাহ খুশি হন ও গুনাহ মাফ করেন।",
    summaryEn: "A man removed a thorny branch from the road so others wouldn't be hurt, and Allah thanked and forgave him.",
    contentBn: [
      "খেলার মাঠের পাশে একটি ভাঙা ডাল ও কয়েকটি ইটের টুকরো পড়ে ছিল। বন্ধুদের পায়ে লেগে ব্যথা পেতে পারে ভেবে সায়েম সব সরিয়ে একপাশে রাখল।",
      "সহিহ মুসলিমে বর্ণিত আছে: এক ব্যক্তি রাস্তা দিয়ে যাওয়ার সময় একটি কাঁটাযুক্ত ডাল দেখে ভাবলেন—এটি সরিয়ে দিই যাতে মুসলমানদের কষ্ট না হয়। আল্লাহ তাঁর এই ছোট্ট কাজটিতে এত খুশি হলেন যে তাঁকে ক্ষমা করে জান্নাত দান করলেন!",
      "আমাদের আশেপাশে বন্ধু, প্রতিবেশী ও আত্মীয়দের যেন কোনো কষ্ট না হয়—সে খেয়াল রাখাও অনেক বড় ইবাদত।"
    ],
    contentEn: [
      "Sayem saw a thorny branch and loose bricks beside the playground. Thinking his friends might trip, he moved them neatly to the side.",
      "Sahih Muslim tells of a man who removed a thorny branch from a road so Muslims wouldn't be harmed; Allah appreciated it and forgave him!",
      "Looking out for the comfort and safety of friends and neighbors is a beloved act of worship."
    ],
    moralBn: "অন্যের কষ্ট দূর করার ছোট কাজও আল্লাহর কাছে বিশাল পুরস্কারের কারণ।",
    moralEn: "Even small acts that keep others safe are richly rewarded by Allah.",
    ageGroup: "4-11 years",
    quiz: {
      questionBn: "রাস্তা থেকে কাঁটাযুক্ত ডাল সরানোর কারণে আল্লাহ লোকটিকে কী করেছিলেন?",
      questionEn: "What did Allah do for the man who removed the thorny branch?",
      optionsBn: ["তাঁর প্রশংসা করে ক্ষমা করে দিলেন", "কিছুই করলেন না", "বকা দিলেন", "ভুলে গেলেন"],
      optionsEn: ["Appreciated him and forgave him", "Did nothing", "Scolded him", "Forgot"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (১৯১৪)-এ এই চমৎকার হাদিসটি বর্ণিত হয়েছে।",
      explanationEn: "Sahih Muslim (1914) tells how Allah appreciated and forgave him."
    }
  },
  {
    id: "fr-26",
    category: "friendsRelatives",
    titleBn: "কানকথা বা চোগলখুরি বন্ধুত্ব ভেঙে দেয়",
    titleEn: "Never Carry Tales to Break Friendships",
    referenceBn: "সহিহ বুখারি (৬০৫৬) ও সহিহ মুসলিম (১০৫)",
    referenceEn: "Sahih al-Bukhari (6056) & Sahih Muslim (105)",
    summaryBn: "একের কথা অন্যের কাছে লাগিয়ে ঝগড়া সৃষ্টি করা জান্নাতে যাওয়ার পথ বন্ধ করে দেয়।",
    summaryEn: "Carrying tales between friends to stir trouble is strictly forbidden.",
    contentBn: [
      "জারিফ একদিন এসে রাফসানকে বলল, 'জানো, গতকাল হাসান তোমার সম্পর্কে এটা বলেছে!' এতে রাফসান ও হাসানের ভালো বন্ধুত্ব ভেঙে যাওয়ার উপক্রম হলো।",
      "নবীজি (সা.) কঠোরভাবে সতর্ক করেছেন: চোগলখোর (যে ঝগড়া লাগাতে একের কথা অন্যকে লাগায়) জান্নাতে প্রবেশ করবে না!",
      "বন্ধুত্ব ও আত্মীয়তাকে বাঁচাতে হলে আমরা কখনো কারো বিরুদ্ধে কানকথা বলব না এবং কেউ লাগাতে এলে তাকে থামিয়ে দেব।"
    ],
    contentEn: [
      "Zarif ran to tell Rafsan something hurtful Hasan had supposedly said, nearly ruining their close friendship.",
      "The Prophet (peace be upon him) warned strictly: 'The tale-carrier (nammam) will not enter Paradise.'",
      "To protect friendships and families, never spread gossip to spark fights, and stop anyone who tries."
    ],
    moralBn: "চোগলখুরি বা কানকথা না লাগিয়ে বরং ভালোবাসার কথা ছড়িয়ে দাও।",
    moralEn: "Never stir conflict by carrying tales between people.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "ঝগড়া লাগাতে একের কথা অন্যকে লাগানোকে কী বলে?",
      questionEn: "What is it called to carry tales to create fights?",
      optionsBn: ["চোগলখুরি (নামিমা)", "সততা", "উপদেশ", "ভালোবাসা"],
      optionsEn: ["Tale-carrying (Namimah)", "Honesty", "Good advice", "Love"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৬০৫৬) ও মুসলিম (১০৫)-এ চোগলখুরিকে কঠোরভাবে নিষেধ করা হয়েছে।",
      explanationEn: "Sahih al-Bukhari (6056) and Muslim (105) strongly warn against namimah."
    }
  },
  {
    id: "fr-27",
    category: "friendsRelatives",
    titleBn: "খাবার ভাগ করে খাওয়ার বরকত",
    titleEn: "Blessing in Sharing Food With Friends",
    referenceBn: "সহিহ মুসলিম (২০৫৯)",
    referenceEn: "Sahih Muslim (2059)",
    summaryBn: "একা খাওয়ার চেয়ে বন্ধু ও আত্মীয়দের সাথে ভাগ করে খেলে খাবারে বরকত হয় ও পেট ভরে।",
    summaryEn: "Food for two is enough for three, and food for three is enough for four—sharing brings blessing.",
    contentBn: [
      "টিফিনের সময় মুসা দেখল তার বন্ধু তারিকের খাবার আনতে ভুলে গেছে। মুসা নিজের টিফিন বক্স খুলে অর্ধেকটা তারিককে দিয়ে বলল, 'বিসমিল্লাহ বলে একসাথে খাই!'",
      "সহিহ মুসলিমে নবীজি (সা.) বলেছেন: দুজনের খাবার তিনজনের জন্য যথেষ্ট, আর তিনজনের খাবার চারজনের জন্য যথেষ্ট।",
      "দেখা গেল, ভাগ করে খেয়েও দুজনেরই দারুণভাবে পেট ভরে গেল আর মনটাও খুশিতে নেচে উঠল!"
    ],
    contentEn: [
      "At lunch break, Musa noticed Tariq forgot his lunchbox. He opened his own box, divided it in half, and said, 'Bismillah, let's share!'",
      "Sahih Muslim records the Prophet saying: 'The food of two is sufficient for three, and the food of three is sufficient for four.'",
      "Both friends felt completely full and even happier than before."
    ],
    moralBn: "টিফিন ও খাবার ভাগ করে খেলে বরকত হয় এবং ভালোবাসা বাড়ে।",
    moralEn: "Sharing meals brings barakah and strengthens brotherhood.",
    ageGroup: "3-11 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী দুজনের খাবার কতজনের জন্য যথেষ্ট হয়?",
      questionEn: "According to the hadith, food for two is enough for how many?",
      optionsBn: ["তিনজনের জন্য", "একজনের জন্য", "কারো জন্য নয়", "শুধু নিজের জন্য"],
      optionsEn: ["Three people", "Only one", "Nobody", "Only oneself"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২০৫৯)-এ ভাগ করে খাওয়ার এই বরকতের কথা এসেছে।",
      explanationEn: "Sahih Muslim (2059) describes this blessing in sharing meals."
    }
  },
  {
    id: "fr-28",
    category: "friendsRelatives",
    titleBn: "বন্ধুর অনুপস্থিতিতে তার সম্মান রক্ষা করা",
    titleEn: "Defending an Absent Friend's Honor",
    referenceBn: "জামে তিরমিজি (১৯৩১, সহিহ)",
    referenceEn: "Jami' at-Tirmidhi (1931, Sahih)",
    summaryBn: "কেউ তোমার অনুপস্থিত বন্ধুর নামে খারাপ কথা বললে তার সম্মান রক্ষা করো; আল্লাহও কেয়ামতের দিন তোমাকে রক্ষা করবেন।",
    summaryEn: "Whoever defends his brother's honor when absent, Allah will protect his face from the Fire.",
    contentBn: [
      "খেলার মাঠে এক ছেলে বলছিল, 'ইমরান খুব স্বার্থপর, খেলতে জানে না!'",
      "ইমরানের বন্ধু নাঈম শান্তভাবে কিন্তু দৃঢ়ভাবে বলল, 'না ভাই, ইমরান অনেক ভালো ছেলে। ও গত সপ্তাহে আমাকে নিজের ব্যাট দিয়ে খেলতে দিয়েছে। এভাবে বলা ঠিক নয়।'",
      "নবীজি (সা.) বলেছেন: যে ব্যক্তি তার ভাইয়ের অনুপস্থিতিতে তার সম্মান রক্ষা করে, আল্লাহ কেয়ামতের দিন তার চেহারাকে জাহান্নামের আগুন থেকে রক্ষা করবেন!",
      "সত্যিকারের বন্ধু বিপদে ও অনুপস্থিতিতে সবসময় ঢাল হয়ে দাঁড়ায়।"
    ],
    contentEn: [
      "Someone at the playground called Imran selfish while Imran wasn't around.",
      "Naeem stepped in calmly, 'That isn't fair—Imran kindly shared his bat with me last week. Let's speak nicely about him.'",
      "The Prophet promised that whoever defends his brother's honor in his absence, Allah will shield his face from Hellfire on Judgment Day.",
      "True friends guard each other's dignity even when apart."
    ],
    moralBn: "অনুপস্থিত বন্ধু বা আত্মীয়ের নামে কেউ খারাপ বললে নম্রভাবে তার সম্মান রক্ষা করো।",
    moralEn: "Speak up kindly to defend a friend's good name when they are not present.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "বন্ধুর অনুপস্থিতিতে তার সম্মান রক্ষা করলে আল্লাহ কী করবেন?",
      questionEn: "What does Allah promise for defending a brother's honor?",
      optionsBn: ["জাহান্নামের আগুন থেকে রক্ষা করবেন", "অপমান করবেন", "ভুলে যাবেন", "কোনো পুরস্কার দেবেন না"],
      optionsEn: ["Protect his face from the Fire", "Humiliate him", "Forget him", "No reward"],
      correctIndex: 0,
      explanationBn: "জামে তিরমিজি (১৯৩১, সহিহ)-এ এই বিরাট প্রতিদানের কথা বর্ণিত হয়েছে।",
      explanationEn: "Jami' at-Tirmidhi (1931, Sahih) promises protection from the Fire."
    }
  },
  {
    id: "fr-29",
    category: "friendsRelatives",
    titleBn: "খালা তো মায়েরই মতো!",
    titleEn: "A Maternal Aunt Is Like a Mother",
    referenceBn: "সহিহ বুখারি (২৬৯৯) ও জামে তিরমিজি (১৯০৪, সহিহ)",
    referenceEn: "Sahih al-Bukhari (2699) & Jami' at-Tirmidhi (1904, Sahih)",
    summaryBn: "নবীজি (সা.) বলেছেন: খালা হলেন মায়ের সমতুল্য—তাই খালার সাথে ভালোবাসা ও সম্মান দেখানো উচিত।",
    summaryEn: "The Prophet (peace be upon him) declared that a maternal aunt holds the status of a mother.",
    contentBn: [
      "একবার হযরত হামজা (রা.)-এর ছোট্ট মেয়েটির লালনপালন নিয়ে আত্মীয়দের মধ্যে ভালোবাসাপূর্ণ আলোচনা হচ্ছিল—কে মেয়েটির দায়িত্ব নেবেন।",
      "নবীজি (সা.) মেয়েটির খালার হাতে তাকে তুলে দিয়ে সুন্দর একটি কথা বললেন: 'খালা হলেন মায়েরই মতো!'",
      "সেই দিন থেকে মুসলিমরা খালা, মামা, চাচা ও ফুফু—সবাইকে গভীর শ্রদ্ধা ও ভালোবাসা দেন।",
      "খালার সাথে দেখা হলে সালাম দেওয়া, সাহায্য করা ও দুআ নেওয়া অনেক বড় নেক কাজ।"
    ],
    contentEn: [
      "When deciding who would care for the young daughter of Hamzah (may Allah be pleased with him), relatives competed out of love.",
      "The Prophet (peace be upon him) placed her with her maternal aunt and said, 'The maternal aunt holds the status of a mother.'",
      "This teaches us to deeply love and respect our aunts, uncles, and extended family.",
      "Checking on and helping our aunts brings tremendous joy and reward."
    ],
    moralBn: "খালাকে মায়ের মতো সম্মান ও ভালোবাসা দেওয়া নবীজির (সা.) শিক্ষা।",
    moralEn: "Honor and cherish your maternal aunt like a mother.",
    ageGroup: "4-11 years",
    quiz: {
      questionBn: "হাদিসে নবীজি (সা.) খালাকে কার মতো বলেছেন?",
      questionEn: "Who did the Prophet say a maternal aunt is like?",
      optionsBn: ["মায়ের মতো", "প্রতিবেশীর মতো", "অপরিচিতের মতো", "বন্ধুর মতো"],
      optionsEn: ["Like a mother", "Like a neighbor", "Like a stranger", "Like a friend"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (২৬৯৯) ও তিরমিজি (১৯০৪)-এ বলা হয়েছে খালা মায়ের সমতুল্য।",
      explanationEn: "Sahih al-Bukhari (2699) states the maternal aunt is like a mother."
    }
  },
  {
    id: "fr-30",
    category: "friendsRelatives",
    titleBn: "বন্ধুদের নিয়ে ব্যঙ্গ-বিদ্রূপ বা বাজে নামে ডাকা যাবে না",
    titleEn: "Never Mock or Give Bad Nicknames",
    referenceBn: "সূরা আল-হুজুরাত (৪৯:১১)",
    referenceEn: "Surah Al-Hujurat (49:11)",
    summaryBn: "আল্লাহ কুরআনে স্পষ্টভাবে নিষেধ করেছেন বন্ধু বা আত্মীয়কে উপহাস করা এবং খারাপ নামে ডাকা।",
    summaryEn: "Allah forbids mocking one another or calling people by offensive nicknames.",
    contentBn: [
      "ক্লাসে একজন বন্ধু চশমা পরায় কয়েকজন তাকে অদ্ভুত নামে ডাকছিল। এতে তার চোখ জলে ভরে গেল।",
      "মাসুমা তাদের থামিয়ে বলল, 'তোমরা কি সূরা হুজুরাতের ১১ নম্বর আয়াত পড়োনি? আল্লাহ বলেছেন, তোমরা একে অন্যকে উপহাস করো না এবং খারাপ নামে ডেকো না!'",
      "সবারই নিজের সুন্দর নাম আছে। ভালো ও মিষ্টি নামে ডাকলে বন্ধুদের মুখে হাসি ফোটে।",
      "সেই দিন থেকে পুরো ক্লাসে কেউ আর কাউকে খারাপ নামে ডাকেনি।"
    ],
    contentEn: [
      "Some children teased a classmate with a silly nickname because of his glasses, bringing tears to his eyes.",
      "Masuma reminded them of Surah Al-Hujurat (49:11): 'Do not mock one another, nor call each other by offensive nicknames.'",
      "Every person deserves to be called by their respectful, lovely name.",
      "From that day on, the entire class stopped teasing and used kind names only."
    ],
    moralBn: "বন্ধু ও আত্মীয়কে কখনো খারাপ নামে না ডেকে সুন্দর নামে ডাকো।",
    moralEn: "Never tease or nickname friends hurtfully—use kind, respectful names.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "সূরা হুজুরাতে আল্লাহ কোন কাজটি নিষেধ করেছেন?",
      questionEn: "What does Surah Al-Hujurat (49:11) forbid?",
      optionsBn: ["উপহাস করা ও খারাপ নামে ডাকা", "সুন্দর নামে ডাকা", "সালাম দেওয়া", "সাহায্য করা"],
      optionsEn: ["Mocking and bad nicknames", "Calling nice names", "Giving salam", "Helping"],
      correctIndex: 0,
      explanationBn: "সূরা আল-হুজুরাত (৪৯:১১)-এ উপহাস ও মন্দ উপনাম দেওয়া নিষেধ করা হয়েছে।",
      explanationEn: "Surah Al-Hujurat (49:11) forbids mocking and insulting nicknames."
    }
  },
  {
    id: "fr-31",
    category: "friendsRelatives",
    titleBn: "বন্ধুর ভালো খবরে আনন্দ প্রকাশ করা",
    titleEn: "Rejoicing in a Friend's Good News",
    referenceBn: "সহিহ বুখারি (৪৪১৮)",
    referenceEn: "Sahih al-Bukhari (4418)",
    summaryBn: "কাব ইবনে মালিক (রা.)-এর তওবা কবুল হলে সাহাবিরা দৌড়ে গিয়ে তাঁকে অভিনন্দন জানিয়েছিলেন।",
    summaryEn: "When Ka'b ibn Malik's repentance was accepted, companions raced happily to give him glad tidings.",
    contentBn: [
      "যখন আল্লাহ কাব ইবনে মালিক (রা.)-এর তওবা কবুল করলেন, তখন আনন্দে একজন সাহাবি ঘোড়ায় চড়ে আর আরেকজন পাহাড়ের ওপর থেকে ডাক দিয়ে তাঁকে সুসংবাদ জানাতে দৌড়ালেন!",
      "তালহা (রা.) দৌড়ে এসে তাঁকে জড়িয়ে ধরে অভিনন্দন জানালেন—কাব (রা.) সারাজীবন সেই ভালোবাসার মুহূর্তটি ভুলতে পারেননি।",
      "আমাদের কোনো বন্ধু বা আত্মীয় ভালো রেজাল্ট করলে বা পুরস্কার পেলে প্রথমে গিয়ে মুবারকবাদ জানানোই সুন্নাহ।"
    ],
    contentEn: [
      "When Allah accepted the repentance of Ka'b ibn Malik, companions raced on horseback and shouted from the hilltop to bring him the joyful news first!",
      "Talhah ran forward and warmly embraced him to congratulate him—a moment Ka'b treasured for life.",
      "Whenever friends or relatives achieve good news, rushing to congratulate them warmly spreads true joy."
    ],
    moralBn: "বন্ধু ও আত্মীয়দের আনন্দের খবরে সবার আগে মুবারকবাদ জানানো উচিত।",
    moralEn: "Share in your friends' happiness by congratulating them sincerely.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "কাব ইবনে মালিক (রা.)-এর ভালো খবরে সাহাবিরা কী করেছিলেন?",
      questionEn: "What did the companions do upon hearing Ka'b's good news?",
      optionsBn: ["দৌড়ে গিয়ে অভিনন্দন জানিয়েছিলেন", "চুপ করে বসে ছিলেন", "হিংসা করেছিলেন", "মুখ ঘুরিয়ে নিয়েছিলেন"],
      optionsEn: ["Raced to congratulate him warmly", "Sat silently", "Felt jealous", "Turned away"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৪৪১৮)-এ সাহাবিদের এই ভালোবাসার ঘটনাটি বর্ণিত হয়েছে।",
      explanationEn: "Sahih al-Bukhari (4418) records their joyful rush to congratulate him."
    }
  },
  {
    id: "fr-32",
    category: "friendsRelatives",
    titleBn: "অসুস্থ আত্মীয়কে সান্ত্বনা দেওয়া",
    titleEn: "Comforting a Grieving or Sad Friend",
    referenceBn: "সহিহ বুখারি (১৩০৩) ও সহিহ মুসলিম (৯২৩)",
    referenceEn: "Sahih al-Bukhari (1303) & Sahih Muslim (923)",
    summaryBn: "কঠিন সময়ে শান্ত ও মমতাময়ী ভাষায় বন্ধু বা আত্মীয়কে সান্ত্বনা দেওয়া নবীজির (সা.) চরিত্র।",
    summaryEn: "Offering calm, compassionate words during sorrow follows the Prophet's own example.",
    contentBn: [
      "বন্ধুর প্রিয় দাদু ইন্তেকাল করায় সে খুব কাঁদছিল। আমরা কী বলব বুঝতে না পারলে নবীজির (সা.) সুন্দর বাক্যটি মনে রাখব।",
      "তিনি শোকাহত পরিবারকে সান্ত্বনা দিয়ে বলেছিলেন: নিশ্চয়ই যা আল্লাহ নিয়েছেন তা তাঁরই, আর যা দিয়েছেন তাও তাঁরই। সবকিছু তাঁর কাছে নির্ধারিত; তাই ধৈর্য ধরো ও সওয়াবের আশা রাখো।",
      "দুঃখের সময় পাশে বসে একটু হাত ধরা এবং আল্লাহর জন্য দুআ করাই বন্ধুত্বের সবচেয়ে বড় সান্ত্বনা।"
    ],
    contentEn: [
      "When a friend feels heartbroken after losing a loved one, gentle presence matters most.",
      "The Prophet comforted grieving hearts saying: 'Surely to Allah belongs what He took and what He gave, and everything has an appointed time; so be patient and hope for reward.'",
      "Sitting quietly beside a grieving friend and praying for them brings deep peace."
    ],
    moralBn: "দুঃখের দিনে বন্ধু ও আত্মীয়দের একা না ফেলে পাশে বসে সান্ত্বনা দেওয়া উচিত।",
    moralEn: "Comfort sad friends with gentle words, patience, and prayers.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "কোনো বন্ধু বা আত্মীয় খুব কষ্টে থাকলে আমাদের কী করা উচিত?",
      questionEn: "What should we do when a friend is grieving?",
      optionsBn: ["পাশে বসে সান্ত্বনা ও দুআ করা", "তাকে নিয়ে হাসা", "একা ছেড়ে চলে যাওয়া", "ঝগড়া করা"],
      optionsEn: ["Sit beside them with comfort and prayer", "Laugh at them", "Leave them alone", "Argue"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (১৩০৩) ও মুসলিম (৯২৩)-এ নবীজির সান্ত্বনার শিক্ষা রয়েছে।",
      explanationEn: "Sahih al-Bukhari (1303) and Muslim (923) teach compassionate comfort."
    }
  },
  {
    id: "fr-33",
    category: "friendsRelatives",
    titleBn: "বন্ধুর গোপন কথা রক্ষা করা আমানত",
    titleEn: "A Friend's Secret Is a Sacred Trust",
    referenceBn: "সুনানে আবু দাউদ (৪৮৬৮, সহিহ)",
    referenceEn: "Sunan Abi Dawud (4868, Sahih)",
    summaryBn: "কেউ বিশ্বাস করে কিছু বললে তা অন্যদের বলে দেওয়া ঠিক নয়—এটি একটি পবিত্র আমানত।",
    summaryEn: "When someone confides in you privately, their words become a trust you must guard.",
    contentBn: [
      "রাহমা তার বান্ধবী তানিয়াকে বলল, 'আমার একটু পড়ায় ভয় লাগে, কাউকে বোলো না কিন্তু!'",
      "অন্য বান্ধবীরা জিজ্ঞাসা করলেও তানিয়া বলল, 'ওটি রাহমার ব্যক্তিগত কথা, আমি বলতে পারব না।' বরং সে প্রতিদিন রাহমাকে পড়ায় সাহায্য করল।",
      "নবীজি (সা.) বলেছেন: কেউ কোনো কথা বলে চারপাশে তাকিয়ে নিলে (কেউ শুনছে কি না দেখলে), তবে সেই কথাটি একটি আমানত!",
      "আমানত রক্ষা করলে বন্ধুত্ব পাথরের মতো মজবুত হয়।"
    ],
    contentEn: [
      "Rahma whispered to her friend Tania that she felt shy about reading aloud and asked her to keep it private.",
      "Even when others asked, Tania politely guarded the secret and practiced reading together with Rahma instead.",
      "The Prophet taught: 'When a man speaks a word and glances around, it is a trust!'",
      "Keeping secrets safe makes friendships unbreakable."
    ],
    moralBn: "বন্ধুর বিশ্বাস করে বলা গোপন কথা আমানতের মতো রক্ষা করো।",
    moralEn: "Guard a friend's private words as a trusted amanah.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "কোনো বন্ধু বিশ্বাস করে কিছু বললে সেটি কী হয়ে যায়?",
      questionEn: "What does a friend's private conversation become?",
      optionsBn: ["একটি পবিত্র আমানত", "খবরের কাগজের সংবাদ", "হাসির বিষয়", "সবার কাছে বলার কথা"],
      optionsEn: ["A sacred trust (amanah)", "Public news", "A joke", "Something to broadcast"],
      correctIndex: 0,
      explanationBn: "সুনানে আবু দাউদ (৪৮৬৮, সহিহ)-এ গোপন কথাকে আমানত বলা হয়েছে।",
      explanationEn: "Sunan Abi Dawud (4868, Sahih) defines a private remark as a trust."
    }
  },
  {
    id: "fr-34",
    category: "friendsRelatives",
    titleBn: "আত্মীয় ও প্রতিবেশীর প্রতি দয়া",
    titleEn: "Kindness to Both Relatives and Neighbors",
    referenceBn: "সহিহ বুখারি (৬০১৪) ও সহিহ মুসলিম (৪৮)",
    referenceEn: "Sahih al-Bukhari (6014) & Sahih Muslim (48)",
    summaryBn: "পাশের বাসার আত্মীয় বা প্রতিবেশীকে কষ্ট না দেওয়া এবং ভালোবাসা দেখানো ঈমানের পরিচয়।",
    summaryEn: "Being kind and harmless to neighbors and nearby relatives proves true faith.",
    contentBn: [
      "ছুটির দিনে শিশুরা ঘরের সামনে জোরে গান বাজিয়ে ও চিৎকার করে খেলছিল। পাশের বাসার চাচি অসুস্থ ছিলেন।",
      "নানী ডেকে বললেন, 'বাচ্চারা, নবীজি (সা.) বলেছেন: যে ব্যক্তি আল্লাহ ও আখিরাতে বিশ্বাস করে, সে যেন তার প্রতিবেশীকে কষ্ট না দেয়!'",
      "শিশুরা তখন শান্ত হয়ে দূরে মাঠে গিয়ে খেলল এবং চাচির জন্য এক বাটি গরম স্যুপ পাঠিয়ে দিল।",
      "এতেই ইসলামের আসল সৌন্দর্য ফুটে ওঠে।"
    ],
    contentEn: [
      "During vacation, kids shouted right beside the wall of an elderly aunt's room while she was resting.",
      "Grandmother reminded them: 'Whoever believes in Allah and the Last Day should not harm his neighbor.'",
      "The children quietly moved their game to the park and sent her a warm bowl of soup.",
      "Respecting neighbors and nearby relatives fills the whole street with love."
    ],
    moralBn: "খেলা বা আনন্দের সময়েও প্রতিবেশী ও আত্মীয়দের যেন কষ্ট না হয় খেয়াল রেখো।",
    moralEn: "Never disturb or harm neighbors and relatives, even while playing.",
    ageGroup: "4-11 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী প্রকৃত মুমিন কারো ওপর কী করে না?",
      questionEn: "What does a true believer never do to a neighbor?",
      optionsBn: ["তাঁকে কষ্ট দেয় না", "সালাম দেয় না", "খাবার ভাগ করে না", "দেখা হলে হাসে না"],
      optionsEn: ["Never harms or disturbs them", "Never greets", "Never shares food", "Never smiles"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৬০১৪) ও মুসলিম (৪৮)-এ প্রতিবেশীকে কষ্ট না দেওয়ার নির্দেশ এসেছে।",
      explanationEn: "Sahih al-Bukhari (6014) and Muslim (48) command not harming neighbors."
    }
  },
  {
    id: "fr-35",
    category: "friendsRelatives",
    titleBn: "তরকারির ঝোল বাড়িয়ে হলেও ভাগ করে দেওয়া",
    titleEn: "Adding Water to Broth to Share With Neighbors",
    referenceBn: "সহিহ মুসলিম (২৬২৫)",
    referenceEn: "Sahih Muslim (2625)",
    summaryBn: "ভালো কিছু রান্না হলে অল্প হলেও প্রতিবেশী ও আত্মীয়ের ঘরে পাঠানো সুন্নাহ।",
    summaryEn: "When cooking soup, add a bit more broth so you can share a bowl with your neighbor.",
    contentBn: [
      "আমাদের ঘরে যখন মজার কিছু রান্না হয়, মা সবসময় একটি ছোট বাটিতে পাশের বাসার খালার জন্য পাঠান।",
      "একদিন তিনি বললেন, 'আবু যার (রা.)-কে নবীজি (সা.) বলেছিলেন: তুমি যখন ঝোল বা স্যুপ রান্না করো, তখন তাতে পানি একটু বাড়িয়ে দাও এবং তোমার প্রতিবেশীদের খোঁজখবর নাও!'",
      "এক বাটি খাবারের সাথে সাথে ভালোবাসা ও হৃদ্যতাও পৌঁছে যায়।"
    ],
    contentEn: [
      "Whenever something delicious cooks at home, mother sets aside a small bowl for the neighbor aunt.",
      "She shared the Prophet's advice to Abu Dharr: 'When you prepare broth, increase its water and look after your neighbors.'",
      "Along with the warm bowl travels affection and lasting goodwill."
    ],
    moralBn: "ভালো খাবার রান্না হলে অল্প হলেও বন্ধু ও প্রতিবেশীর সাথে ভাগ করে নাও।",
    moralEn: "Share even a small bowl of good food to spread warmth next door.",
    ageGroup: "4-11 years",
    quiz: {
      questionBn: "হাদিসে ঝোল রান্নার সময় পানি একটু বাড়াতে বলা হয়েছে কেন?",
      questionEn: "Why did the Prophet advise adding extra water to broth?",
      optionsBn: ["প্রতিবেশী ও আত্মীয়দের ভাগ দেওয়ার জন্য", "খাবার ফেলার জন্য", "বেশি লবণ দেওয়ার জন্য", "স্বাদ কমানোর জন্য"],
      optionsEn: ["To share a portion with neighbors", "To waste food", "To add extra salt", "To lessen flavor"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৬২৫)-এ প্রতিবেশীদের খোঁজখবর নিয়ে ভাগ দেওয়ার কথা বলা হয়েছে।",
      explanationEn: "Sahih Muslim (2625) encourages sharing generously with neighbors."
    }
  },
  {
    id: "fr-36",
    category: "friendsRelatives",
    titleBn: "অন্যের মুখ থেকে ছোট্ট প্রশংসা ও ধন্যবাদ জানানো",
    titleEn: "Thanking People Means Thanking Allah",
    referenceBn: "জামে তিরমিজি (১৯৫৪, সহিহ) ও আবু দাউদ (৪৮১১, সহিহ)",
    referenceEn: "Jami' at-Tirmidhi (1954, Sahih) & Abi Dawud (4811, Sahih)",
    summaryBn: "যে ব্যক্তি বন্ধু বা আত্মীয়ের উপকারের জন্য কৃতজ্ঞতা জানায় না, সে আল্লাহরও প্রকৃত শুকরিয়া আদায় করে না।",
    summaryEn: "Whoever does not thank people for their kindness has not truly thanked Allah.",
    contentBn: [
      "মামা যখন বাজার থেকে ছোট্ট মারিয়ার জন্য তার পছন্দের কমলালেবু আনলেন, মারিয়া দৌড়ে গিয়ে বলল: 'জাযাকাল্লাহু খাইরান মামা! অনেক ধন্যবাদ!'",
      "নবীজি (সা.) বলেছেন: যে ব্যক্তি মানুষের প্রতি কৃতজ্ঞতা প্রকাশ করে না, সে আল্লাহর প্রতিও কৃতজ্ঞতা প্রকাশ করে না।",
      "একটি ছোট্ট 'জাযাকাল্লাহু খাইরান' বললেই উপকারকারী বন্ধুর মুখে আনন্দ ছড়িয়ে পড়ে।"
    ],
    contentEn: [
      "When Uncle brought sweet oranges from the market, Maria beamed and said, 'Jazakallahu Khairan, Uncle!'",
      "The Prophet taught: 'He who does not thank people does not thank Allah.'",
      "A sincere 'Jazakallahu Khairan' brings joy to every helpful heart."
    ],
    moralBn: "ছোট্ট উপকার করলেও বন্ধু ও আত্মীয়দের 'জাযাকাল্লাহু খাইরান' বলো।",
    moralEn: "Always thank friends and relatives warmly with Jazakallahu Khairan.",
    ageGroup: "3-10 years",
    quiz: {
      questionBn: "কোনো বন্ধু বা আত্মীয় উপকার করলে কী বলা সবচেয়ে সুন্দর?",
      questionEn: "What is the best thing to say when a friend helps us?",
      optionsBn: ["জাযাকাল্লাহু খাইরান / ধন্যবাদ", "কিছুই না", "আরও দাও", "ভালো হয়নি"],
      optionsEn: ["Jazakallahu Khairan / Thank you", "Nothing", "Give me more", "Not good"],
      correctIndex: 0,
      explanationBn: "তিরমিজি (১৯৫৪, সহিহ) অনুযায়ী মানুষের প্রতি কৃতজ্ঞতা আল্লাহর শুকরিয়ারই অংশ।",
      explanationEn: "Tirmidhi (1954, Sahih) links thanking people directly to thanking Allah."
    }
  },
  {
    id: "fr-37",
    category: "friendsRelatives",
    titleBn: "প্রিয়জনদের মাঝে সালাম ছড়িয়ে দেওয়া",
    titleEn: "Spreading Salam Spreads True Love",
    referenceBn: "সহিহ মুসলিম (৫৪)",
    referenceEn: "Sahih Muslim (54)",
    summaryBn: "ভালোবাসা বাড়ানোর সবচেয়ে সহজ ও নবীজির শেখানো উপায় হলো একে অপরকে বেশি করে সালাম দেওয়া।",
    summaryEn: "The Prophet taught us to spread salam so that love grows between our hearts.",
    contentBn: [
      "নবীজি (সা.) সাহাবিদের প্রশ্ন করলেন: আমি কি তোমাদের এমন একটি কাজের কথা বলব, যা করলে তোমাদের মধ্যে ভালোবাসা সৃষ্টি হবে? তোমরা নিজেদের মধ্যে সালামের প্রসার ঘটাও!",
      "সকালে ঘুম থেকে উঠে মা-বাবাকে, স্কুলে বন্ধুদের, আর ফোনে আত্মীয়দের—প্রথমেই পূর্ণ সালাম 'আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ' দাও।",
      "এতে শান্তি, নিরাপত্তা ও গভীর ভালোবাসা চারপাশে ছড়িয়ে পড়বে।"
    ],
    contentEn: [
      "The Prophet asked his companions: 'Shall I tell you of something which, if you do it, will make you love one another? Spread salam among yourselves!'",
      "Greet parents in the morning, friends at school, and relatives on the phone with full salam.",
      "Every greeting carries a prayer for peace and grows love between hearts."
    ],
    moralBn: "বেশি বেশি সালাম দিলে বন্ধু ও আত্মীয়দের মাঝে ভালোবাসা ও শান্তি বাড়ে।",
    moralEn: "Spreading salam fills homes and friendships with peace and love.",
    ageGroup: "3-10 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী পরস্পরের মাঝে ভালোবাসা বাড়ানোর সহজ উপায় কী?",
      questionEn: "According to Sahih Muslim (54), how do we spread love among ourselves?",
      optionsBn: ["বেশি বেশি সালাম দেওয়া", "একে অন্যকে এড়িয়ে চলা", "তর্ক করা", "চুপ থাকা"],
      optionsEn: ["Spreading salam warmly", "Avoiding each other", "Arguing", "Staying silent"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (৫৪)-এ ভালোবাসা বৃদ্ধির উপায় হিসেবে সালাম ছড়াতে বলা হয়েছে।",
      explanationEn: "Sahih Muslim (54) commands spreading salam to cultivate love."
    }
  },
  {
    id: "fr-38",
    category: "friendsRelatives",
    titleBn: "আল্লাহর জন্য ভালোবাসার ছায়া আরশের নিচে",
    titleEn: "Two Friends Shaded Under Allah's Throne",
    referenceBn: "সহিহ বুখারি (৬৬০) ও সহিহ মুসলিম (১০৩১)",
    referenceEn: "Sahih al-Bukhari (660) & Sahih Muslim (1031)",
    summaryBn: "যে দুই বন্ধু কেবল আল্লাহর জন্য ভালোবাসে, একসাথে মিলিত হয় ও বিদায় নেয়—কেয়ামতের দিন তারা আরশের ছায়ায় থাকবে।",
    summaryEn: "Two friends who love each other, meet, and part solely for Allah will enjoy Allah's shade on Judgment Day.",
    contentBn: [
      "কেয়ামতের দিন যখন আর কোনো ছায়া থাকবে না, তখন আল্লাহ সাত শ্রেণির মানুষকে তাঁর আরশের শীতল ছায়ায় আশ্রয় দেবেন।",
      "তাদের মধ্যে একদল হলো সেই দুই বন্ধু, যারা কোনো দুনিয়াবি স্বার্থ ছাড়া কেবল আল্লাহর সন্তুষ্টির জন্য পরস্পরকে ভালোবেসেছে, সেই ভালোবাসাতেই একসাথে বসেছে এবং বিদায় নিয়েছে!",
      "তাই বন্ধুত্ব মানে শুধু খেলাধুলা নয়—একসাথে নামাজ পড়া, ভালো কাজ করা ও জান্নাতের পথে চলা।"
    ],
    contentEn: [
      "On Judgment Day, when there is no shade except Allah's, seven groups will be sheltered under His majestic shade.",
      "Among them are two people who love each other solely for Allah—meeting upon that love and parting upon it.",
      "True friendship encourages prayer, kindness, and walking together toward Paradise."
    ],
    moralBn: "আল্লাহর সন্তুষ্টির জন্য সৎ বন্ধুত্ব করলে কেয়ামতে আরশের ছায়া পাওয়া যায়।",
    moralEn: "Pure friendship for Allah earns shade on the Day of Judgment.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "কেয়ামতের দিন আরশের ছায়ায় থাকবে এমন দুই বন্ধুর বৈশিষ্ট্য কী?",
      questionEn: "Which two friends earn Allah's shade on Judgment Day?",
      optionsBn: ["যারা কেবল আল্লাহর জন্য ভালোবাসে", "যারা শুধু দুষ্টুমি করে", "যারা ঝগড়া করে", "যারা মিথ্যা বলে"],
      optionsEn: ["Those who love purely for Allah", "Those who cause mischief", "Those who fight", "Those who lie"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৬৬০) ও মুসলিম (১০৩১)-এ এই মহান মর্যাদার কথা বর্ণিত হয়েছে।",
      explanationEn: "Sahih al-Bukhari (660) and Muslim (1031) promise shade to such friends."
    }
  },
  {
    id: "fr-39",
    category: "friendsRelatives",
    titleBn: "পরিবারের মধ্যে হাসিমুখে থাকা ও স্ত্রী-সন্তান-আত্মীয়দের সম্মান",
    titleEn: "Being the Best to Your Own Family",
    referenceBn: "জামে তিরমিজি (৩৮৯৫, সহিহ)",
    referenceEn: "Jami' at-Tirmidhi (3895, Sahih)",
    summaryBn: "বাইরের বন্ধুদের মতো নিজের ঘরের মানুষ ও আত্মীয়দের সাথেও সবচেয়ে সুন্দর আচরণ করাই প্রকৃত ভালো মানুষ হওয়ার লক্ষণ।",
    summaryEn: "The best among believers are those who treat their own family members with the utmost kindness.",
    contentBn: [
      "অনেকে বাইরের বন্ধুদের সাথে খুব হেসে কথা বলে, কিন্তু বাসায় ভাই-বোন বা চাচাতো ভাইদের সাথে খিটখিটে আচরণ করে।",
      "নবীজি (সা.) আমাদের সুন্দর ভারসাম্য শিখিয়ে বলেছেন: তোমাদের মধ্যে সেই ব্যক্তিই সর্বোত্তম, যে তার পরিবারের কাছে উত্তম!",
      "তাই বন্ধুদের সাথে যেমন সুন্দর হাসিমুখে মিশব, ঘরের মানুষ ও আত্মীয়দের সাথে আরও বেশি নম্র ও ভালোবাসাপূর্ণ ব্যবহার করব।"
    ],
    contentEn: [
      "Sometimes kids act very polite with school friends, yet speak impatiently with siblings at home.",
      "The Prophet taught a golden rule: 'The best of you are those who are best to their families!'",
      "We should save our warmest smiles and softest manners for our own family first."
    ],
    moralBn: "বাইরের মানুষের মতো নিজের পরিবার ও আত্মীয়দের সাথেও সবচেয়ে ভালো আচরণ করো।",
    moralEn: "Show your very best manners to your own family members first.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী তোমাদের মধ্যে সর্বোত্তম ব্যক্তি কে?",
      questionEn: "Who is described as the best among you in this hadith?",
      optionsBn: ["যে তার পরিবারের কাছে উত্তম", "যে শুধু বাইরে হাসে", "যে ভাই-বোনের সাথে ঝগড়া করে", "যে কাউকে সাহায্য করে না"],
      optionsEn: ["The one best to his family", "One who smiles only outside", "One who fights siblings", "One who helps nobody"],
      correctIndex: 0,
      explanationBn: "জামে তিরমিজি (৩৮৯৫, সহিহ)-এ পরিবারের কাছে উত্তম হওয়াকেই শ্রেষ্ঠত্ব বলা হয়েছে।",
      explanationEn: "Jami' at-Tirmidhi (3895, Sahih) states excellence starts with kindness to family."
    }
  },
  {
    id: "fr-40",
    category: "friendsRelatives",
    titleBn: "আত্মীয়তার নাম এসেছে আল্লাহর 'রাহমান' নাম থেকে",
    titleEn: "Kinship Takes Its Name From Ar-Rahman",
    referenceBn: "সহিহ বুখারি (৫৯৮৮) ও জামে তিরমিজি (১৯০৭, সহিহ)",
    referenceEn: "Sahih al-Bukhari (5988) & Jami' at-Tirmidhi (1907, Sahih)",
    summaryBn: "আল্লাহ নিজে বলেছেন: যে আত্মীয়তার সম্পর্ক জুড়ে রাখবে, আমিও তার সাথে সম্পর্ক রাখব।",
    summaryEn: "Allah says regarding kinship (Rahm): Whoever upholds it, I will uphold him.",
    contentBn: [
      "হাদিসে কুদসিতে নবীজি (সা.) আমাদের জানিয়েছেন যে আল্লাহ বলেছেন: 'আমি আর-রাহমান (পরম দয়ালু), আর আমি রাহিম (আত্মীয়তা) সৃষ্টি করে আমার নাম থেকেই তার নাম রেখেছি!'",
      "এরপর আল্লাহ ঘোষণা করেছেন: যে ব্যক্তি আত্মীয়তার সম্পর্ক বজায় রাখবে, আমিও তার সাথে সম্পর্ক বজায় রাখব; আর যে তা ছিন্ন করবে, আমিও তার সাথে সম্পর্ক ছিন্ন করব।",
      "তাই দাদু-নানু, চাচা-চাচি, মামা-মামি, খালা-ফুফু ও ভাই-বোনদের ভালোবাসা আসলে আল্লাহর রহমত পাওয়ার এক অসাধারণ দরজা!"
    ],
    contentEn: [
      "The Prophet shared that Allah said: 'I am Ar-Rahman (the Most Merciful), and I created kinship (Rahm), deriving its name from My Name.'",
      "Allah added: 'Whoever connects it, I will stay connected with him; and whoever cuts it off, I will cut him off.'",
      "Cherishing our entire extended family opens the doors of Allah's special mercy."
    ],
    moralBn: "আত্মীয়তার সম্পর্ক রক্ষা করলে আল্লাহ নিজেই তাঁর রহমতে আমাদের জড়িয়ে রাখেন।",
    moralEn: "Upholding family bonds keeps us closely connected to Allah's mercy.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "হাদিসে কুদসিতে 'রাহিম' (আত্মীয়তা) শব্দটি আল্লাহর কোন নাম থেকে নেওয়া হয়েছে?",
      questionEn: "Which Name of Allah is kinship (Rahm) derived from?",
      optionsBn: ["আর-রাহমান (পরম দয়ালু)", "আল-কাহহার", "আল-মুতাকাব্বির", "কোনোটিই নয়"],
      optionsEn: ["Ar-Rahman (The Most Merciful)", "Al-Qahhar", "Al-Mutakabbir", "None"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৫৯৮৮) ও তিরমিজি (১৯০৭)-এ বলা হয়েছে 'রাহিম' নামটি 'আর-রাহমান' থেকে এসেছে।",
      explanationEn: "Sahih al-Bukhari (5988) confirms Rahm is derived from Ar-Rahman."
    }
  }
];
