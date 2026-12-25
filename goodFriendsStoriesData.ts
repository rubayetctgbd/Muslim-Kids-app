// 100% Authentic Sahih Hadith & Quran stories and lessons on choosing righteous friends (কাকে বন্ধু বানাব)
// Strictly cited from Sahih al-Bukhari, Sahih Muslim, Sahih-graded Sunan reports, and Al-Quran.

export interface GoodFriendStoryItem {
  id: string;
  category: 'goodFriends';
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

export const GOOD_FRIENDS_STORIES: GoodFriendStoryItem[] = [
  {
    id: "gf-1",
    category: "goodFriends",
    titleBn: "আতর বিক্রেতা ও কামারের হাপরের উপমা",
    titleEn: "The Perfume Seller and the Blacksmith",
    referenceBn: "সহিহ বুখারি (২১০১) ও সহিহ মুসলিম (২৬২৮)",
    referenceEn: "Sahih al-Bukhari (2101) & Sahih Muslim (2628)",
    summaryBn: "সৎ বন্ধু আতর বিক্রেতার মতো—তার কাছে বসলে সুগন্ধ পাবেই; আর অসৎ বন্ধু কামারের হাপরের মতো—ধোঁয়া ও আগুনের ফুলকি গায়ে লাগবেই।",
    summaryEn: "A good friend is like a musk seller whose scent refreshes you; a bad friend is like a blacksmith whose smoke harms you.",
    contentBn: [
      "নবীজি (সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম) বন্ধু চেনার জন্য পৃথিবীর সবচেয়ে সুন্দর একটি উদাহরণ দিয়েছেন।",
      "তিনি বলেছেন: সৎ বন্ধু হলো আতর বিক্রেতার মতো! তার পাশে বসলে সে তোমাকে একটু আতর উপহার দেবে, অথবা তুমি তার কাছ থেকে কিনবে, আর কিছুই না হলেও অন্তত মিষ্টি সুবাস তো তোমার গায়ে লাগবেই!",
      "আর অসৎ বন্ধু হলো কামারের হাপরের মতো—যেখানে আগুনের ফুলকি ও কালো ধোঁয়া উড়ে। তার কাছে বসলে হয় তোমার কাপড় পুড়ে যাবে, না হয় অন্তত দুর্গন্ধময় ধোঁয়া তোমাকে ঘিরে ধরবে!",
      "তাই এমন বন্ধু বেছে নাও, যার পাশে বসলে তোমার মন ঈমান ও ভালো কাজের সুবাসে ভরে যায়।"
    ],
    contentEn: [
      "The Prophet (peace be upon him) gave the clearest example in the world for choosing friends.",
      "A righteous companion is like a seller of musk: he may give you some perfume, or you may buy some, or at the very least you leave smelling something sweet!",
      "A bad companion is like a blacksmith's bellows: sparks may burn your clothes, or at the very least you leave smelling harsh smoke.",
      "Choose friends whose company leaves your heart smelling like faith, kindness, and good deeds."
    ],
    moralBn: "আতর বিক্রেতার মতো সৎ ও ভদ্র বন্ধু বেছে নাও; খারাপ সঙ্গ থেকে দূরে থাকো।",
    moralEn: "Keep company with righteous friends who spread fragrance, not harmful habits.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "হাদিসে সৎ বন্ধুর তুলনা কার সাথে করা হয়েছে?",
      questionEn: "Who is a good friend compared to in this famous hadith?",
      optionsBn: ["আতর বিক্রেতার সাথে", "কামারের হাপরের সাথে", "ধোঁয়ার সাথে", "পাথরের সাথে"],
      optionsEn: ["A perfume (musk) seller", "A blacksmith's bellows", "Black smoke", "A stone"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (২১০১) ও মুসলিম (২৬২৮)-এ সৎ বন্ধুকে আতর বিক্রেতার সাথে তুলনা করা হয়েছে।",
      explanationEn: "Sahih al-Bukhari (2101) and Muslim (2628) compare a righteous friend to a musk seller."
    }
  },
  {
    id: "gf-2",
    category: "goodFriends",
    titleBn: "মানুষ তার বন্ধুর আদর্শ ও দ্বীনের ওপরই থাকে",
    titleEn: "A Person Follows the Religion of Their Close Friend",
    referenceBn: "সুনানে আবু দাউদ (৪৮৩৩) ও জামে তিরমিজি (২৩৭৮, সহিহ)",
    referenceEn: "Sunan Abi Dawud (4833) & Jami' at-Tirmidhi (2378, Sahih)",
    summaryBn: "আমরা যার সাথে প্রতিদিন মিশি, অজান্তেই তার অভ্যাস, ভাষা ও চরিত্র আমাদের মধ্যে ঢুকে পড়ে।",
    summaryEn: "A person adopts the habits and way of his close friend, so look carefully at whom you befriend.",
    contentBn: [
      "সাদিক আগে খুব সুন্দর করে কথা বলত এবং সময়মতো নামাজ পড়ত। কিন্তু নতুন ক্লাসে দুষ্টু কিছু ছেলের সাথে বেশি মিশতে গিয়ে সেও খারাপ শব্দ ব্যবহার করতে শুরু করল!",
      "বাবা তাকে ডেকে একটি অমূল্য হাদিস শোনালেন: 'মানুষ তার ঘনিষ্ঠ বন্ধুর দ্বীন ও আদর্শের ওপর থাকে। সুতরাং তোমাদের প্রত্যেকেই যেন খেয়াল করে সে কার সাথে বন্ধুত্ব করছে!'",
      "সাদিক বুঝতে পারল, তার চারপাশের বন্ধুদের অভ্যাস তাকে বদলে দিচ্ছে।",
      "সে তখনই ভালো, নামাজি ও ভদ্র বন্ধুদের সাথে বসতে শুরু করল এবং আবার নিজের সুন্দর চরিত্র ফিরে পেল।"
    ],
    contentEn: [
      "Sadiq used to speak politely and pray on time. After hanging around careless peers, he slowly began copying rude words.",
      "His father shared the Prophet's wise warning: 'A person is upon the religion (way) of his close friend, so let each one of you look carefully at whom he befriends!'",
      "Sadiq realized how deeply close friends shape our daily habits.",
      "He moved closer to polite, prayerful friends and quickly rediscovered his best character."
    ],
    moralBn: "বন্ধু বানানোর আগে দেখো তার চরিত্র ও অভ্যাস তোমাকে আল্লাহর কাছে নিয়ে যাচ্ছে কি না।",
    moralEn: "Look carefully at a friend's character—close friends strongly shape who we become.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "হাদিসে বন্ধু নির্বাচনের আগে আমাদের কী লক্ষ্য করতে বলা হয়েছে?",
      questionEn: "What does the hadith advise us to look carefully at?",
      optionsBn: ["আমরা কার সাথে ঘনিষ্ঠ বন্ধুত্ব করছি", "বন্ধুর দামি জুতা", "বন্ধুর গাড়ির রং", "বন্ধুর টিফিনের দাম"],
      optionsEn: ["Whom we choose as a close friend", "Expensive shoes", "Color of a car", "Price of lunch"],
      correctIndex: 0,
      explanationBn: "আবু দাউদ (৪৮৩৩) ও তিরমিজি (২৩৭৮, সহিহ)-এ সতর্কভাবে বন্ধু বাছাই করতে বলা হয়েছে।",
      explanationEn: "Abu Dawud (4833) and Tirmidhi (2378) warn us to choose close friends wisely."
    }
  },
  {
    id: "gf-3",
    category: "goodFriends",
    titleBn: "মুমিন ও পরহেজগার ছাড়া কাউকে অন্তরঙ্গ বন্ধু বানাবে না",
    titleEn: "Accompany Only Believers and the Righteous",
    referenceBn: "সুনানে আবু দাউদ (৪৮৩২) ও জামে তিরমিজি (২৩৯৫, সহিহ)",
    referenceEn: "Sunan Abi Dawud (4832) & Jami' at-Tirmidhi (2395, Sahih)",
    summaryBn: "প্রকৃত ও অন্তরঙ্গ বন্ধুত্ব গড়ে তুলতে হবে ঈমানদার ও আল্লাহভীরু ভালো মানুষদের সাথে।",
    summaryEn: "Keep close company with believers and share your home and meals with the God-conscious.",
    contentBn: [
      "আমাদের সবার সাথেই ভালো ব্যবহার করতে হয়, কিন্তু একদম মনের কথা বলার ঘনিষ্ঠ বন্ধু কাকে বানাব?",
      "নবীজি (সা.) সুন্দর পথ দেখিয়ে বলেছেন: 'মুমিন ছাড়া কাউকে সঙ্গী বানিও না, আর পরহেজগার ব্যক্তি ছাড়া যেন কেউ তোমার খাবার না খায়।'",
      "যারা আল্লাহকে ভয় করে, সত্য কথা বলে এবং নামাজ পড়ে—তারা কখনো তোমাকে খারাপ পথে ডাকবে না।",
      "এমন বন্ধুই দুনিয়া ও আখিরাতের আসল সম্পদ।"
    ],
    contentEn: [
      "We should be polite to everyone, yet who should become our inner circle of best friends?",
      "The Prophet (peace be upon him) advised: 'Do not keep company except with a believer, and let only the righteous eat your food.'",
      "Friends who love Allah, speak truthfully, and guard their prayers will never lead you toward harm.",
      "Such companions are treasures in both worlds."
    ],
    moralBn: "সবার সাথে ভদ্র আচরণ করলেও ঘনিষ্ঠ বন্ধু বানাও কেবল ঈমানদার ও পরহেজগারদের।",
    moralEn: "Be kind to all, yet choose sincere believers as your closest companions.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী কাকে অন্তরঙ্গ সঙ্গী বানানো উচিত?",
      questionEn: "Who should we take as close companions?",
      optionsBn: ["ঈমানদার ও পরহেজগার ব্যক্তিকে", "যে সবসময় মিথ্যা বলে", "যে নামাজ নিয়ে ঠাট্টা করে", "যে বড়দের অমান্য করে"],
      optionsEn: ["Believers and righteous people", "Habitual liars", "Those who mock prayer", "Disrespectful kids"],
      correctIndex: 0,
      explanationBn: "আবু দাউদ (৪৮৩২) ও তিরমিজি (২৩৯৫)-এ ঈমানদার ও পরহেজগারদের সঙ্গ বেছে নিতে বলা হয়েছে।",
      explanationEn: "Abu Dawud (4832) and Tirmidhi (2395) guide us to choose faithful companions."
    }
  },
  {
    id: "gf-4",
    category: "goodFriends",
    titleBn: "যারা সকাল-সন্ধ্যা আল্লাহকে স্মরণ করে তাদের সাথেই থাকো",
    titleEn: "Stay Patiently With Those Who Remember Allah",
    referenceBn: "সূরা আল-কাহাফ (১৮:২৮)",
    referenceEn: "Surah Al-Kahf (18:28)",
    summaryBn: "আল্লাহ কুরআনে নির্দেশ দিয়েছেন—সত্যনিষ্ঠ ও আল্লাহকে স্মরণকারী বন্ধুদের সঙ্গ কখনো ছাড়বে না।",
    summaryEn: "Allah commands us to stay close to those who call upon Him seeking His pleasure.",
    contentBn: [
      "আল্লাহ তায়ালা পবিত্র কুরআনে তাঁর প্রিয় নবীজিকে (সা.) এবং আমাদের সবাইকে একটি চিরন্তন উপদেশ দিয়েছেন।",
      "সূরা কাহাফের ২৮ নম্বর আয়াতে আল্লাহ বলেন: তুমি নিজেকে তাদের সাথে ধৈর্য সহকারে রাখো, যারা সকাল-সন্ধ্যা তাদের রবকে ডাকে এবং তাঁর সন্তুষ্টি কামনা করে; দুনিয়ার চাকচিক্য দেখে তাদের থেকে চোখ ফিরিয়ে নিও না!",
      "একজন বন্ধু ধনী না হলেও যদি সে কুরআন ভালোবাসে ও সৎ হয়, তবে তাকেই সবচেয়ে বেশি মূল্য দাও।"
    ],
    contentEn: [
      "In the Quran, Allah gives timeless advice about the company we keep.",
      "Surah Al-Kahf (18:28) says: Keep yourself patient with those who call upon their Lord morning and evening, seeking His countenance—do not turn your eyes away chasing worldly glitter!",
      "Value a friend who loves Allah and the Quran far more than wealth or popularity."
    ],
    moralBn: "টাকা বা জনপ্রিয়তা নয়, আল্লাহভক্তি দেখেই বন্ধু বেছে নাও।",
    moralEn: "Prioritize friends who love Allah over popularity or fancy possessions.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "সূরা কাহাফ (১৮:২৮) অনুযায়ী আমাদের কাদের সাথে থাকা উচিত?",
      questionEn: "Who does Surah Al-Kahf (18:28) instruct us to stay close to?",
      optionsBn: ["যারা সকাল-সন্ধ্যা আল্লাহর সন্তুষ্টি চায়", "যারা শুধু অহংকার করে", "যারা নামাজ ভুলে থাকে", "যারা মিথ্যা গল্প বানায়"],
      optionsEn: ["Those who call on Allah seeking His pleasure", "The arrogant", "Those who neglect prayer", "Fabricators"],
      correctIndex: 0,
      explanationBn: "সূরা আল-কাহাফ (১৮:২৮)-এ সৎ ও আল্লাহভীরু বন্ধুদের সঙ্গ ধরে রাখতে বলা হয়েছে।",
      explanationEn: "Surah Al-Kahf (18:28) commands keeping righteous, Allah-conscious company."
    }
  },
  {
    id: "gf-5",
    category: "goodFriends",
    titleBn: "মুমিন তার ভাইয়ের জন্য আয়নার মতো",
    titleEn: "A Believer Is a Mirror to His Brother",
    referenceBn: "সুনানে আবু দাউদ (৪৯১৮, সহিহ) ও আল-আদাবুল মুফরাদ (২৩৯)",
    referenceEn: "Sunan Abi Dawud (4918, Sahih) & Al-Adab al-Mufrad (239)",
    summaryBn: "ভালো বন্ধু আয়নার মতো—চুপচাপ ও নম্রভাবে তোমার ভুলটা দেখিয়ে দেয় এবং তোমাকে সুন্দর হতে সাহায্য করে।",
    summaryEn: "A true friend is like a gentle mirror who helps you see and fix mistakes without hurting your dignity.",
    contentBn: [
      "আমাদের মুখের কোণে একটু কালি লাগলে আয়না কী করে? সে সবাইকে ডেকে হাসে না; বরং চুপচাপ শুধু আমাদেরকেই দেখিয়ে দেয় যাতে আমরা মুছে ফেলি!",
      "নবীজি (সা.) বলেছেন: এক মুমিন অপর মুমিনের জন্য আয়নার মতো!",
      "তাই এমন বন্ধু বানাও, যে তোমার সামনে তোমাকে ভদ্রভাবে ভালো পরামর্শ দেয় এবং তোমার পেছনে কখনো দুর্নাম করে না।"
    ],
    contentEn: [
      "When you have a tiny smudge on your face, a mirror never calls the whole room to laugh—it quietly shows only you so you can clean it!",
      "The Prophet (peace be upon him) said: 'The believer is the mirror of his brother.'",
      "Choose friends who advise you privately and kindly when you slip, instead of embarrassing you."
    ],
    moralBn: "আয়নার মতো ভদ্র ও সৎ উপদেশদাতা বন্ধুকেই জীবনের সঙ্গী বানাও।",
    moralEn: "Befriend those who act like a kind mirror—honest, gentle, and protective.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "হাদিসে একজন ভালো মুমিন বন্ধুকে কীসের সাথে তুলনা করা হয়েছে?",
      questionEn: "What is a believing friend compared to in this hadith?",
      optionsBn: ["আয়নার মতো", "ঘণ্টার মতো", "পাথরের মতো", "মেঘের মতো"],
      optionsEn: ["A mirror", "A bell", "A rock", "A cloud"],
      correctIndex: 0,
      explanationBn: "সুনানে আবু দাউদ (৪৯১৮, সহিহ)-এ মুমিনকে ভাইয়ের আয়না বলা হয়েছে।",
      explanationEn: "Sunan Abi Dawud (4918, Sahih) compares a believer to his brother's mirror."
    }
  },
  {
    id: "gf-6",
    category: "goodFriends",
    titleBn: "সত্যবাদী বন্ধু জান্নাতের পথ দেখায়",
    titleEn: "Truthful Friends Lead Toward Paradise",
    referenceBn: "সহিহ বুখারি (৬০৯৪) ও সহিহ মুসলিম (২৬০৭)",
    referenceEn: "Sahih al-Bukhari (6094) & Sahih Muslim (2607)",
    summaryBn: "সত্যবাদিতা মানুষকে নেক কাজের দিকে নিয়ে যায়, আর নেক কাজ জান্নাতে পৌঁছে দেয়।",
    summaryEn: "Truthfulness guides to righteousness, and righteousness guides straight to Paradise.",
    contentBn: [
      "মিনা আর রুবাইয়ার সাথে খেলা করলে কখনো ঝগড়া বাধে না, কারণ তারা ভুল করলেও সত্য কথা বলে।",
      "নবীজি (সা.) বলেছেন: তোমরা সত্যবাদিতাকে আঁকড়ে ধরো, কারণ সত্য নেকির পথ দেখায় এবং নেকি জান্নাতের দিকে নিয়ে যায়!",
      "যে বন্ধু ছোটখাটো ব্যাপারেও সত্য বলে, তার সাথে থাকলে তোমার ভেতরেও সত্য বলার সাহস তৈরি হবে।"
    ],
    contentEn: [
      "Playing with Mina and Rubaiya is always peaceful because they tell the truth even when they make a mistake.",
      "The Prophet said: 'Hold firmly to truthfulness, for truthfulness leads to righteousness, and righteousness leads to Paradise.'",
      "Staying close to truthful friends strengthens your own honesty every single day."
    ],
    moralBn: "সত্যবাদী বন্ধু বেছে নাও, কারণ সত্যবাদিতা জান্নাতের পথ দেখায়।",
    moralEn: "Befriend truthful people who inspire honesty and lead toward Paradise.",
    ageGroup: "4-11 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী সত্যবাদিতা শেষ পর্যন্ত আমাদের কোথায় নিয়ে যায়?",
      questionEn: "Where does truthfulness ultimately guide a person?",
      optionsBn: ["জান্নাতের দিকে", "ক্ষতির দিকে", "ঝগড়ার দিকে", "ভুলের দিকে"],
      optionsEn: ["Toward Paradise", "Toward loss", "Toward fights", "Toward error"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৬০৯৪) ও মুসলিম (২৬০৭)-এ সত্যবাদিতা জান্নাতের পথ বলে জানানো হয়েছে।",
      explanationEn: "Sahih al-Bukhari (6094) and Muslim (2607) confirm truthfulness leads to Paradise."
    }
  },
  {
    id: "gf-7",
    category: "goodFriends",
    titleBn: "মিথ্যাবাদী বন্ধুর সঙ্গ এড়িয়ে চলো",
    titleEn: "Stay Away From Habitual Liars",
    referenceBn: "সহিহ বুখারি (৬০৯৪) ও সহিহ মুসলিম (২৬০৭)",
    referenceEn: "Sahih al-Bukhari (6094) & Sahih Muslim (2607)",
    summaryBn: "যে বন্ধু বারবার মিথ্যা বলে ও তোমাকেও মিথ্যা বলতে শেখায়, তার থেকে নিরাপদ দূরত্ব বজায় রাখো।",
    summaryEn: "Avoid companions who lie casually and pressure you to hide the truth.",
    contentBn: [
      "একদিন এক সহপাঠী নাসিরকে বলল, 'চলো টিচারকে মিথ্যা বলে দিই যে আজ বাসায় জ্বর হয়েছিল, তাই হোমওয়ার্ক করিনি!'",
      "নাসিরের সাথে সাথে নবীজির (সা.) সতর্কবাণী মনে পড়ল: 'মিথ্যা থেকে বেঁচে থাকো, কারণ মিথ্যা পাপাচারের দিকে নিয়ে যায়, আর পাপাচার জাহান্নামের দিকে নিয়ে যায়!'",
      "নাসির দৃঢ়ভাবে বলল, 'না ভাই, আমি সত্যি কথাই বলব।' এমন মিথ্যাবাদী বন্ধুর কাছ থেকে দূরে থাকাই বুদ্ধিমানের কাজ।"
    ],
    contentEn: [
      "A classmate whispered to Nasir, 'Let's just lie to the teacher and say you had a fever so you didn't finish homework.'",
      "Nasir recalled the Prophet's warning: 'Beware of lying, for lying leads to wickedness, and wickedness leads to the Fire.'",
      "He firmly chose the truth and stepped away from dishonest company."
    ],
    moralBn: "যে বন্ধু তোমাকে মিথ্যা বলতে বলে, তার কথা না শুনে সত্যের পথে থাকো।",
    moralEn: "Never follow a friend who pushes you to lie—choose honest paths.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "কোনো বন্ধু তোমাকে মিথ্যা বলতে বললে কী করবে?",
      questionEn: "What should you do if a friend tells you to lie?",
      optionsBn: ["সত্য বলে দেবে ও তার সঙ্গ এড়াবে", "তার সাথে মিথ্যা বলবে", "মজা করে আরও মিথ্যা বানাবে", "চুপ করে ভুলটা মেনে নেবে"],
      optionsEn: ["Tell the truth and step away", "Lie together", "Invent a bigger lie", "Go along silently"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৬০৯৪) ও মুসলিম (২৬০৭)-এ মিথ্যা থেকে কঠোরভাবে বেঁচে থাকতে বলা হয়েছে।",
      explanationEn: "Sahih al-Bukhari (6094) and Muslim (2607) warn strongly against lying."
    }
  },
  {
    id: "gf-8",
    category: "goodFriends",
    titleBn: "অহংকারী বন্ধু নয়, বিনয়ী বন্ধু বেছে নাও",
    titleEn: "Choose Humble Friends, Not Arrogant Ones",
    referenceBn: "সহিহ মুসলিম (৯১)",
    referenceEn: "Sahih Muslim (91)",
    summaryBn: "যে বন্ধু নিজের দামি পোশাক বা নম্বর নিয়ে অহংকার করে অন্যকে ছোট ভাবে, সে ভালো সঙ্গী হতে পারে না।",
    summaryEn: "Avoid arrogant companions who look down on others; Allah loves gentle humility.",
    contentBn: [
      "একজন ছেলে সবসময় বলত, 'আমার ঘড়িটা সবচেয়ে দামি, তোমাদেরগুলো ফালতু!' অন্য বাচ্চারা তার কাছে বসতে ভয় পেত।",
      "নবীজি (সা.) সতর্ক করে বলেছেন: যার অন্তরে অণু পরিমাণও অহংকার থাকবে, সে জান্নাতে প্রবেশ করবে না! অহংকার মানে সত্যকে অস্বীকার করা ও মানুষকে তুচ্ছ ভাবা।",
      "তাই এমন বিনয়ী বন্ধুকে বেছে নাও, যে সবাইকে সমান ভালোবাসে ও সম্মান করে।"
    ],
    contentEn: [
      "One boy constantly bragged about his expensive toys and looked down on everyone else.",
      "The Prophet (peace be upon him) warned: 'Whoever has even an atom's weight of arrogance in his heart will not enter Paradise.' Arrogance means rejecting truth and despising people.",
      "Always prefer humble friends who treat everyone with equal warmth."
    ],
    moralBn: "অহংকারকারীদের নয়, বরং বিনয়ী ও সবাইকে সম্মান করা বন্ধুদের সাথে থাকো।",
    moralEn: "Choose humble friends who value people's hearts, not expensive things.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী অহংকারের দুটি পরিচয় কী?",
      questionEn: "What are the two signs of arrogance in Sahih Muslim (91)?",
      optionsBn: ["সত্য অস্বীকার করা ও মানুষকে তুচ্ছ ভাবা", "সবার সাথে হাসা ও সালাম দেওয়া", "বিনয়ী হওয়া ও দান করা", "সত্য বলা ও সাহায্য করা"],
      optionsEn: ["Rejecting truth and looking down on people", "Smiling and greeting", "Humility and charity", "Truth and helping"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (৯১)-এ অহংকারের এই স্পষ্ট ব্যাখ্যা দেওয়া হয়েছে।",
      explanationEn: "Sahih Muslim (91) defines arrogance as rejecting truth and belittling people."
    }
  },
  {
    id: "gf-9",
    category: "goodFriends",
    titleBn: "কেয়ামতের দিন অসৎ বন্ধুত্বের আফসোস",
    titleEn: "Regret Over Bad Company on Judgment Day",
    referenceBn: "সূরা আল-ফুরকান (২৫:২৭-২৯)",
    referenceEn: "Surah Al-Furqan (25:27-29)",
    summaryBn: "কুরআনে আল্লাহ জানিয়ে দিয়েছেন—খারাপ বন্ধু কেয়ামতের দিন শুধু আফসোসই নিয়ে আসবে।",
    summaryEn: "The Quran warns how people will deeply regret following misleading friends on Judgment Day.",
    contentBn: [
      "সূরা ফুরকানে আল্লাহ একটি খুব শিক্ষণীয় দৃশ্য আমাদের জানিয়েছেন: কেয়ামতের দিন অন্যায়কারী নিজের হাত কামড়ে আফসোস করবে—হায়! আমি যদি রাসুলের দেখানো পথ ধরতাম! হায় আমার দুর্ভোগ, আমি যদি অমুক অসৎ ব্যক্তিকে বন্ধু না বানাতাম!",
      "সে-ই তো আমাকে ভালো উপদেশ আসার পরও বিপথে নিয়ে গিয়েছিল!",
      "তাই এখন থেকেই ছোটবেলায় এমন বন্ধু বেছে নিই, যার জন্য আমাদের কখনো আফসোস করতে হবে না।"
    ],
    contentEn: [
      "Surah Al-Furqan (25:27-29) warns us of Judgment Day regret: a wrongdoer will cry, 'Woe to me! I wish I had never taken so-and-so as a close friend! He led me away from the reminder after it came to me.'",
      "Bad friends might seem fun for an hour, yet they cause endless regret later.",
      "Choose companions who remind you of goodness today so you rejoice tomorrow."
    ],
    moralBn: "যে বন্ধু নামাজ ও ভালো কাজ থেকে দূরে সরায়, তাকে ঘনিষ্ঠ বন্ধু বানিও না।",
    moralEn: "Avoid friends who pull you away from prayer and guidance.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "সূরা ফুরকানে কেয়ামতের দিন মানুষ কাকে নিয়ে আফসোস করবে?",
      questionEn: "Who will people regret taking as close companions on Judgment Day?",
      optionsBn: ["যে অসৎ বন্ধু তাকে বিপথে নিয়েছিল", "যে বন্ধু নামাজের কথা মনে করিয়েছিল", "যে শিক্ষক কুরআন শিখিয়েছিলেন", "যে বাবা-মা ভালো উপদেশ দিয়েছেন"],
      optionsEn: ["The bad friend who led them astray", "Friends who reminded of prayer", "Quran teachers", "Caring parents"],
      correctIndex: 0,
      explanationBn: "সূরা আল-ফুরকান (২৫:২৭-২৯)-এ অসৎ বন্ধুত্বের পরিণাম সম্পর্কে সতর্ক করা হয়েছে।",
      explanationEn: "Surah Al-Furqan (25:27-29) highlights regret over misleading friendships."
    }
  },
  {
    id: "gf-10",
    category: "goodFriends",
    titleBn: "যে বন্ধু ওয়াদা ও আমানত রক্ষা করে",
    titleEn: "Befriend Those Who Keep Promises",
    referenceBn: "সহিহ বুখারি (৩৩) ও সহিহ মুসলিম (৫৯)",
    referenceEn: "Sahih al-Bukhari (33) & Sahih Muslim (59)",
    summaryBn: "কথা দিলে যে রাখে, মিথ্যা বলে না ও আমানত খেয়ানত করে না—এমন বন্ধুকেই বিশ্বাস করা যায়।",
    summaryEn: "A trustworthy friend keeps promises, speaks honestly, and guards what is entrusted.",
    contentBn: [
      "নবীজি (সা.) মুনাফিকের তিনটি চিহ্ন জানিয়ে আমাদের সতর্ক করেছেন: যখন কথা বলে মিথ্যা বলে, ওয়াদা করলে ভঙ্গ করে এবং আমানত রাখলে খেয়ানত করে!",
      "তাই এমন বন্ধুকে বিশ্বাস করো, যে বই ধার নিলে ঠিক সময়ে সুন্দর করে ফিরিয়ে দেয় এবং কথা দিলে তা রক্ষা করে।",
      "বিশ্বস্ত বন্ধুই হলো জীবনের সবচেয়ে নিরাপদ আশ্রয়।"
    ],
    contentEn: [
      "The Prophet (peace be upon him) warned us of three bad signs: speaking lies, breaking promises, and betraying trusts.",
      "Choose friends who return borrowed books cleanly on time and keep every promise they make.",
      "Trustworthy companions make life calm and joyful."
    ],
    moralBn: "যারা ওয়াদা রক্ষা করে ও আমানত ফিরিয়ে দেয়, তারাই প্রকৃত ভালো বন্ধু।",
    moralEn: "Choose friends who are truthful, keep promises, and guard trusts.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "বিশ্বস্ত বন্ধুর প্রধান চিহ্ন কোনটি?",
      questionEn: "What is a clear sign of a trustworthy friend?",
      optionsBn: ["সত্য বলা, ওয়াদা ও আমানত রক্ষা করা", "ওয়াদা ভঙ্গ করা", "বই হারিয়ে ফেলা", "মিথ্যা বলা"],
      optionsEn: ["Truthfulness, keeping promises & trusts", "Breaking promises", "Losing books", "Lying"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৩৩) ও মুসলিম (৫৯)-এ ওয়াদা ও আমানতের গুরুত্ব বর্ণিত হয়েছে।",
      explanationEn: "Sahih al-Bukhari (33) and Muslim (59) emphasize honesty and fulfilling trusts."
    }
  },
  {
    id: "gf-11",
    category: "goodFriends",
    titleBn: "রাগ নিয়ন্ত্রণ করা শান্ত বন্ধু বেছে নাও",
    titleEn: "A Friend Who Stays Calm Instead of Fighting",
    referenceBn: "সহিহ বুখারি (৬১১৪)",
    referenceEn: "Sahih al-Bukhari (6114)",
    summaryBn: "প্রকৃত শক্তিশালী বন্ধু সে নয় যে মারামারি করে, বরং সে যে রাগের সময় নিজেকে সামলে রাখে।",
    summaryEn: "The strong companion is not the one who wrestles everyone down, but the one who controls anger.",
    contentBn: [
      "খেলার সময় কেউ ধাক্কা দিলে অনেক ছেলে সাথে সাথে ঘুষি মারতে যায়। কিন্তু বিলাল শান্ত হয়ে বলল, 'আউযুবিল্লাহি মিনাশ শাইতানির রাজিম!' এবং বন্ধুকেও থামাল।",
      "নবীজি (সা.) বলেছেন: প্রকৃত শক্তিশালী সে নয়, যে কুস্তিতে অন্যকে হারিয়ে দেয়; বরং প্রকৃত শক্তিশালী সে, যে রাগের মুহূর্তে নিজেকে নিয়ন্ত্রণ করতে পারে!",
      "শান্ত স্বভাবের বন্ধু তোমাকেও বিপদ ও ঝগড়া থেকে বাঁচিয়ে রাখবে।"
    ],
    contentEn: [
      "When bumped during a game, Bilal calmly whispered 'A'udhu billahi minash-shaytanir rajim' instead of swinging back, and calmed his friends too.",
      "The Prophet declared: 'The strong person is not the one who defeats others in wrestling; the strong person is the one who controls himself when angry!'",
      "A calm friend keeps you safe from needless fights and regrets."
    ],
    moralBn: "যে বন্ধু কথায় কথায় মারামারি না করে শান্ত থাকে, তার সাথেই বন্ধুত্ব করো।",
    moralEn: "Befriend calm, patient kids who control their temper instead of fighting.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী প্রকৃত শক্তিশালী ব্যক্তি কে?",
      questionEn: "According to Sahih al-Bukhari (6114), who is truly strong?",
      optionsBn: ["যে রাগের সময় নিজেকে নিয়ন্ত্রণ করে", "যে সবচেয়ে জোরে ধাক্কা দেয়", "যে বেশি চিৎকার করে", "যে সবাইকে ভয় দেখায়"],
      optionsEn: ["One who controls anger", "One who pushes hardest", "One who shouts loudest", "One who scares everyone"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৬১১৪)-এ রাগ নিয়ন্ত্রণকেই প্রকৃত শক্তি বলা হয়েছে।",
      explanationEn: "Sahih al-Bukhari (6114) defines true strength as mastering anger."
    }
  },
  {
    id: "gf-12",
    category: "goodFriends",
    titleBn: "যে বন্ধু খেলায় ও পরীক্ষায় নকল বা প্রতারণা করে না",
    titleEn: "Avoid Friends Who Cheat in Games or Exams",
    referenceBn: "সহিহ মুসলিম (১০১)",
    referenceEn: "Sahih Muslim (101)",
    summaryBn: "নবীজি (সা.) স্পষ্ট ঘোষণা করেছেন: যে ব্যক্তি প্রতারণা করে, সে আমাদের অন্তর্ভুক্ত নয়।",
    summaryEn: "The Prophet firmly warned: 'Whoever cheats is not one of us.'",
    contentBn: [
      "পরীক্ষার হলে এক ছেলে ফিসফিস করে বলল, 'আমাকে খাতাটা দেখাও না, একটু নকল করি!'",
      "তার সহপাঠী ইয়াসির বলল, 'সরি ভাই, নবীজি (সা.) বলেছেন—যে প্রতারণা করে সে আমাদের দলভুক্ত নয়! বরং চলো ছুটির পর একসাথে পড়ে শিখে নিই।'",
      "নকল করা বা খেলায় ধোঁকা দেওয়া বন্ধুর বদলে পরিশ্রমী ও সৎ বন্ধুকে বেছে নাও।"
    ],
    contentEn: [
      "During a test, someone whispered asking Yasir to let him copy answers.",
      "Yasir politely declined: 'Sorry, the Prophet said whoever cheats is not of us! Let's study together after class instead.'",
      "Choose hardworking, honest friends who win fairly."
    ],
    moralBn: "খেলা, পড়াশোনা বা ব্যবসা—কোথাও প্রতারণা করা বন্ধুর সঙ্গ নেবে না।",
    moralEn: "Never join friends who cheat—always choose fairness and hard work.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "হাদিসে নবীজি (সা.) প্রতারণাকারী সম্পর্কে কী বলেছেন?",
      questionEn: "What did the Prophet say about someone who cheats?",
      optionsBn: ["সে আমাদের দলভুক্ত নয়", "সে খুব চালাক", "সে পুরস্কার পাবে", "সবাই তার মতো হোক"],
      optionsEn: ["He is not one of us", "He is very clever", "He gets a prize", "Copy him"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (১০১)-এ নবীজি (সা.) বলেছেন: মান গাশ্শানা ফালাইসা মিন্না।",
      explanationEn: "Sahih Muslim (101) warns: 'Whoever deceives us is not of us.'"
    }
  },
  {
    id: "gf-13",
    category: "goodFriends",
    titleBn: "যারা কুরআন শিখে ও শেখায় তাদের সঙ্গ",
    titleEn: "Befriend Those Who Love Learning the Quran",
    referenceBn: "সহিহ বুখারি (৫০২৭)",
    referenceEn: "Sahih al-Bukhari (5027)",
    summaryBn: "পৃথিবীর সেরা বন্ধু হলো তারা, যারা কুরআন শিখতে ও মুখস্থ করতে তোমাকে উৎসাহ দেয়।",
    summaryEn: "The best among you are those who learn the Quran and teach it—keep them close.",
    contentBn: [
      "নবীজি (সা.) ঘোষণা করেছেন: তোমাদের মধ্যে সর্বোত্তম সেই ব্যক্তি, যে নিজে কুরআন শিখে এবং অন্যকে শেখায়!",
      "একজন ভালো বন্ধু যখন তোমাকে বলে, 'চলো বিকেলে খেলার আগে ছোট একটি সূরা মুখস্থ করি!'—তখন সেই বন্ধুটি তোমার আখিরাতের জন্য সবচেয়ে বড় উপহার।",
      "এমন বন্ধুদের সাথে থাকলে জীবন আলোয় ভরে ওঠে।"
    ],
    contentEn: [
      "The Prophet announced: 'The best among you are those who learn the Quran and teach it.'",
      "A friend who invites you to memorize a short surah before playing is a true gift for your future.",
      "Quran-loving friends brighten both our hearts and our homes."
    ],
    moralBn: "যে বন্ধু কুরআন ও ভালো ইলম শিখতে উৎসাহ দেয়, তাকেই সেরা বন্ধু বানাও।",
    moralEn: "Keep closest to friends who encourage reading and learning the Quran.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "সহিহ বুখারি (৫০২৭) অনুযায়ী সর্বোত্তম ব্যক্তি কে?",
      questionEn: "Who is the best person according to Sahih al-Bukhari (5027)?",
      optionsBn: ["যে নিজে কুরআন শিখে ও অন্যকে শেখায়", "যে শুধু খেলা দেখে", "যে বই লুকিয়ে রাখে", "যে বেশি ঘুমায়"],
      optionsEn: ["One who learns and teaches the Quran", "One who only watches games", "One who hides books", "One who oversleeps"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৫০২৭)-এ কুরআন শেখা ও শেখানোকে শ্রেষ্ঠ আমল বলা হয়েছে।",
      explanationEn: "Sahih al-Bukhari (5027) honors those who learn and teach the Quran."
    }
  },
  {
    id: "gf-14",
    category: "goodFriends",
    titleBn: "যে বন্ধুর হৃদয় মসজিদের সাথে জুড়ে থাকে",
    titleEn: "Choose Friends Whose Hearts Love the Masjid",
    referenceBn: "সহিহ বুখারি (৬৬০) ও সহিহ মুসলিম (১০৩১)",
    referenceEn: "Sahih al-Bukhari (660) & Sahih Muslim (1031)",
    summaryBn: "আজান হলেই যে বন্ধু তোমাকে নিয়ে মসজিদে নামাজ পড়তে যায়, সে কেয়ামতে আরশের ছায়া পাওয়ার যোগ্য সঙ্গী।",
    summaryEn: "Befriend those who smile at the Adhan and happily walk with you to pray.",
    contentBn: [
      "মাগরিবের আজান শোনার সাথে সাথেই জাকারিয়া বলল, 'বন্ধুরা, চলো ওযু করে মসজিদে যাই, বাকি খেলা কাল খেলব!'",
      "আরশের ছায়া পাওয়া সাত শ্রেণির মধ্যে একজন হলো সেই ব্যক্তি, যার মন মসজিদের সাথে লেগে থাকে।",
      "এমন বন্ধু তোমাকে কখনো নামাজ ছাড়তে দেবে না—সে-ই তো আসল সুপার ফ্রেন্ড!"
    ],
    contentEn: [
      "The moment the Maghrib Adhan sounded, Zakariya smiled, 'Friends, let's make wudu and pray at the masjid—we can play again tomorrow!'",
      "Among the seven shaded by Allah on Judgment Day is one whose heart is attached to the masjid.",
      "A friend who pulls you toward prayer is the finest friend you can have."
    ],
    moralBn: "আজান হলে যে বন্ধু নামাজে যেতে ডাকে, তার সাথেই বেশি সময় কাটাও।",
    moralEn: "Value friends who remind you cheerfully when prayer time arrives.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "খেলার সময় আজান দিলে একজন ভালো বন্ধু কী বলবে?",
      questionEn: "What does a good friend say when Adhan sounds during playtime?",
      optionsBn: ["চলো আগে নামাজ পড়ে আসি", "আজ নামাজ না পড়লেও হবে", "কান চেপে ধরে খেলো", "কাল পড়ব"],
      optionsEn: ["Let's go pray first", "Skip prayer today", "Ignore it and play", "Pray tomorrow"],
      correctIndex: 0,
      explanationBn: "মসজিদপ্রেমী বন্ধু আমাদের আরশের ছায়া পাওয়ার পথে এগিয়ে নেয়।",
      explanationEn: "Friends attached to the masjid help guide us toward Allah's shade."
    }
  },
  {
    id: "gf-15",
    category: "goodFriends",
    titleBn: "উপকারী জ্ঞান অন্বেষণকারী বন্ধুদের সঙ্গ",
    titleEn: "Friends Who Love Beneficial Knowledge",
    referenceBn: "সহিহ মুসলিম (২৬৯৯)",
    referenceEn: "Sahih Muslim (2699)",
    summaryBn: "যে বন্ধু নতুন ভালো জিনিস, বিজ্ঞান ও দ্বীনি জ্ঞান শিখতে ভালোবাসে, তার পথ জান্নাতের দিকে সহজ হয়।",
    summaryEn: "Walking with friends who seek beneficial knowledge makes the path to Paradise easier.",
    contentBn: [
      "নবীজি (সা.) বলেছেন: যে ব্যক্তি জ্ঞান অন্বেষণের পথে চলে, আল্লাহ তার জন্য জান্নাতের পথ সহজ করে দেন!",
      "তাই এমন বন্ধুদের দল বানাও, যারা লাইব্রেরিতে যেতে ভালোবাসে, নতুন প্রশ্ন করে, কুরআনের অর্থ জানতে চায় ও একে অপরকে পড়ায় সাহায্য করে।"
    ],
    contentEn: [
      "The Prophet promised: 'Whoever follows a path seeking knowledge, Allah makes easy for him a path to Paradise!'",
      "Build circles with friends who love libraries, helpful questions, and learning useful skills together."
    ],
    moralBn: "যারা ভালো জ্ঞান শিখতে উৎসাহিত করে, তাদের সাথে বন্ধুত্ব করো।",
    moralEn: "Choose friends who love learning beneficial knowledge with you.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী জ্ঞান অন্বেষণ করলে আল্লাহ কোন পথ সহজ করে দেন?",
      questionEn: "Which path does Allah make easy for seekers of knowledge?",
      optionsBn: ["জান্নাতের পথ", "ঝগড়ার পথ", "ভয়ের পথ", "কোনোটিই নয়"],
      optionsEn: ["The path to Paradise", "The path to anger", "The path to fear", "None"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৬৯৯)-এ জান্নাতের পথ সহজ হওয়ার সুসংবাদ রয়েছে।",
      explanationEn: "Sahih Muslim (2699) promises Allah eases the path to Paradise."
    }
  },
  {
    id: "gf-16",
    category: "goodFriends",
    titleBn: "অকারণে খারাপ মানুষের অনুকরণ করা যাবে না",
    titleEn: "Do Not Blindly Imitate Bad Crowds",
    referenceBn: "সুনানে আবু দাউদ (৪০৩১, সহিহ)",
    referenceEn: "Sunan Abi Dawud (4031, Sahih)",
    summaryBn: "বন্ধুরা যা করে তা-ই চোখ বুজে কপি কোরো না; ভালো ও শালীন আদর্শ অনুসরণ করো।",
    summaryEn: "Avoid imitating unrighteous behavior just to fit in with a crowd.",
    contentBn: [
      "অনেক সময় বাচ্চারা বলে, 'সবাই তো এমন করছে, আমিও করব!' কিন্তু নবীজি (সা.) আমাদের নিজস্ব সুন্দর পরিচয় ধরে রাখতে বলেছেন।",
      "তিনি সতর্ক করেছেন: যে ব্যক্তি কোনো সম্প্রদায়ের সাদৃশ্য অবলম্বন করে (খারাপ কাজে অনুকরণ করে), সে তাদেরই অন্তর্ভুক্ত হয়ে যায়!",
      "তাই সাহসী হয়ে কেবল নবীজির (সা.) সুন্নাহ ও ভালো বন্ধুদের অনুকরণ করো।"
    ],
    contentEn: [
      "Many kids feel pressured to copy poor habits just because 'everyone else is doing it.'",
      "The Prophet (peace be upon him) reminded us to protect our identity and follow noble examples instead of blindly copying unrighteous trends.",
      "Be brave enough to stand out for kindness, modesty, and goodness."
    ],
    moralBn: "সবার দেখাদেখি ভুল কাজ না করে ভালো ও সুন্নাহসম্মত বন্ধুদের অনুকরণ করো।",
    moralEn: "Never blindly imitate bad trends just to fit in—stand firm on goodness.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "খারাপ বন্ধুরা ভুল কাজ করলে আমাদের কী করা উচিত?",
      questionEn: "What should we do when a crowd pushes us toward a wrong habit?",
      optionsBn: ["সাহসের সাথে ভালো পথে অটল থাকা", "সবাই করছে তাই আমিও করা", "ভয়ে মিথ্যা বলা", "আরও খারাপ কাজ করা"],
      optionsEn: ["Stand bravely on the right path", "Copy everyone blindly", "Lie out of fear", "Do worse"],
      correctIndex: 0,
      explanationBn: "সুনানে আবু দাউদ (৪০৩১, সহিহ)-এ ভুল অনুকরণ থেকে সতর্ক করা হয়েছে।",
      explanationEn: "Sunan Abi Dawud (4031, Sahih) warns against blindly imitating bad ways."
    }
  },
  {
    id: "gf-17",
    category: "goodFriends",
    titleBn: "কৃতজ্ঞ ও 'আলহামদুলিল্লাহ' বলা বন্ধুর সঙ্গ",
    titleEn: "Befriend Grateful Hearts Who Say Alhamdulillah",
    referenceBn: "সহিহ মুসলিম (২৯৯৯)",
    referenceEn: "Sahih Muslim (2999)",
    summaryBn: "যে বন্ধু সবসময় অভিযোগ না করে সুখে শোকর ও দুঃখে সবর করে, তার পাশে থাকলে মন প্রশান্ত থাকে।",
    summaryEn: "A believer's affair is always good: grateful in happiness and patient in hardship.",
    contentBn: [
      "হালিম সবসময় কোনো কিছু না পেলে চিৎকার না করে বলত, 'আলহামদুলিল্লাহ! পরেরবার পাব ইনশাআল্লাহ।'",
      "নবীজি (সা.) বলেছেন: মুমিনের বিষয়টা সত্যিই চমৎকার! সুখের কিছু পেলে সে শুকরিয়া আদায় করে—তা তার জন্য ভালো। আর কষ্টের কিছু এলে সে ধৈর্য ধরে—তাও তার জন্য ভালো!",
      "কৃতজ্ঞ বন্ধু তোমাকেও সন্তুষ্ট ও হাসিখুশি থাকতে শেখাবে।"
    ],
    contentEn: [
      "Instead of complaining when plans changed, Halim smiled and said, 'Alhamdulillah! Maybe next time, in sha Allah.'",
      "The Prophet marveled: 'How wonderful is the affair of the believer! All of it is good: if blessed, he is grateful; if tested, he is patient.'",
      "Grateful friends fill your days with peace and contentment."
    ],
    moralBn: "অভিযোগকারী নয়, বরং শুকরিয়া ও ধৈর্যশীল বন্ধুদের সাথে থাকো।",
    moralEn: "Keep friends who say Alhamdulillah and stay patient instead of complaining.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী মুমিন ব্যক্তি সুখের দিনে কী করে?",
      questionEn: "What does a believer do during times of blessing?",
      optionsBn: ["আল্লাহর শুকরিয়া আদায় করে", "অহংকার করে", "অভিযোগ করে", "সবাইকে ভুলে যায়"],
      optionsEn: ["Gives thanks to Allah", "Brags proudly", "Complains", "Forgets others"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৯৯৯)-এ মুমিনের শুকরিয়া ও ধৈর্যের সৌন্দর্য বর্ণিত হয়েছে।",
      explanationEn: "Sahih Muslim (2999) praises the believer's gratitude and patience."
    }
  },
  {
    id: "gf-18",
    category: "goodFriends",
    titleBn: "আল্লাহ চেহারা বা পোশাক নয়, অন্তর ও আমল দেখেন",
    titleEn: "Judge a Friend by Heart and Deeds, Not Clothes",
    referenceBn: "সহিহ মুসলিম (২৫৬৪)",
    referenceEn: "Sahih Muslim (2564)",
    summaryBn: "দামি ব্যাগ বা সুন্দর চেহারা দেখে নয়; বরং ভালো মন ও সুন্দর কাজ দেখে বন্ধু বেছে নাও।",
    summaryEn: "Allah does not look at appearances or wealth—He looks at hearts and deeds.",
    contentBn: [
      "ক্লাসে নতুন আসা ছেলেটির জুতা ছিল সাধারণ, কিন্তু সে ছিল খুব সত্যবাদী ও দয়ালু। অন্যরা তার দিকে তাকাচ্ছিল না, কিন্তু সালমান তাকেই নিজের সেরা বন্ধু বানাল।",
      "নবীজি (সা.) বলেছেন: নিশ্চয়ই আল্লাহ তোমাদের বাহ্যিক রূপ ও ধন-সম্পদের দিকে তাকান না; বরং তিনি তোমাদের অন্তর ও আমলের দিকে তাকান!",
      "সবচেয়ে সুন্দর বন্ধু সেই, যার অন্তর পরিষ্কার এবং কাজগুলো ভালো।"
    ],
    contentEn: [
      "A new student wore simple shoes, yet he had the kindest heart in class. Salman welcomed him warmly as his best friend.",
      "The Prophet taught: 'Allah does not look at your outward appearance or wealth, but He looks at your hearts and deeds.'",
      "Choose companions for their sincere hearts and good manners, never for brand names."
    ],
    moralBn: "ধনী-গরিব বা পোশাক দেখে নয়, ভালো মন ও নেক আমল দেখে বন্ধু বানাও।",
    moralEn: "Pick friends for their pure hearts and noble deeds, not fancy possessions.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী আল্লাহ বান্দার কোন দুটি বিষয়ের দিকে তাকান?",
      questionEn: "What two things does Allah look at according to Sahih Muslim (2564)?",
      optionsBn: ["অন্তর ও আমল", "দামি পোশাক ও জুতা", "টাকা ও বাড়ি", "গাড়ি ও ঘড়ি"],
      optionsEn: ["Hearts and deeds", "Clothes and shoes", "Money and house", "Cars and watches"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৫৬৪)-এ বলা হয়েছে আল্লাহ অন্তর ও আমল দেখেন।",
      explanationEn: "Sahih Muslim (2564) teaches Allah looks at hearts and deeds."
    }
  },
  {
    id: "gf-19",
    category: "goodFriends",
    titleBn: "যারা হাসিমুখে ও শান্তভাবে দেখা করে",
    titleEn: "Never Belittle Meeting a Friend Cheerfully",
    referenceBn: "সহিহ মুসলিম (২৬২৬)",
    referenceEn: "Sahih Muslim (2626)",
    summaryBn: "ছোট্ট ভালো কাজকেও তুচ্ছ ভেবো না—বন্ধুর সাথে হাসিমুখে দেখা করাও অনেক বড় গুণ।",
    summaryEn: "Do not look down upon any good deed, even meeting your brother with a cheerful face.",
    contentBn: [
      "রায়হানের মন খারাপ থাকলেই সে তার বন্ধু আনাসের সাথে কথা বলত, কারণ আনাস সবসময় উজ্জ্বল হাসিমুখে 'আসসালামু আলাইকুম!' বলে বরণ করত।",
      "নবীজি (সা.) বলেছেন: কোনো ভালো কাজকেই তুচ্ছ মনে করো না—এমনকি তা যদি তোমার ভাইয়ের সাথে হাসিমুখে সাক্ষাৎ করাও হয়!",
      "প্রফুল্ল ও ইতিবাচক বন্ধুর পাশে থাকলে মন সবসময় আনন্দে ভরে থাকে।"
    ],
    contentEn: [
      "Whenever Rayhan felt gloomy, talking to Anas cheered him instantly because Anas greeted everyone with a warm, cheerful face.",
      "The Prophet said: 'Do not belittle any good deed, even meeting your brother with a cheerful face.'",
      "Cheerful companions lift our spirits and spread positive energy."
    ],
    moralBn: "প্রফুল্ল ও হাসিখুশি স্বভাবের ভদ্র বন্ধুদের সাথে মিশো।",
    moralEn: "Keep company with cheerful friends who brighten every greeting.",
    ageGroup: "3-10 years",
    quiz: {
      questionBn: "হাদিসে কোন সহজ কাজটিকেও তুচ্ছ করতে নিষেধ করা হয়েছে?",
      questionEn: "Which simple good deed should we never belittle?",
      optionsBn: ["ভাইয়ের সাথে হাসিমুখে সাক্ষাৎ করা", "ঝগড়া করা", "রাগ দেখানো", "কথা বন্ধ করা"],
      optionsEn: ["Meeting your brother with a cheerful face", "Fighting", "Frowning", "Ignoring others"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৬২৬)-এ হাসিমুখে সাক্ষাৎকে মূল্যবান নেক কাজ বলা হয়েছে।",
      explanationEn: "Sahih Muslim (2626) encourages greeting with a cheerful face."
    }
  },
  {
    id: "gf-20",
    category: "goodFriends",
    titleBn: "যারা পরিষ্কার-পরিচ্ছন্ন ও লজ্জাশীল",
    titleEn: "Clean and Modest Companions",
    referenceBn: "সহিহ মুসলিম (২২৩) ও সহিহ বুখারি (৩৪৮৩)",
    referenceEn: "Sahih Muslim (223) & Sahih al-Bukhari (3483)",
    summaryBn: "পবিত্রতা ঈমানের অঙ্গ এবং লজ্জাশীলতা কেবল কল্যাণই নিয়ে আসে—তাই এমন বন্ধু বেছে নাও।",
    summaryEn: "Purity is half of faith, and modesty brings nothing except goodness.",
    contentBn: [
      "নবীজি (সা.) বলেছেন: পবিত্রতা ও পরিচ্ছন্নতা হলো ঈমানের অর্ধেক! এবং আরেক হাদিসে বলেছেন: লজ্জাশীলতা শুধু কল্যাণই বয়ে আনে।",
      "তাই যে বন্ধু পরিষ্কার-পরিচ্ছন্ন থাকে, নোংরা ভাষায় কথা বলে না এবং শালীন পোশাক ও আচরণ বজায় রাখে—সেই হলো দারুণ বন্ধু।"
    ],
    contentEn: [
      "The Prophet taught: 'Purity is half of faith,' and 'Modesty brings nothing except good!'",
      "Friends who stay neat, speak cleanly, and practice modesty protect our minds and manners."
    ],
    moralBn: "পরিষ্কার-পরিচ্ছন্ন, শালীন ও মিষ্টিভাষী বন্ধু বেছে নাও।",
    moralEn: "Choose clean, modest friends who avoid rude words.",
    ageGroup: "4-11 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী লজ্জাশীলতা আমাদের জন্য কী নিয়ে আসে?",
      questionEn: "What does modesty bring according to Sahih al-Bukhari?",
      optionsBn: ["কেবল কল্যাণই নিয়ে আসে", "ক্ষতি নিয়ে আসে", "রাগ বাড়ায়", "কিছুই না"],
      optionsEn: ["Only goodness", "Harm", "Anger", "Nothing"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি ও মুসলিমে পবিত্রতা ও লজ্জাশীলতার উচ্চ মর্যাদা বর্ণিত।",
      explanationEn: "Sahih al-Bukhari affirms modesty brings nothing but goodness."
    }
  },
  {
    id: "gf-21",
    category: "goodFriends",
    titleBn: "যে বন্ধু পিতা-মাতাকে সম্মান করে",
    titleEn: "A Friend Who Deeply Honors Parents",
    referenceBn: "সহিহ মুসলিম (২৫৪২)",
    referenceEn: "Sahih Muslim (2542)",
    summaryBn: "যে বন্ধু নিজের মা-বাবাকে ভালোবাসে ও সেবা করে, সে অন্যদেরও সম্মান করতে জানে।",
    summaryEn: "A friend who respects and serves his own parents (like Uwais al-Qarni) carries deep goodness.",
    contentBn: [
      "নবীজি (সা.) সাহাবিদের উওয়াইস আল-কারনি (রাহ.)-এর কথা বিশেষভাবে জানিয়ে বলেছিলেন: তাঁর একজন বৃদ্ধ মা ছিলেন, যাঁর প্রতি তিনি ছিলেন অত্যন্ত অনুগত ও সেবাপরায়ণ!",
      "একজন যে নিজের মা-বাবার সাথে ভালো ব্যবহার করে, সে তার বন্ধুকেও কখনো ধোঁকা দেবে না।",
      "তাই এমন বন্ধু বানাও, যে মা-বাবার কথা শুনে ও তাঁদের সম্মান করে।"
    ],
    contentEn: [
      "The Prophet specially praised Uwais al-Qarni, highlighting his extraordinary devotion and kindness to his elderly mother!",
      "Anyone who treasures and respects their parents naturally treats friends with loyalty and respect too.",
      "Notice how a friend speaks to their mother and father before making them your closest companion."
    ],
    moralBn: "যে বন্ধু নিজের মা-বাবার বাধ্য ও শ্রদ্ধাশীল, তাকেই বিশ্বস্ত বন্ধু হিসেবে বেছে নাও।",
    moralEn: "Befriend those who honor their parents—they know true loyalty.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "নবীজি (সা.) উওয়াইস আল-কারনি (রাহ.)-এর কোন গুণের প্রশংসা করেছেন?",
      questionEn: "Which noble trait of Uwais al-Qarni did the Prophet praise?",
      optionsBn: ["বৃদ্ধ মায়ের প্রতি তাঁর অগাধ সেবা", "বেশি ঘুম", "তাঁর ধন-সম্পদ", "তাঁর ঘোড়ার গতি"],
      optionsEn: ["His devotion to his mother", "Long sleep", "His wealth", "Fast horse"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৫৪২)-এ মায়ের প্রতি তাঁর অনন্য সেবার কথা বর্ণিত হয়েছে।",
      explanationEn: "Sahih Muslim (2542) highlights his devotion to his mother."
    }
  },
  {
    id: "gf-22",
    category: "goodFriends",
    titleBn: "যে বন্ধু দ্বীন নিয়ে ঠাট্টা-বিদ্রূপ করে তার থেকে দূরে থাকো",
    titleEn: "Leave Gatherings That Mock Good Values",
    referenceBn: "সূরা আন-নিসা (৪:১৪০)",
    referenceEn: "Surah An-Nisa (4:140)",
    summaryBn: "কুরআনে নির্দেশ দেওয়া হয়েছে—কেউ আল্লাহর বিধান নিয়ে ঠাট্টা করলে সেই আসর ছেড়ে উঠে যাও।",
    summaryEn: "Allah instructs us not to sit with those who mock His verses until they change the subject.",
    contentBn: [
      "একটি আড্ডায় কেউ একজন নামাজ বা দাড়ি-হিজাব নিয়ে মজা করে হাসছিল। তখন পাশে বসে থাকা ওমর শান্তভাবে উঠে অন্য ঘরে চলে গেল।",
      "সূরা নিসার ১৪০ নম্বর আয়াতে আল্লাহ বলেছেন: যখন তোমরা শোনো কেউ আল্লাহর আয়াত নিয়ে উপহাস করছে, তখন তাদের সাথে বসো না—যতক্ষণ না তারা অন্য কথায় চলে যায়!",
      "ইসলামের সম্মান রক্ষা করতে খারাপ ঠাট্টার আসর ত্যাগ করাই ঈমানদারের সাহস।"
    ],
    contentEn: [
      "When a group began joking rudely about prayer and modest dress, Umar quietly stood up and walked away.",
      "Surah An-Nisa (4:140) advises believers not to sit with those who mock Allah's guidance until they move to another conversation.",
      "Leaving disrespectful jokes protects both your heart and your faith."
    ],
    moralBn: "আল্লাহ ও ইসলামের বিধান নিয়ে কেউ ঠাট্টা করলে চুপচাপ সেখান থেকে সরে যাও।",
    moralEn: "Walk away calmly whenever someone mocks faith or good values.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "কেউ কুরআন বা নামাজ নিয়ে ঠাট্টা করলে আমাদের কী করা উচিত?",
      questionEn: "What should we do if people start mocking Allah's guidance?",
      optionsBn: ["তাদের সাথে না বসে সেখান থেকে সরে যাওয়া", "তাদের সাথে হাসাহাসি করা", "হাততালি দেওয়া", "আরও মজা করা"],
      optionsEn: ["Stand up and leave calmly", "Laugh along", "Clap", "Join in mocking"],
      correctIndex: 0,
      explanationBn: "সূরা আন-নিসা (৪:১৪০)-এ এমন আসর ছেড়ে চলে যেতে নির্দেশ দেওয়া হয়েছে।",
      explanationEn: "Surah An-Nisa (4:140) forbids sitting in gatherings that mock faith."
    }
  },
  {
    id: "gf-23",
    category: "goodFriends",
    titleBn: "অপপ্রচার ও গুজব ছড়ানো বন্ধু থেকে সাবধান",
    titleEn: "Verify News Before Believing Rumors",
    referenceBn: "সূরা আল-হুজুরাত (৪৯:৬)",
    referenceEn: "Surah Al-Hujurat (49:6)",
    summaryBn: "যাচাই না করে যে বন্ধু শুধু গুজব ও অসত্য খবর ছড়ায়, তার কথা চোখ বুজে বিশ্বাস কোরো না।",
    summaryEn: "Verify news brought by careless people so you never accidentally hurt an innocent friend.",
    contentBn: [
      "স্কুলে বা অনলাইনে অনেক সময় কেউ যাচাই না করেই বলে দেয়—'ওমুক নাকি তোমার নামে বাজে কথা বলেছে!'",
      "আল্লাহ কুরআনে (সূরা হুজুরাত ৪৯:৬) সাবধান করেছেন: কোনো ফাসেক ব্যক্তি সংবাদ নিয়ে এলে তোমরা তা যাচাই করে নাও, যাতে অজান্তে নির্দোষ কারো ক্ষতি না করে ফেলো এবং পরে লজ্জিত হতে না হয়!",
      "তাই এমন বন্ধু বেছে নাও, যে সত্যতা যাচাই করে কথা বলে।"
    ],
    contentEn: [
      "At school or online, careless chatter quickly spreads false rumors that hurt innocent kids.",
      "Allah advises in Surah Al-Hujurat (49:6): verify news before acting on it so you never wrong someone and regret it later.",
      "Choose thoughtful friends who check facts instead of spreading gossip."
    ],
    moralBn: "যাচাই ছাড়া গুজব বিশ্বাস কোরো না; সত্যবাদী ও বিচক্ষণ বন্ধু বেছে নাও।",
    moralEn: "Always verify rumors before judging anyone—befriend careful, honest thinkers.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "সূরা হুজুরাত (৪৯:৬) অনুযায়ী কোনো খবর শুনলে প্রথমে কী করা উচিত?",
      questionEn: "What should we do first when hearing a rumor?",
      optionsBn: ["ভালোভাবে যাচাই করে নেওয়া", "সাথে সাথে সবাইকে বলে দেওয়া", "ঝগড়া শুরু করা", "রাগ করে কথা বন্ধ করা"],
      optionsEn: ["Verify whether it is true", "Forward it immediately", "Start a fight", "Stop talking"],
      correctIndex: 0,
      explanationBn: "সূরা আল-হুজুরাত (৪৯:৬)-এ সংবাদ যাচাই করার স্পষ্ট নির্দেশ দেওয়া হয়েছে।",
      explanationEn: "Surah Al-Hujurat (49:6) commands verifying reports first."
    }
  },
  {
    id: "gf-24",
    category: "goodFriends",
    titleBn: "অকারণে তর্ক ও ঝগড়া না করা শান্ত বন্ধু",
    titleEn: "Avoid Friends Who Love Endless Arguments",
    referenceBn: "সহিহ বুখারি (২৪১০) ও সহিহ মুসলিম (৫৯৩)",
    referenceEn: "Sahih al-Bukhari (2410) & Sahih Muslim (593)",
    summaryBn: "আল্লাহ বেশি তর্কবিতর্ক ও অনর্থক কথা বলা পছন্দ করেন না; তাই শান্ত বন্ধু বেছে নাও।",
    summaryEn: "Allah dislikes excessive idle chatter and useless arguing—choose peaceful companions.",
    contentBn: [
      "নবীজি (সা.) জানিয়েছেন আল্লাহ তিনটি কাজ অপছন্দ করেন—অহেতুক গুজব ও কথা বলা, অতিরিক্ত অপ্রয়োজনীয় প্রশ্ন করা এবং সম্পদের অপচয় করা!",
      "যে বন্ধু সারাদিন অকারণে তর্ক করে, সে শুধু সময় আর শান্তি নষ্ট করে।",
      "বরং যে বন্ধু শান্তভাবে শোনে এবং গঠনমূলক কথা বলে, তার সাথে বন্ধুত্ব করো।"
    ],
    contentEn: [
      "The Prophet taught that Allah dislikes idle gossip, unnecessary questioning, and wasting wealth.",
      "Companions who argue over every tiny thing only drain peace and waste precious time.",
      "Pick friends who listen kindly and keep conversations calm and meaningful."
    ],
    moralBn: "অহেতুক তর্ক ও গুজব এড়িয়ে শান্ত ও বুদ্ধিমান বন্ধুদের সাথে থাকো।",
    moralEn: "Avoid drama and constant arguments—befriend calm, respectful listeners.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী আল্লাহ কোন কাজটি অপছন্দ করেন?",
      questionEn: "Which habit does Allah dislike according to this hadith?",
      optionsBn: ["অহেতুক কথা বলা ও সম্পদের অপচয়", "সত্য কথা বলা", "কুরআন পড়া", "সদকা করা"],
      optionsEn: ["Idle gossip and wasting wealth", "Speaking truth", "Reading Quran", "Charity"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (২৪১০) ও মুসলিম (৫৯৩)-এ অহেতুক কথা ও অপচয় অপছন্দনীয় বলা হয়েছে।",
      explanationEn: "Sahih al-Bukhari (2410) and Muslim (593) warn against idle chatter and waste."
    }
  },
  {
    id: "gf-25",
    category: "goodFriends",
    titleBn: "প্রাণী ও প্রকৃতির প্রতি দয়ালু বন্ধু",
    titleEn: "A Friend Who Is Merciful to Animals",
    referenceBn: "সহিহ বুখারি (২৩৬৩) ও সহিহ মুসলিম (২২৪৪)",
    referenceEn: "Sahih al-Bukhari (2363) & Sahih Muslim (2244)",
    summaryBn: "যে বন্ধু বিড়াল বা কুকুরের মতো অবলা প্রাণীকেও কষ্ট দেয় না, তার হৃদয় নিশ্চয়ই কোমল ও নিরাপদ।",
    summaryEn: "Compassion toward even a thirsty animal earned forgiveness—look for tender-hearted friends.",
    contentBn: [
      "মরুভূমির এক পিপাসার্ত কুকুরকে নিজের জুতা ভরে পানি খাওয়ানোর কারণে আল্লাহ এক ব্যক্তির সব গুনাহ মাফ করে দিয়েছিলেন!",
      "একটি ছোট শিশু যদি পাখি বা বিড়ালকে ঢিল না ছুড়ে বরং খাবার ও পানি দেয়, তবে বুঝবে তার হৃদয়ে আল্লাহর রহমত আছে।",
      "এমন দয়ালু বন্ধুরাই সবচেয়ে বিশ্বস্ত ও নিরাপদ।"
    ],
    contentEn: [
      "Allah forgave a traveler for climbing down a well to give water to a panting dog!",
      "A child who offers crumbs and water to birds or cats instead of throwing stones has a tender, trustworthy heart.",
      "Make friends with people who show mercy to every living creature."
    ],
    moralBn: "অবলা প্রাণীর প্রতি যে বন্ধু দয়ালু, তার অন্তর সত্যিই কোমল ও ভালো।",
    moralEn: "Tender-hearted friends who are gentle with animals are truly safe companions.",
    ageGroup: "4-11 years",
    quiz: {
      questionBn: "পিপাসার্ত প্রাণীকে পানি খাওয়ানোর পুরস্কার কী হয়েছিল?",
      questionEn: "What happened when the traveler gave water to the thirsty animal?",
      optionsBn: ["আল্লাহ তাকে ক্ষমা করে দিলেন", "তাকে শাস্তি দিলেন", "কিছুই করলেন না", "ভুলে গেলেন"],
      optionsEn: ["Allah forgave him", "Punished him", "Nothing", "Forgot"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (২৩৬৩) ও মুসলিম (২২৪৪)-এ দয়ালু কাজের এই পুরস্কার বর্ণিত।",
      explanationEn: "Sahih al-Bukhari (2363) and Muslim (2244) praise mercy toward animals."
    }
  },
  {
    id: "gf-26",
    category: "goodFriends",
    titleBn: "দানশীল ও উদার বন্ধু বেছে নাও",
    titleEn: "Befriend Generous Kids Who Love Giving",
    referenceBn: "সহিহ বুখারি (১৪২৩) ও সহিহ মুসলিম (১০১০)",
    referenceEn: "Sahih al-Bukhari (1423) & Sahih Muslim (1010)",
    summaryBn: "দান করলে সম্পদ কমে না, বরং বাড়ে—তাই কৃপণ নয়, উদার ও দানশীল বন্ধুদের সঙ্গ বেছে নাও।",
    summaryEn: "Generous friends teach us to share gladly and care for those with less.",
    contentBn: [
      "সহপাঠী রাফি নিজের জমানো টিফিনের টাকা থেকে প্রায়ই গরিব শিশুদের খাবার কিনে দিত। তাকে দেখে অন্য বন্ধুরাও দান করতে ভালোবাসতে শিখল!",
      "নবীজি (সা.) বলেছেন: প্রতিদিন সকালে দুজন ফেরেশতা নামেন—একজন দানশীল ব্যক্তির জন্য বরকতের দুআ করেন!",
      "উদার বন্ধুদের সাথে থাকলে মন বড় হয় ও কৃপণতা দূর হয়।"
    ],
    contentEn: [
      "Rafi often saved pocket coins to buy snacks for poorer kids, inspiring his whole circle to become generous too.",
      "The Prophet taught that every morning angels pray for blessings upon the one who gives in charity.",
      "Generous friends expand your heart and teach you joy in giving."
    ],
    moralBn: "উদার ও দানশীল বন্ধুদের সাথে থাকলে আমাদের মধ্যেও সাহায্যের গুণ জন্মায়।",
    moralEn: "Generous friends inspire us to share joyfully and avoid selfishness.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "প্রতিদিন সকালে ফেরেশতারা দানশীল ব্যক্তির জন্য কী দুআ করেন?",
      questionEn: "What do the angels pray for the generous giver each morning?",
      optionsBn: ["তাকে আরও প্রতিদান ও বরকত দেওয়ার", "তার টাকা কমিয়ে দেওয়ার", "কিছুই না", "ভয় দেখানোর"],
      optionsEn: ["Give him replacement and blessing", "Reduce his wealth", "Nothing", "Scare him"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (১৪৪২) ও মুসলিম (১০১০)-এ ফেরেশতাদের এই দুআর কথা রয়েছে।",
      explanationEn: "Sahih al-Bukhari (1442) and Muslim (1010) record this angelic dua."
    }
  },
  {
    id: "gf-27",
    category: "goodFriends",
    titleBn: "নবীজি (সা.) বলেছেন: দান করলে সম্পদ কমে না",
    titleEn: "Generous Friends Teach Trust in Allah's Provision",
    referenceBn: "সহিহ মুসলিম (২৫৮৮)",
    referenceEn: "Sahih Muslim (2588)",
    summaryBn: "ভালো বন্ধু তোমাকে ভয় দেখাবে না যে দিলে শেষ হয়ে যাবে; বরং সে আল্লাহর ওপর ভরসা করতে শেখাবে।",
    summaryEn: "A good friend reminds you that giving never shrinks wealth—Allah replaces it with better.",
    contentBn: [
      "একদিন অসহায় একজনকে দেখে আমি দ্বিধা করছিলাম। পাশে থাকা বন্ধু সাহস দিয়ে বলল, 'দিয়ে দাও ভাই! নবীজি (সা.) তো বলেছেন, সদকা করলে সম্পদ কখনো কমে না!'",
      "সঠিক মুহূর্তে সাহস দেওয়া এমন বন্ধুই আসল পথপ্রদর্শক।"
    ],
    contentEn: [
      "When I hesitated to share my last coin with a needy person, my friend smiled and reminded me: 'Give it! The Prophet promised charity never decreases wealth!'",
      "Friends who strengthen your trust in Allah during moments of hesitation are priceless."
    ],
    moralBn: "যে বন্ধু নেক কাজে ও দানে উৎসাহ দেয়, তাকে কখনো ছেড়ো না।",
    moralEn: "Keep friends who gently encourage you toward charity and trust in Allah.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "সহিহ মুসলিম (২৫৮৮) অনুযায়ী সদকা করলে সম্পদের কী হয়?",
      questionEn: "What does charity do to wealth according to Sahih Muslim (2588)?",
      optionsBn: ["সম্পদ কখনো কমে না", "সব শেষ হয়ে যায়", "নষ্ট হয়ে যায়", "চুরি হয়"],
      optionsEn: ["It never decreases wealth", "Everything vanishes", "It spoils", "It gets stolen"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৫৮৮)-এ স্পষ্ট বলা হয়েছে সদকা সম্পদ কমায় না।",
      explanationEn: "Sahih Muslim (2588) assures us charity never decreases wealth."
    }
  },
  {
    id: "gf-28",
    category: "goodFriends",
    titleBn: "যে বন্ধু অন্যের প্রতি দয়া করে, আল্লাহ তার প্রতি দয়া করেন",
    titleEn: "Befriend the Merciful Whom Allah Loves",
    referenceBn: "সহিহ বুখারি (৫৯৯৭) ও সহিহ মুসলিম (২৩১৮)",
    referenceEn: "Sahih al-Bukhari (5997) & Sahih Muslim (2318)",
    summaryBn: "যে ব্যক্তি ছোট বা দুর্বলদের প্রতি দয়া দেখায় না, তার হৃদয় কঠিন—তাই দয়ালু বন্ধু বেছে নাও।",
    summaryEn: "The Prophet said whoever does not show mercy will not be shown mercy.",
    contentBn: [
      "এক বেদুঈন অবাক হয়ে বলল, 'আপনারা কি শিশুদের চুমু দেন? আমরা তো দিই না!'",
      "প্রিয় নবীজি (সা.) তখন বললেন: 'আল্লাহ যদি তোমার অন্তর থেকে দয়া তুলে নেন, তবে আমি কী করতে পারি!'",
      "তাই যারা ছোট শিশু, বৃদ্ধ ও দুর্বলদের সাথে কোমল আচরণ করে—সেই দয়ালু বন্ধুদেরই আপন করে নাও।"
    ],
    contentEn: [
      "When a visitor expressed surprise that the Prophet kissed young children affectionately, the Prophet replied, 'What can I do if Allah has removed mercy from your heart?'",
      "Choose friends whose hearts overflow with mercy toward little kids, elders, and the vulnerable."
    ],
    moralBn: "কঠোর মনের নয়, বরং দয়ালু ও সহানুভূতিশীল বন্ধুদের সাথে থাকো।",
    moralEn: "Keep company with merciful hearts who care gently for the vulnerable.",
    ageGroup: "4-11 years",
    quiz: {
      questionBn: "যে ব্যক্তি অন্যদের প্রতি দয়া করে না, তার ব্যাপারে হাদিস কী বলে?",
      questionEn: "What happens to one who refuses to show mercy?",
      optionsBn: ["তাকে দয়া করা হবে না", "তাকে সম্মান করা হবে", "সবাই ভালোবাসবে", "সে রাজা হবে"],
      optionsEn: ["He will not be shown mercy", "He will be honored", "Everyone loves him", "He becomes king"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি ও মুসলিমে দয়াশীলদের প্রতি আল্লাহর রহমতের কথা বলা হয়েছে।",
      explanationEn: "Sahih al-Bukhari and Muslim teach mercy brings mercy from Allah."
    }
  },
  {
    id: "gf-29",
    category: "goodFriends",
    titleBn: "ভালো বন্ধু কখনো কারো মনে আঘাত দিয়ে হাসে না",
    titleEn: "True Friends Never Bully or Hurt Others",
    referenceBn: "সহিহ বুখারি (১০) ও সহিহ মুসলিম (৪০)",
    referenceEn: "Sahih al-Bukhari (10) & Sahih Muslim (40)",
    summaryBn: "প্রকৃত মুসলিম বন্ধু সে-ই, যার জিহ্বা ও হাত থেকে অন্য সকল মুসলিম নিরাপদ থাকে।",
    summaryEn: "A true Muslim is the one from whose tongue and hand others remain completely safe.",
    contentBn: [
      "নবীজি (সা.) সবচেয়ে সুন্দর সংজ্ঞা দিয়েছেন: প্রকৃত মুসলিম সেই, যার মুখের কথা ও হাতের আঘাত থেকে অন্য সকল মানুষ নিরাপদ থাকে!",
      "তাই যে বন্ধু গালাগাল করে, মারধর করে বা বুলিং করে—তার কাছ থেকে দূরে সরে নিরাপদ ও ভদ্র বন্ধুদের বেছে নাও।"
    ],
    contentEn: [
      "The Prophet gave a crystal-clear standard: 'A Muslim is one from whose tongue and hand other Muslims are safe!'",
      "Avoid bullies who hit or insult; surround yourself with safe, gentle companions."
    ],
    moralBn: "যার কথা ও হাত থেকে সবাই নিরাপদ, তাকেই বন্ধু বানাও।",
    moralEn: "Befriend those whose words and actions keep everyone feeling safe.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী প্রকৃত মুসলিমের কোন দুটি জিনিস থেকে অন্যরা নিরাপদ থাকে?",
      questionEn: "From which two things are others safe with a true Muslim?",
      optionsBn: ["তার জিহ্বা (কথা) ও হাত", "তার বই ও খাতা", "তার ছাতা ও ব্যাগ", "তার সাইকেল ও জুতা"],
      optionsEn: ["His tongue and hand", "Books and pen", "Umbrella and bag", "Bike and shoes"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (১০) ও মুসলিম (৪০)-এ জিহ্বা ও হাতের নিরাপত্তার কথা বলা হয়েছে।",
      explanationEn: "Sahih al-Bukhari (10) and Muslim (40) mention safety from tongue and hand."
    }
  },
  {
    id: "gf-30",
    category: "goodFriends",
    titleBn: "অপচয় ও সময়ের ক্ষতি করা বন্ধু থেকে সতর্ক হও",
    titleEn: "Value Your Time With Productive Friends",
    referenceBn: "সহিহ বুখারি (৬৪১২)",
    referenceEn: "Sahih al-Bukhari (6412)",
    summaryBn: "সুস্থতা ও অবসর সময়—এই দুটি নেয়ামত অনেকেই নষ্ট করে; তাই ভালো কাজে সময় কাটানো বন্ধু বেছে নাও।",
    summaryEn: "Health and free time are precious blessings—befriend those who use them wisely.",
    contentBn: [
      "নবীজি (সা.) বলেছেন: দুটি নেয়ামতের ব্যাপারে বেশিরভাগ মানুষই প্রতারিত হয়—তা হলো সুস্থতা এবং অবসর সময়!",
      "সারাদিন শুধু ফোনে গেম খেলে সময় নষ্ট করা বন্ধুর বদলে এমন বন্ধুদের সাথে মেশো, যারা খেলাধুলার পাশাপাশি পড়াশোনা, বই পড়া, আঁকাআঁকি ও ইবাদতেও সময় দেয়।"
    ],
    contentEn: [
      "The Prophet warned: 'Two blessings many people lose out on are good health and free time!'",
      "Instead of wasting entire days on endless screens, keep friends who enjoy active play, reading, creativity, and prayer."
    ],
    moralBn: "সময়ের মূল্য বোঝে এমন বুদ্ধিমান বন্ধুদের সাথে সময় কাটাও।",
    moralEn: "Choose friends who respect health, learning, and precious free time.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী কোন দুটি নেয়ামতের মূল্য অনেকেই বোঝে না?",
      questionEn: "Which two blessings do many people fail to value properly?",
      optionsBn: ["সুস্থতা ও অবসর সময়", "জুতা ও টুপি", "খেলনা ও গাড়ি", "টিভির রিমোট ও ফোন"],
      optionsEn: ["Health and free time", "Shoes and cap", "Toys and cars", "Remote and phone"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৬৪১২)-এ সুস্থতা ও অবসর সময়ের গুরুত্ব তুলে ধরা হয়েছে।",
      explanationEn: "Sahih al-Bukhari (6412) reminds us to treasure health and free time."
    }
  },
  {
    id: "gf-31",
    category: "goodFriends",
    titleBn: "যারা বিপদে শান্ত ও সহানুভূতিশীল থাকে",
    titleEn: "Friends Who Stand Beside You in Hardship",
    referenceBn: "সহিহ বুখারি (৫৬৪১) ও সহিহ মুসলিম (২৫৭৩)",
    referenceEn: "Sahih al-Bukhari (5641) & Sahih Muslim (2573)",
    summaryBn: "সুখের দিনে অনেকেই বন্ধু হয়, কিন্তু অসুস্থতা ও দুঃখের দিনে যে পাশে থাকে সে-ই আসল বন্ধু।",
    summaryEn: "Anyone smiles in sunny days, yet a true friend consoles you during sickness and trials.",
    contentBn: [
      "যখন আমরা অসুস্থ হই বা পরীক্ষায় মন খারাপ হয়, নবীজি (সা.) শিখিয়েছেন—একটি কাঁটার খোঁচাও মুমিনের গুনাহ মাফ করে দেয়!",
      "যে বন্ধু কঠিন সময়ে তোমাকে ছেড়ে না গিয়ে আল্লাহর রহমতের কথা মনে করিয়ে দেয়, তাকে কখনো হারিয়ে যেতে দিও না।"
    ],
    contentEn: [
      "The Prophet reassured believers that even the prick of a thorn expiates sins and brings Allah's mercy.",
      "Treasure the friend who sits beside you in hard times and reminds your heart of Allah's kindness."
    ],
    moralBn: "দুঃখের দিনে যে বন্ধু পাশে বসে সাহস দেয়, সে-ই প্রকৃত বন্ধু।",
    moralEn: "Value the companion who stays loyal during sickness and hard days.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "প্রকৃত বন্ধুকে কীভাবে চেনা যায়?",
      questionEn: "How do you recognize a true friend?",
      optionsBn: ["কষ্ট ও অসুস্থতার দিনেও যে পাশে থাকে", "যে শুধু পার্টির দিন আসে", "যে বিপদে পালিয়ে যায়", "যে নিয়ে হাসে"],
      optionsEn: ["They stay beside you in hard times", "Only comes to parties", "Runs away", "Laughs at trouble"],
      correctIndex: 0,
      explanationBn: "সত্যিকারের বন্ধু সুখ ও দুঃখ উভয় সময়েই পাশে থাকে ও আল্লাহর কথা মনে করায়।",
      explanationEn: "A genuine friend stays supportive in both ease and difficulty."
    }
  },
  {
    id: "gf-32",
    category: "goodFriends",
    titleBn: "নবীজি (সা.) যে বন্ধুদের একে অপরের অঙ্গের মতো বলেছেন",
    titleEn: "True Friends Feel Like One Body",
    referenceBn: "সহিহ বুখারি (৬০১১) ও সহিহ মুসলিম (২৫৮৬)",
    referenceEn: "Sahih al-Bukhari (6011) & Sahih Muslim (2586)",
    summaryBn: "ভালোবাসা ও সহমর্মিতায় মুমিনরা যেন একটি শরীরের মতো—একটি অংশ ব্যথা পেলে পুরো শরীর ব্যথা অনুভব করে।",
    summaryEn: "Believers in mercy and affection are like one body—when one limb aches, the whole body responds.",
    contentBn: [
      "আমাদের হাতে ছোট্ট একটা কাটা ফুটলে পুরো শরীরই কষ্ট পায় আর মন খারাপ হয়ে যায়।",
      "নবীজি (সা.) বলেছেন: পারস্পরিক ভালোবাসা, দয়া ও সহানুভূতিতে মুমিনদের উপমা হলো একটি দেহের মতো!",
      "তাই এমন বন্ধুদের দল গড়ো, যারা একজনের কষ্টে সবাই মিলে দোয়া করে ও সাহায্য করে।"
    ],
    contentEn: [
      "When one finger gets hurt, your entire body feels concerned and rushes to protect it.",
      "The Prophet said believers in their love, mercy, and sympathy are just like one living body!",
      "Build friendships where everyone cares deeply when one person is hurting."
    ],
    moralBn: "এমন বন্ধুমহল তৈরি করো, যেখানে সবাই একজনের আনন্দে খুশি ও কষ্টে ব্যথিত হয়।",
    moralEn: "Build circles of mutual care where everyone supports each other like one body.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "পারস্পরিক ভালোবাসায় মুমিনদের কীসের সাথে তুলনা করা হয়েছে?",
      questionEn: "What are believers compared to in mutual love and mercy?",
      optionsBn: ["একটি শরীরের মতো", "বিচ্ছিন্ন দ্বীপের মতো", "অচেনা পথিকের মতো", "ঝড়ো হাওয়ার মতো"],
      optionsEn: ["One single body", "Separate islands", "Strangers", "A storm"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৬০১১) ও মুসলিম (২৫৮৬)-এ মুমিনদের এক দেহের উপমা দেওয়া হয়েছে।",
      explanationEn: "Sahih al-Bukhari (6011) and Muslim (2586) compare believers to one body."
    }
  },
  {
    id: "gf-33",
    category: "goodFriends",
    titleBn: "নবীর সুন্নাহর প্রতি ভালোবাসা রাখা বন্ধু",
    titleEn: "A Friend Who Loves the Sunnah of the Prophet",
    referenceBn: "সহিহ বুখারি (১৫) ও সহিহ মুসলিম (৪৪)",
    referenceEn: "Sahih al-Bukhari (15) & Sahih Muslim (44)",
    summaryBn: "যে বন্ধু ডান হাতে খায়, বিসমিল্লাহ বলে ও নবীজিকে (সা.) ভালোবাসে—তার সাথে থাকলে তুমিও সুন্দর সুন্নাহ শিখবে।",
    summaryEn: "A friend who eats with the right hand, says Bismillah, and loves the Prophet inspires you daily.",
    contentBn: [
      "লাঞ্চের সময় ইব্রাহিম সবসময় বসে, 'বিসমিল্লাহ' বলে এবং ডান হাতে খায়—শেষ করে বলে 'আলহামদুলিল্লাহ!'",
      "তাকে দেখে তার বন্ধুরাও আনন্দের সাথে এই সুন্নাহগুলো শিখে ফেলেছে।",
      "নবীজিকে (সা.) ভালোবাসা ঈমানের অংশ; তাই সুন্নাহপ্রেমী বন্ধুরাই সবচেয়ে সুন্দর আদর্শ।"
    ],
    contentEn: [
      "At lunch, Ibrahim always sits, says Bismillah, eats with his right hand, and finishes with Alhamdulillah.",
      "Watching his gentle habit helped his whole table love the Sunnah too.",
      "Surrounding yourself with Sunnah-loving friends keeps faith joyful and natural."
    ],
    moralBn: "যে বন্ধু দৈনন্দিন কাজে নবীজির (সা.) সুন্নাহ অনুসরণ করে, তার সাথে থাকো।",
    moralEn: "Keep friends who practice sweet daily Sunnahs with joy.",
    ageGroup: "3-11 years",
    quiz: {
      questionBn: "খাবার শুরুর সময় একজন সুন্নাহপ্রেমী বন্ধু কী বলে ও কোন হাতে খায়?",
      questionEn: "What does a Sunnah-loving friend do at mealtime?",
      optionsBn: ["বিসমিল্লাহ বলে ডান হাতে খায়", "দাঁড়িয়ে বাম হাতে খায়", "তাড়াহুড়ো করে ফেলে দেয়", "কথা না বলে শুরু করে"],
      optionsEn: ["Says Bismillah and eats with the right hand", "Stands and uses left hand", "Spills food", "Skips saying Bismillah"],
      correctIndex: 0,
      explanationBn: "বিসমিল্লাহ বলে ডান হাতে খাওয়া প্রিয় নবীজির (সা.) সুন্দর সুন্নাহ।",
      explanationEn: "Saying Bismillah and eating with the right hand is a beloved Sunnah."
    }
  },
  {
    id: "gf-34",
    category: "goodFriends",
    titleBn: "নম্র ও ভালো পরামর্শদাতা বন্ধু",
    titleEn: "A Friend Who Gives Gentle, Sincere Advice",
    referenceBn: "সহিহ মুসলিম (৫৫)",
    referenceEn: "Sahih Muslim (55)",
    summaryBn: "নবীজি (সা.) বলেছেন: দ্বীন হলো আন্তরিক কল্যাণকামিতা (নসিহত)—তাই সৎ পরামর্শদাতা বন্ধু খুব দামি।",
    summaryEn: "Religion is sincere advice (nasihah)—value friends who wish your true good.",
    contentBn: [
      "যে বন্ধু সবসময় তোমার ভুল কাজেও হাততালি দেয়, সে আসলে তোমার মঙ্গল চায় না। বরং যে নম্রভাবে একা ডেকে বলে, 'বন্ধু, এটা করলে তোমার ক্ষতি হবে'—সে-ই সত্যিকারের কল্যাণকামী!",
      "সহিহ মুসলিমে নবীজি (সা.) বলেছেন: দ্বীন হলো আন্তরিক কল্যাণকামিতা ও সৎ উপদেশ।",
      "এমন সৎ উপদেশদাতা বন্ধুর কথা মন দিয়ে শোনো।"
    ],
    contentEn: [
      "A friend who cheers when you do something wrong isn't helping you—a real friend pulls you aside gently and advises you sincerely.",
      "The Prophet taught: 'Religion is sincerity (nasihah).' ",
      "Appreciate and listen to friends who care enough to guide you kindly."
    ],
    moralBn: "তোমার ভুলেও যে শুধু হাততালি না দিয়ে ভালো উপদেশ দেয়, সে-ই আসল বন্ধু।",
    moralEn: "Value sincere friends who kindly tell you the truth when you err.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "সহিহ মুসলিম (৫৫)-এ দ্বীনকে কী বলে বর্ণনা করা হয়েছে?",
      questionEn: "What is religion described as in Sahih Muslim (55)?",
      optionsBn: ["আন্তরিক কল্যাণকামিতা (নসিহত)", "শুধু খেলাধুলা", "অহংকার", "মিথ্যা প্রশংসা"],
      optionsEn: ["Sincere advice (nasihah)", "Just play", "Pride", "Flattery"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (৫৫)-এ 'আদ-দীনুন নাসিহা' (দ্বীন হলো কল্যাণকামিতা) বর্ণিত হয়েছে।",
      explanationEn: "Sahih Muslim (55) defines religion as sincerity and goodwill."
    }
  },
  {
    id: "gf-35",
    category: "goodFriends",
    titleBn: "অন্যকে দেখিয়ে ভালো কাজ করা (রিয়া) থেকে দূরে থাকা বন্ধু",
    titleEn: "Befriend Sincere Kids Who Do Good Quietly",
    referenceBn: "সহিহ বুখারি (১) ও সহিহ মুসলিম (১৯০৭)",
    referenceEn: "Sahih al-Bukhari (1) & Sahih Muslim (1907)",
    summaryBn: "যে বন্ধু লোকদেখানো নয়, কেবল আল্লাহর সন্তুষ্টির জন্য ভালো কাজ করে—তাকেই আদর্শ বন্ধু বানাও।",
    summaryEn: "Actions are judged by intentions—value sincere friends who act purely for Allah.",
    contentBn: [
      "সব কাজের ফলাফল নির্ভর করে নিয়তের ওপর! কেউ যদি শুধু প্রশংসা পাওয়ার জন্য দান করে বা নামাজ পড়ে, তাতে বরকত থাকে না।",
      "অথচ একজন খাঁটি বন্ধু গোপনে গরিবকে সাহায্য করে, নীরবে আল্লাহর জন্য নেক কাজ করে।",
      "এমন নিঃস্বার্থ বন্ধুদের সাথে থাকলে তোমার নিয়তও সুন্দর ও পবিত্র থাকবে।"
    ],
    contentEn: [
      "Every deed is rewarded according to its intention! Doing good simply for Allah brings lasting blessings.",
      "A sincere friend quietly helps others and prays purely for Allah, not for applause.",
      "Keeping company with sincere hearts protects your own intentions too."
    ],
    moralBn: "লোকদেখানো নয়, কেবল আল্লাহর সন্তুষ্টির জন্য কাজ করা বন্ধুদের সাথে থাকো।",
    moralEn: "Befriend sincere people whose good deeds seek Allah's pleasure alone.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী সকল কাজের প্রতিদান কীসের ওপর নির্ভর করে?",
      questionEn: "What are all actions judged by according to Sahih al-Bukhari (1)?",
      optionsBn: ["নিয়ত বা উদ্দেশ্যের ওপর", "মানুষের হাততালির ওপর", "পোশাকের দামের ওপর", "সবার চিৎকারের ওপর"],
      optionsEn: ["Intentions", "Applause", "Price of clothes", "Noise"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (১)-এর বিখ্যাত বাণী: ইন্নামাল আমালু বিন-নিয়্যাত।",
      explanationEn: "Sahih al-Bukhari (1) begins with: 'Actions are by intentions.'"
    }
  },
  {
    id: "gf-36",
    category: "goodFriends",
    titleBn: "শিক্ষক ও বড়দের সম্মান করা বন্ধু",
    titleEn: "Friends Who Respect Teachers and Elders",
    referenceBn: "জামে তিরমিজি (১৯১৯, সহিহ)",
    referenceEn: "Jami' at-Tirmidhi (1919, Sahih)",
    summaryBn: "যে বন্ধু ক্লাসে শিক্ষককে বিরক্ত করে না ও বড়দের আদব করে, তার সঙ্গ তোমাকেও ভদ্র বানায়।",
    summaryEn: "A companion who listens politely to teachers inspires excellence and good manners.",
    contentBn: [
      "ক্লাসে যখন শিক্ষক কথা বলেন, তখন কিছু ছেলে পেছনে বসে কাগজ ছুড়ে ও ফিসফিস করে হাসে।",
      "কিন্তু তারিক ও মইনুল মনোযোগ দিয়ে শোনে, প্রশ্ন থাকলে হাত তোলে এবং দেখা হলে সালাম দেয়।",
      "বড়দের সম্মান করা সুন্নাহ—তাই আদবওয়ালা বন্ধুদের পাশেই বসো।"
    ],
    contentEn: [
      "While careless classmates whispered and threw paper, Tariq and Moinul listened respectfully to the teacher and raised their hands politely.",
      "Honoring teachers and elders is a Sunnah—sit right beside respectful classmates."
    ],
    moralBn: "শিক্ষকদের সম্মান করা আদবদার বন্ধুদের পাশে বসে জ্ঞান অর্জন করো।",
    moralEn: "Sit next to classmates who respect teachers and value learning.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "ক্লাসে একজন আদবদার বন্ধু কী করে?",
      questionEn: "What does a respectful friend do in class?",
      optionsBn: ["শিক্ষকের কথা মনোযোগ দিয়ে শোনে", "পেছনে বসে দুষ্টুমি করে", "কাগজের প্লেন ছোড়ে", "অন্যকে বিরক্ত করে"],
      optionsEn: ["Listens attentively to the teacher", "Makes mischief in the back", "Throws paper planes", "Annoys others"],
      correctIndex: 0,
      explanationBn: "বড়দের ও শিক্ষকদের সম্মান করা নবীজির (সা.) শেখানো সুন্দর আদব।",
      explanationEn: "Respecting teachers and elders follows the Prophet's manners."
    }
  },
  {
    id: "gf-37",
    category: "goodFriends",
    titleBn: "নবীজির সাথে আখিরাতে থাকার চাবিকাঠি—সৎ ভালোবাসা",
    titleEn: "A Person Will Be With Those Whom They Love",
    referenceBn: "সহিহ বুখারি (৬১৬৮) ও সহিহ মুসলিম (২৬৪০)",
    referenceEn: "Sahih al-Bukhari (6168) & Sahih Muslim (2640)",
    summaryBn: "মানুষ যাকে ভালোবাসে, কেয়ামতের দিন তার সাথেই থাকবে—তাই আল্লাহভীরু সৎ বন্ধুদের ভালোবাসো।",
    summaryEn: "A person will be gathered on Judgment Day with the ones he truly loves.",
    contentBn: [
      "এক সাহাবি জিজ্ঞাসা করলেন, 'হে আল্লাহর রাসুল, কেয়ামত কবে?' নবীজি বললেন, 'তার জন্য কী প্রস্তুত করেছ?'",
      "সাহাবি বললেন, 'আমার বেশি নফল আমল নেই, তবে আমি আল্লাহ ও তাঁর রাসুলকে ভালোবাসি!'",
      "নবীজি (সা.) মহা-আনন্দদায়ক উত্তর দিলেন: 'তুমি যাকে ভালোবাসো, কেয়ামতে তার সাথেই থাকবে!'",
      "সুতরাং নবীজি (সা.), সাহাবিরা ও সৎ মানুষদের ভালোবাসো এবং তাঁদের মতো বন্ধুদেরই কাছে রাখো।"
    ],
    contentEn: [
      "When a man told the Prophet he had not prepared many extra deeds except his love for Allah and His Messenger, the Prophet gave him unforgettable news:",
      "'You will be with those whom you love!'",
      "Love the Prophet, his noble companions, and righteous friends who walk in their footsteps."
    ],
    moralBn: "তুমি যাদের ভালোবাসবে, আখিরাতে তাদের সাথেই থাকবে—তাই সৎ মানুষদের ভালোবাসো।",
    moralEn: "Because you will be with whom you love, fill your heart with righteous friends.",
    ageGroup: "6-12 years",
    quiz: {
      questionBn: "হাদিস অনুযায়ী কেয়ামতের দিন একজন মানুষ কার সাথে থাকবে?",
      questionEn: "Who will a person be with on Judgment Day?",
      optionsBn: ["যাকে সে ভালোবাসে তার সাথে", "যাকে সে ঘৃণা করে তার সাথে", "একদম একা", "অপরিচিতদের সাথে"],
      optionsEn: ["With those whom he loves", "With those he hates", "Alone", "With strangers"],
      correctIndex: 0,
      explanationBn: "সহিহ বুখারি (৬১৬৮) ও মুসলিম (২৬৪০)-এ 'আল-মারউ মা’আ মান আহাব্বা' সুসংবাদ এসেছে।",
      explanationEn: "Sahih al-Bukhari (6168) and Muslim (2640) promise we will be with whom we love."
    }
  },
  {
    id: "gf-38",
    category: "goodFriends",
    titleBn: "নিন্দা ও দোষারোপ না করা, ক্ষমাশীল বন্ধু",
    titleEn: "A Companion Who Forgives Small Mistakes",
    referenceBn: "সহিহ মুসলিম (২৫৮৮)",
    referenceEn: "Sahih Muslim (2588)",
    summaryBn: "যে বন্ধু ছোটখাটো ভুলে রাগ করে সম্পর্ক ভাঙে না, বরং সহজেই ক্ষমা করে—তাকে কাছে রেখো।",
    summaryEn: "Treasure friends who overlook tiny errors and keep brotherhood warm through forgiveness.",
    contentBn: [
      "মানুষ মাত্রই ভুল করে। এক বন্ধু যদি তোমার সামান্য একটি ভুলেই সারাজীবনের জন্য কথা বন্ধ করে দেয়, তবে বন্ধুত্ব টিকে থাকে না।",
      "কিন্তু যে বন্ধু নম্র হয়ে বলে, 'ব্যাপার না, ভুল হতেই পারে!'—তার সাথে থাকাই স্বস্তিদায়ক।",
      "আল্লাহ ক্ষমাশীলদের সম্মান আরও বাড়িয়ে দেন।"
    ],
    contentEn: [
      "Everyone makes occasional mistakes. A friend who ends brotherhood over one slip leaves you anxious.",
      "A forgiving friend who says, 'No worries, mistakes happen!' keeps friendship strong and peaceful.",
      "Allah always honors those who choose forgiveness."
    ],
    moralBn: "ছোট ভুলে রাগ পুষে না রেখে ক্ষমা করা উদার বন্ধু বেছে নাও।",
    moralEn: "Value forgiving companions who build peace instead of grudges.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "ভুল করে ফেললে একজন ভালো বন্ধু কেমন প্রতিক্রিয়া দেখায়?",
      questionEn: "How does a good friend react when you make an honest mistake?",
      optionsBn: ["নম্রভাবে বুঝিয়ে ক্ষমা করে দেয়", "সবার সামনে চিৎকার করে", "বন্ধুত্ব ভেঙে দেয়", "বদনাম ছড়ায়"],
      optionsEn: ["Explains kindly and forgives", "Shouts in front of all", "Ends the friendship", "Spreads gossip"],
      correctIndex: 0,
      explanationBn: "সহিহ মুসলিম (২৫৮৮)-এ ক্ষমাশীলতার মর্যাদা বর্ণিত হয়েছে।",
      explanationEn: "Sahih Muslim (2588) praises forgiveness and promises honor."
    }
  },
  {
    id: "gf-39",
    category: "goodFriends",
    titleBn: "আল্লাহর কাছে দুআ করে নেককার বন্ধু চাওয়া",
    titleEn: "Asking Allah for Righteous Friends",
    referenceBn: "সূরা আল-ফুরকান (২৫:৭৪)",
    referenceEn: "Surah Al-Furqan (25:74)",
    summaryBn: "ভালো বন্ধু আল্লাহর অনেক বড় নেয়ামত—তাই প্রতিদিন দুআয় সৎ ও পরহেজগার সঙ্গী চাও।",
    summaryEn: "Pray to Allah for righteous companions and a family that cools the eyes.",
    contentBn: [
      "কুরআনে মুমিনদের সুন্দর একটি দুআ শেখানো হয়েছে: 'রাব্বানা হাব লানা মিন আজওয়াজিনা ওয়া জুররিয়্যাতিনা কুররাতা আইয়ুনিও ওয়াজআলনা লিল মুত্তাকিনা ইমামা!'",
      "অর্থাৎ, হে আমাদের রব! আমাদের পরিবার ও সঙ্গীদের আমাদের চোখের শীতলতা বানিয়ে দিন এবং আমাদের মুত্তাকিদের পথপ্রদর্শক করুন।",
      "যখন আমরা নিজেরা ভালো হব এবং আল্লাহর কাছে দুআ করব, তখন আল্লাহ আমাদের জীবনেও চমৎকার সৎ বন্ধু মিলিয়ে দেবেন।"
    ],
    contentEn: [
      "The Quran teaches believers a beautiful prayer (25:74) asking Allah to make our loved ones a comfort to our eyes and lead us among the righteous.",
      "Whenever you sincerely strive to be good and pray to Allah, He guides wonderful righteous companions into your life."
    ],
    moralBn: "নিজেও ভালো বন্ধু হও এবং প্রতিদিন আল্লাহর কাছে নেককার বন্ধুর জন্য দুআ করো।",
    moralEn: "Be a righteous friend yourself and pray for righteous companions daily.",
    ageGroup: "5-12 years",
    quiz: {
      questionBn: "সৎ ও ভালো বন্ধু পাওয়ার জন্য সবচেয়ে সুন্দর আমল কী?",
      questionEn: "What is the best thing to do to gain righteous friends?",
      optionsBn: ["নিজে ভালো হওয়া ও আল্লাহর কাছে দুআ করা", "শুধু অভিযোগ করা", "সবাইকে সন্দেহ করা", "ঘরে লুকিয়ে থাকা"],
      optionsEn: ["Be good yourself and pray to Allah", "Just complain", "Doubt everyone", "Hide alone"],
      correctIndex: 0,
      explanationBn: "সূরা ফুরকান (২৫:৭৪)-এ নেককার সঙ্গ ও পরিবারের জন্য দুআ শেখানো হয়েছে।",
      explanationEn: "Surah Al-Furqan (25:74) teaches praying for righteous companionship."
    }
  },
  {
    id: "gf-40",
    category: "goodFriends",
    titleBn: "বন্ধু নির্বাচন ও ভালো কাজের সাথী হওয়ার চেকলিস্ট",
    titleEn: "Becoming the Friend You Wish to Have",
    referenceBn: "সহিহ বুখারি (১৩) ও সহিহ মুসলিম (৪৫)",
    referenceEn: "Sahih al-Bukhari (13) & Sahih Muslim (45)",
    summaryBn: "সৎ বন্ধু পাওয়ার আগে নিজেকেও সত্যবাদী, বিনয়ী, নামাজি ও দয়ালু বন্ধু হিসেবে গড়ে তোলো।",
    summaryEn: "The surest way to attract noble friends is to become honest, gentle, and prayerful yourself.",
    contentBn: [
      "আমরা সবাই চাই—আমাদের এমন বন্ধু হোক যে সত্য বলে, নামাজের কথা মনে করায়, রাগ করে না, গীবত করে না এবং দুঃখের দিনে পাশে থাকে।",
      "কিন্তু প্রিয় নবীজির (সা.) সুন্দর শিক্ষা হলো: নিজের জন্য যা পছন্দ করো, ভাইয়ের জন্যও তাই পছন্দ করো!",
      "তাই আজ থেকেই আমরা নিজেরাই সবার জন্য আতর বিক্রেতার মতো সুবাস ছড়ানো, বিশ্বস্ত ও হাসিখুশি বন্ধু হয়ে উঠব ইনশাআল্লাহ!"
    ],
    contentEn: [
      "Every child wishes for a friend who is honest, prays on time, stays gentle, never gossips, and stands loyal in hardship.",
      "The Prophet taught us to wish for our brothers what we love for ourselves.",
      "So starting today, let's strive to become that musk-spreading, kind, trustworthy friend for everyone around us—in sha Allah!"
    ],
    moralBn: "তুমি যেমন ভালো বন্ধু চাও, আজ থেকেই নিজে ঠিক তেমনই ভালো বন্ধু হয়ে ওঠো।",
    moralEn: "Become the exact kind, truthful, loyal friend you hope to meet.",
    ageGroup: "4-12 years",
    quiz: {
      questionBn: "আতর বিক্রেতার মতো সৎ বন্ধু পাওয়ার সবচেয়ে সুন্দর উপায় কী?",
      questionEn: "What is the best way to gain noble, caring friends?",
      optionsBn: ["নিজেও সত্যবাদী, বিনয়ী ও ভালো বন্ধু হওয়া", "অন্যদের দোষ খুঁজে বেড়ানো", "সবার সাথে ঝগড়া করা", "হিংসা করা"],
      optionsEn: ["Become truthful, humble, and caring yourself", "Look for others' faults", "Pick fights", "Feel jealous"],
      correctIndex: 0,
      explanationBn: "নিজে সৎ হলে আল্লাহর রহমতে সৎ ও ভালো বন্ধুরাই আমাদের পাশে জুটে যায়।",
      explanationEn: "Practicing kindness and honesty naturally attracts righteous companions."
    }
  }
];
