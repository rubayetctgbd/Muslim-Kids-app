export interface GuideStep {
  id: string;
  stepNo: number;
  icon: string;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  arabic?: string;
  pronunciationBn?: string;
  pronunciationEn?: string;
  meaningBn?: string;
  meaningEn?: string;
  referenceBn: string;
  referenceEn: string;
  noteBn?: string;
  noteEn?: string;
}

export const WUDU_STEPS_SALAFI: GuideStep[] = [
  {
    id: "wudu-1",
    stepNo: 1,
    icon: "🤍",
    titleBn: "অন্তরে নিয়ত ও ‘বিসমিল্লাহ’ বলা",
    titleEn: "Intention in the Heart & Saying Bismillah",
    descriptionBn: "ওজুর আগে মুখে কোনো আরবি বাক্য উচ্চারণ না করে অন্তরে শুধু ওজু করার ইচ্ছা (নিয়ত) করতে হবে। এরপর ‘বিসমিল্লাহ’ বলে ওজু শুরু করতে হবে।",
    descriptionEn: "Make intention silently in your heart (no spoken formula is established), then begin by saying Bismillah.",
    arabic: "بِسْمِ اللَّهِ",
    pronunciationBn: "বিসমিল্লাহ",
    pronunciationEn: "Bismillah",
    meaningBn: "আল্লাহর নামে শুরু করছি।",
    meaningEn: "In the name of Allah.",
    referenceBn: "সহিহ বুখারি: ১ (নিয়ত) ও সুনানে আবু দাউদ: ১০১ (সহিহ আলবানি)",
    referenceEn: "Sahih al-Bukhari 1 & Sunan Abi Dawud 101 (Sahih)"
  },
  {
    id: "wudu-2",
    stepNo: 2,
    icon: "🙌",
    titleBn: "দুই হাত কবজি পর্যন্ত ৩ বার ধোয়া",
    titleEn: "Wash Both Hands up to the Wrists 3 Times",
    descriptionBn: "ডান হাত দিয়ে শুরু করে উভয় হাতের কবজি ও আঙুলের ফাঁকসহ ভালোভাবে ৩ বার ধুতে হবে।",
    descriptionEn: "Wash both hands thoroughly up to the wrists, including between the fingers, three times.",
    referenceBn: "সহিহ বুখারি: ১৫৯, সহিহ মুসলিম: ২২৬",
    referenceEn: "Sahih al-Bukhari 159, Sahih Muslim 226"
  },
  {
    id: "wudu-3",
    stepNo: 3,
    icon: "💧",
    titleBn: "এক আজলা পানিতে কুলি ও নাকে পানি দেওয়া (৩ বার)",
    titleEn: "Rinse Mouth & Nose from One Handful (3 Times)",
    descriptionBn: "ডান হাতে পানি নিয়ে অর্ধেক মুখে দিয়ে কুলি করতে হবে এবং বাকি অর্ধেক নাকে দিয়ে বাম হাত দিয়ে নাক ঝেড়ে পরিষ্কার করতে হবে। এভাবে ৩ বার করা সুন্নাহ।",
    descriptionEn: "Take water in your right hand to rinse your mouth and sniff water into your nose, blowing it out with your left hand. Repeat three times.",
    referenceBn: "সহিহ বুখারি: ১৮৫, সহিহ মুসলিম: ২৩৫",
    referenceEn: "Sahih al-Bukhari 185, Sahih Muslim 235"
  },
  {
    id: "wudu-4",
    stepNo: 4,
    icon: "✨",
    titleBn: "সম্পূর্ণ মুখমণ্ডল ৩ বার ধোয়া",
    titleEn: "Wash the Entire Face 3 Times",
    descriptionBn: "কপালের চুলের গোড়া থেকে থুতনির নিচ পর্যন্ত এবং এক কানের লতি থেকে অন্য কানের লতি পর্যন্ত পুরো মুখমণ্ডল ভালোভাবে ৩ বার ধুতে হবে।",
    descriptionEn: "Wash the entire face from the hairline to under the chin and from ear to ear three times.",
    referenceBn: "সূরা আল-মায়িদাহ: ৬; সহিহ বুখারি: ১৫৯",
    referenceEn: "Surah Al-Ma'idah 5:6; Sahih al-Bukhari 159"
  },
  {
    id: "wudu-5",
    stepNo: 5,
    icon: "💪",
    titleBn: "কনুইসহ দুই হাত ৩ বার ধোয়া",
    titleEn: "Wash Both Arms Including Elbows 3 Times",
    descriptionBn: "প্রথমে ডান হাত আঙুলের ডগা থেকে কনুইসহ ৩ বার এবং এরপর বাম হাত আঙুলের ডগা থেকে কনুইসহ ৩ বার ধুতে হবে।",
    descriptionEn: "Wash the right arm from fingertips including the elbow 3 times, then the left arm 3 times.",
    referenceBn: "সূরা আল-মায়িদাহ: ৬; সহিহ বুখারি: ১৫৯",
    referenceEn: "Surah Al-Ma'idah 5:6; Sahih al-Bukhari 159"
  },
  {
    id: "wudu-6",
    stepNo: 6,
    icon: "🌿",
    titleBn: "একবার মাথা ও কান মাসেহ করা",
    titleEn: "Wipe the Head and Ears Once",
    descriptionBn: "ভেজা দুই হাত মাথার সামনের দিক থেকে পেছনের ঘাড় পর্যন্ত নিয়ে আবার সামনের দিকে ফিরিয়ে এনে একবার পুরো মাথা মাসেহ করতে হবে। এরপর সেই একই ভেজা আঙুল দিয়ে দুই কানের ভেতর (তর্জনী দিয়ে) ও বাইরে (বৃদ্ধাঙ্গুলি দিয়ে) মাসেহ করতে হবে। গর্দান মাসেহ করার কোনো সহিহ প্রমাণ নেই।",
    descriptionEn: "Wipe both wet hands from the front of the head to the back and return to the front once. Then wipe inside the ears with index fingers and behind them with thumbs. Wiping the neck is not established in Sahih Hadith.",
    referenceBn: "সহিহ বুখারি: ১৮৫; সুনানে আবু দাউদ: ১২১ (সহিহ)",
    referenceEn: "Sahih al-Bukhari 185; Sunan Abi Dawud 121 (Sahih)",
    noteBn: "গর্দান মাসেহ করা সুন্নাহ দ্বারা প্রমাণিত নয়, তাই তা বর্জন করতে হবে।",
    noteEn: "Wiping the neck is not authentically established from the Prophet (pbuh)."
  },
  {
    id: "wudu-7",
    stepNo: 7,
    icon: "🦶",
    titleBn: "টাখনুসহ দুই পা ৩ বার ধোয়া",
    titleEn: "Wash Both Feet Including Ankles 3 Times",
    descriptionBn: "প্রথমে ডান পা টাখনু ও গোড়ালিসহ ৩ বার, এরপর বাম পা টাখনু ও গোড়ালিসহ ৩ বার ধুতে হবে। বাম হাতের কনিষ্ঠ আঙুল দিয়ে পায়ের আঙুলের ফাঁক খেলাল করা সুন্নাহ।",
    descriptionEn: "Wash the right foot including ankles and heels 3 times, then the left foot 3 times, wiping between the toes.",
    referenceBn: "সহিহ বুখারি: ১৫৯, ১৬৩; সুনানে আবু দাউদ: ১৪৮ (সহিহ)",
    referenceEn: "Sahih al-Bukhari 159, 163; Sunan Abi Dawud 148 (Sahih)"
  },
  {
    id: "wudu-8",
    stepNo: 8,
    icon: "🤲",
    titleBn: "ওজু শেষের সহিহ দোয়া পড়া",
    titleEn: "Recite the Authentic Post-Wudu Dua",
    descriptionBn: "ওজু শেষ করে এই দোয়া পড়লে জান্নাতের আটটি দরজাই খুলে দেওয়া হয়।",
    descriptionEn: "Reciting this supplication after completing Wudu opens all eight gates of Paradise.",
    arabic: "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ ۝ اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ",
    pronunciationBn: "আশহাদু আল লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু লা শারীকা লাহু, ওয়া আশহাদু আন্না মুহাম্মাদান আবদুহু ওয়া রাসূলুহু। আল্লাহুম্মাজ‘আলনী মিনাত-তাওয়াবীনা ওয়াজ‘আলনী মিনাল মুতাতাহ্হিরীন।",
    pronunciationEn: "Ashhadu alla ilaha illallahu wahdahu la sharika lahu, wa ashhadu anna Muhammadan abduhu wa rasuluh. Allahummaj'alni minat-tawwabina waj'alni minal-mutatahhirin.",
    meaningBn: "আমি সাক্ষ্য দিচ্ছি যে আল্লাহ ছাড়া কোনো সত্য ইলাহ নেই, তিনি একক ও তাঁর কোনো শরীক নেই। আরও সাক্ষ্য দিচ্ছি যে মুহাম্মাদ (সা.) তাঁর বান্দা ও রাসূল। হে আল্লাহ! আমাকে তওবাকারী ও পবিত্রতা অর্জনকারীদের অন্তর্ভুক্ত করুন।",
    meaningEn: "I testify none deserves worship except Allah alone without partner, and Muhammad is His servant and Messenger. O Allah, make me among those who repent and purify themselves.",
    referenceBn: "সহিহ মুসলিম: ২৩৪ ও জামে তিরমিযি: ৫৫ (সহিহ)",
    referenceEn: "Sahih Muslim 234 & Jami' at-Tirmidhi 55 (Sahih)"
  }
];

export const SALAH_STEPS_SALAFI: GuideStep[] = [
  {
    id: "salah-1",
    stepNo: 1,
    icon: "🧭",
    titleBn: "কিবলামুখী হয়ে দাঁড়ানো ও অন্তরে নিয়ত করা",
    titleEn: "Face the Qiblah & Intend in the Heart",
    descriptionBn: "পবিত্র শরীর, পোশাক ও জায়গা নিয়ে কিবলার দিকে ফিরে দাঁড়াতে হবে। মুখে কোনো নিয়ত (যেমন ‘নাওয়াইতু আন উসাল্লিয়া...’) না বলে শুধু অন্তরে কোন ওয়াক্তের নামাজ পড়ছি তার নিয়ত করতে হবে।",
    descriptionEn: "Stand facing the Qiblah in a clean place. Make the intention silently in your heart—verbalizing the intention is not from the Sunnah.",
    referenceBn: "সহিহ বুখারি: ১ ও ৩৯৪",
    referenceEn: "Sahih al-Bukhari 1 & 394"
  },
  {
    id: "salah-2",
    stepNo: 2,
    icon: "🙌",
    titleBn: "তাকবিরে তাহরিমা ও রফউল ইয়াদাইন (হাত ওঠানো)",
    titleEn: "Takbiratul Ihram & Raising Hands (Raf'ul Yadayn)",
    descriptionBn: "দুই হাতের আঙুল স্বাভাবিকভাবে খুলে কাঁধ অথবা কানের লতি বরাবর তুলে ‘আল্লাহু আকবার’ বলে নামাজ শুরু করতে হবে।",
    descriptionEn: "Raise both hands up to the shoulders or earlobes (Raf'ul Yadayn) and say 'Allahu Akbar' to enter the prayer.",
    arabic: "اللَّهُ أَكْبَرُ",
    pronunciationBn: "আল্লাহু আকবার",
    pronunciationEn: "Allahu Akbar",
    meaningBn: "আল্লাহ সর্বশ্রেষ্ঠ।",
    meaningEn: "Allah is the Greatest.",
    referenceBn: "সহিহ বুখারি: ৭৩৫, ৭৩৭; সহিহ মুসলিম: ৩৯০",
    referenceEn: "Sahih al-Bukhari 735, 737; Sahih Muslim 390"
  },
  {
    id: "salah-3",
    stepNo: 3,
    icon: "🤲",
    titleBn: "বুকের ওপর ডান হাত বাম হাতের ওপর রাখা",
    titleEn: "Place Right Hand Over Left on the Chest",
    descriptionBn: "ডান হাত বাম হাতের কবজি ও বাহুর ওপর রেখে বুকের ওপর বাঁধতে হবে এবং সিজদার স্থানের দিকে বিনম্র দৃষ্টি রাখতে হবে।",
    descriptionEn: "Place the right hand over the left hand, wrist, and forearm upon the chest, keeping your gaze humbly on the place of prostration.",
    referenceBn: "সহিহ ইবনে খুযাইমাহ: ৪৭৯; সুনানে আবু দাউদ: ৭৫৯ (সহিহ আলবানি)",
    referenceEn: "Sahih Ibn Khuzaymah 479; Sunan Abi Dawud 759 (Sahih)",
    noteBn: "নারী ও পুরুষ উভয়ের নামাজের পদ্ধতি একই—বুকের ওপর হাত বাঁধা সহিহ সুন্নাহ।",
    noteEn: "In authentic Sunnah, both boys and girls follow the same prayer posture, placing hands on the chest."
  },
  {
    id: "salah-4",
    stepNo: 4,
    icon: "🌟",
    titleBn: "ছানা (শুরুর দোয়া) পড়া",
    titleEn: "Recite the Opening Supplication (Sana)",
    descriptionBn: "চুপেচুপে ছানা পড়তে হবে। ছোটদের জন্য ‘সুবহানাকা আল্লাহুম্মা...’ পড়া খুব সহজ এবং সহিহ হাদিসে প্রমাণিত।",
    descriptionEn: "Silently recite the opening supplication. 'Subhanakallahumma...' is easy and authentic for children.",
    arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَىٰ جَدُّكَ وَلَا إِلَٰهَ غَيْرُكَ",
    pronunciationBn: "সুবহানাকা আল্লাহুম্মা ওয়া বিহামদিকা, ওয়া তাবারাকাসমুকা, ওয়া তা‘আলা জাদ্দুকা, ওয়া লা ইলাহা গাইরুক।",
    pronunciationEn: "Subhanakallahumma wa bihamdika, wa tabarakasmuka, wa ta'ala jadduka, wa la ilaha ghairuk.",
    meaningBn: "হে আল্লাহ! আপনি পবিত্র ও প্রশংসাময়, আপনার নাম বরকতময়, আপনার মর্যাদা সুউচ্চ এবং আপনি ছাড়া কোনো সত্য ইলাহ নেই।",
    meaningEn: "Glory and praise be to You, O Allah; blessed is Your name, exalted is Your majesty, and there is no deity worthy of worship except You.",
    referenceBn: "সুনানে আবু দাউদ: ৭৭৫, ৭৭৬ (সহিহ); বিকল্প: আল্লাহুম্মা বা‘ইদ বাইনী... (বুখারি: ৭৪৪)",
    referenceEn: "Sunan Abi Dawud 775, 776 (Sahih); or Allahumma ba'id bayni (Bukhari 744)"
  },
  {
    id: "salah-5",
    stepNo: 5,
    icon: "📖",
    titleBn: "আউজুবিল্লাহ, বিসমিল্লাহ ও সূরা আল-ফাতিহা (জোরে ‘আমীন’)",
    titleEn: "Surah Al-Fatiha (Mandatory) & Saying Ameen Aloud",
    descriptionBn: "মনে মনে ‘আউজুবিল্লাহ’ ও ‘বিসমিল্লাহ’ বলে সূরা আল-ফাতিহা পড়তে হবে। ইমামের পেছনে থাকলেও প্রতিটি রাকাতে সূরা ফাতিহা পড়া ফরজ/ওয়াজিব। জেহরি (সশব্দ) নামাজে ‘ওয়ালাদ-দাল্লীন’-এর পর সবাইকে জোরে ‘আমীন’ বলতে হবে। এরপর কুরআন থেকে অন্য কোনো সূরা বা কিছু আয়াত পড়তে হবে।",
    descriptionEn: "Quietly say Ta'awwuz and Bismillah, then recite Surah Al-Fatiha in every rak'ah—including behind the Imam. In loud prayers, say 'Ameen' aloud after Al-Fatiha. Then recite another Surah in the first two rak'ahs.",
    arabic: "آمِينَ",
    pronunciationBn: "আমীন",
    pronunciationEn: "Ameen",
    meaningBn: "হে আল্লাহ! কবুল করুন।",
    meaningEn: "O Allah, accept our prayer.",
    referenceBn: "সহিহ বুখারি: ৭৫৬ (ফাতিহা ছাড়া নামাজ হয় না), ৭৮০ (জোরে আমীন); সহিহ মুসলিম: ৩৯৪",
    referenceEn: "Sahih al-Bukhari 756, 780; Sahih Muslim 394"
  },
  {
    id: "salah-6",
    stepNo: 6,
    icon: "🙇",
    titleBn: "রফউল ইয়াদাইন করে রুকু করা",
    titleEn: "Raf'ul Yadayn & Bowing into Ruku",
    descriptionBn: "রুকুতে যাওয়ার সময় দুই হাত কাঁধ বা কান পর্যন্ত তুলে (রফউল ইয়াদাইন) ‘আল্লাহু আকবার’ বলে রুকু করতে হবে। পিঠ ও মাথা সোজা রেখে দুই হাত দিয়ে দুই হাঁটু আঁকড়ে ধরতে হবে এবং কমপক্ষে ৩ বার তাসবিহ পড়তে হবে।",
    descriptionEn: "Raise hands to shoulders/ears saying 'Allahu Akbar' and bow with a flat, straight back, gripping the knees firmly. Recite the tasbih at least 3 times calmly.",
    arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
    pronunciationBn: "সুবহানা রাব্বিয়াল আযীম (৩ বার)",
    pronunciationEn: "Subhana Rabbiyal-Azim (3x)",
    meaningBn: "মহান প্রতিপালকের পবিত্রতা ঘোষণা করছি।",
    meaningEn: "Glory be to my Lord, the Magnificent.",
    referenceBn: "সহিহ বুখারি: ৭৩৫ (রফউল ইয়াদাইন); সহিহ মুসলিম: ৭৭২ (তাসবিহ)",
    referenceEn: "Sahih al-Bukhari 735; Sahih Muslim 772"
  },
  {
    id: "salah-7",
    stepNo: 7,
    icon: "🧍",
    titleBn: "রুকু থেকে রফউল ইয়াদাইনসহ সোজা হয়ে দাঁড়ানো (কাওমা)",
    titleEn: "Rise Upright with Raf'ul Yadayn (Qawmah)",
    descriptionBn: "রুকু থেকে ওঠার সময় পুনরায় দুই হাত কাঁধ/কান পর্যন্ত তুলে (রফউল ইয়াদাইন) ‘সামি‘আল্লাহু লিমান হামিদাহ’ বলে একদম সোজা ও স্থির হয়ে দাঁড়াতে হবে এবং ‘রাব্বানা ওয়া লাকাল হামদ’ বলতে হবে।",
    descriptionEn: "Rise fully upright from Ruku while raising both hands again, saying 'Sami'Allahu liman hamidah', then 'Rabbana wa lakal hamd' with calm stillness.",
    arabic: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ ۝ رَبَّنَا وَلَكَ الْحَمْدُ",
    pronunciationBn: "সামি‘আল্লাহু লিমান হামিদাহ — রাব্বানা ওয়া লাকাল হামদ",
    pronunciationEn: "Sami'Allahu liman hamidah — Rabbana wa lakal hamd",
    meaningBn: "আল্লাহ তার প্রশংসা শোনেন যে তাঁর প্রশংসা করে। হে আমাদের রব! সমস্ত প্রশংসা আপনারই জন্য।",
    meaningEn: "Allah hears those who praise Him. Our Lord, to You belongs all praise.",
    referenceBn: "সহিহ বুখারি: ৭৩৫, ৭৩৮, ৭৮৯",
    referenceEn: "Sahih al-Bukhari 735, 738, 789"
  },
  {
    id: "salah-8",
    stepNo: 8,
    icon: "🌿",
    titleBn: "সিজদা (৭টি অঙ্গ জমিনে রেখে স্থির হয়ে)",
    titleEn: "Prostration (Sujud on 7 Bones)",
    descriptionBn: "‘আল্লাহু আকবার’ বলে সিজদায় যেতে হবে (সহিহ সুন্নাহ অনুযায়ী হাত আগে মাটিতে রাখা অথবা সহজভাবে যাওয়া)। ৭টি অঙ্গ মাটিতে থাকবে: কপাল ও নাক, দুই হাতের তালু, দুই হাঁটু এবং দুই পায়ের আঙুল (কিবলামুখী)। কনুই মাটি থেকে ওপরে থাকবে এবং কমপক্ষে ৩ বার তাসবিহ পড়তে হবে।",
    descriptionEn: "Say 'Allahu Akbar' and prostrate on 7 bones: forehead with nose, both palms, both knees, and toes facing Qiblah. Keep forearms lifted off the ground and recite tasbih at least 3 times.",
    arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَىٰ",
    pronunciationBn: "সুবহানা রাব্বিয়াল আ‘লা (৩ বার)",
    pronunciationEn: "Subhana Rabbiyal-A'la (3x)",
    meaningBn: "সর্বোচ্চ প্রতিপালকের পবিত্রতা ঘোষণা করছি।",
    meaningEn: "Glory be to my Lord, the Most High.",
    referenceBn: "সহিহ বুখারি: ৮১২ (৭ অঙ্গ); সহিহ মুসলিম: ৭৭২; সুনানে আবু দাউদ: ৮৪০ (সহিহ)",
    referenceEn: "Sahih al-Bukhari 812; Sahih Muslim 772; Sunan Abi Dawud 840"
  },
  {
    id: "salah-9",
    stepNo: 9,
    icon: "🕯️",
    titleBn: "দুই সিজদার মাঝখানে বসা (জালসা) ও দ্বিতীয় সিজদা",
    titleEn: "Sit Between the Two Prostrations & Second Sujud",
    descriptionBn: "‘আল্লাহু আকবার’ বলে বাম পায়ের ওপর বসে ডান পা খাড়া রেখে শান্তভাবে ‘রাব্বিগফির লী’ পড়তে হবে। এরপর আবার ‘আল্লাহু আকবার’ বলে দ্বিতীয় সিজদা করতে হবে।",
    descriptionEn: "Sit calmly on the left foot with the right foot upright and say 'Rabbighfir li'. Then say 'Allahu Akbar' and perform the second prostration.",
    arabic: "رَبِّ اغْفِرْ لِي ۝ رَبِّ اغْفِرْ لِي",
    pronunciationBn: "রাব্বিগফির লী, রাব্বিগফির লী",
    pronunciationEn: "Rabbighfir li, Rabbighfir li",
    meaningBn: "হে আমার রব! আমাকে ক্ষমা করুন।",
    meaningEn: "O my Lord, forgive me.",
    referenceBn: "সুনানে আবু দাউদ: ৮৫০, সুনানে ইবনে মাজাহ: ৮৯৭ (সহিহ)",
    referenceEn: "Sunan Abi Dawud 850, Sunan Ibn Majah 897 (Sahih)"
  },
  {
    id: "salah-10",
    stepNo: 10,
    icon: "☝️",
    titleBn: "তাশাহ্হুদ, আঙুল নাড়ানো ও ৩য় রাকাতে রফউল ইয়াদাইন",
    titleEn: "Tashahhud, Index Finger & Raf'ul Yadayn on Rising",
    descriptionBn: "২য় রাকাত শেষে বসে (ইফতিরাস) আত্তাহিয়্যাতু পড়তে হবে। এ সময় ডান হাতের তর্জনী (শাহাদাত আঙুল) কিবলামুখী তুলে দোয়ার সময় নাড়ানো/ইশারা করা সুন্নাহ। ৩ বা ৪ রাকাতের নামাজে ২য় রাকাত থেকে ওঠার সময় পুনরায় রফউল ইয়াদাইন করতে হবে। শেষ বৈঠকে (তাওয়াররুক) বাম পা ডান পায়ের নিচে দিয়ে বের করে বসা সুন্নাহ।",
    descriptionEn: "After the 2nd rak'ah, sit (Iftirash) and recite At-Tahiyyat while pointing/gently moving the right index finger. In 3 or 4 rak'ah prayers, raise hands (Raf'ul Yadayn) when rising for the 3rd rak'ah. In the final sitting, sit in Tawarruk.",
    arabic: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
    pronunciationBn: "আত্তাহিয়্যাতু লিল্লাহি ওয়াস-সালাওয়াতু ওয়াত-তায়্যিবাত। আসসালামু আলাইকা আইয়্যুহান নাবিয়্যু ওয়া রাহমাতুল্লাহি ওয়া বারাকাতুহ। আসসালামু আলাইনা ওয়া আলা ইবাদিল্লাহিস সালিহীন। আশহাদু আল লা ইলাহা ইল্লাল্লাহু ওয়া আশহাদু আন্না মুহাম্মাদান আবদুহু ওয়া রাসূলুহ।",
    pronunciationEn: "At-tahiyyatu lillahi was-salawatu wat-tayyibat. Assalamu alaika ayyuhan-nabiyyu wa rahmatullahi wa barakatuh. Assalamu alaina wa ala ibadillahis-salihin. Ashhadu alla ilaha illallahu wa ashhadu anna Muhammadan abduhu wa rasuluh.",
    referenceBn: "সহিহ বুখারি: ৭৩৯ (৩য় রাকাতে রফউল ইয়াদাইন), ৮২৮ (তাওয়াররুক), ৮৩১ (তাশাহ্হুদ); সহিহ মুসলিম: ৫৮০",
    referenceEn: "Sahih al-Bukhari 739, 828, 831; Sahih Muslim 580"
  },
  {
    id: "salah-11",
    stepNo: 11,
    icon: "✨",
    titleBn: "দরুদ ইব্রাহিম, সালামের আগের দোয়া ও দুই দিকে সালাম",
    titleEn: "Durood Ibrahim, Closing Dua & Two Salams",
    descriptionBn: "শেষ বৈঠকে তাশাহ্হুদের পর দরুদ ইব্রাহিম পড়তে হবে। এরপর সালামের আগে জাহান্নাম ও দাজ্জালের ফিতনা থেকে আশ্রয় চাওয়ার সহিহ দোয়া পড়ে প্রথমে ডান দিকে ও পরে বাম দিকে মুখ ঘুরিয়ে সালাম ফিরাতে হবে।",
    descriptionEn: "Recite Durood Ibrahim and the authentic protection supplication before finishing with Salam to the right and then to the left.",
    arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
    pronunciationBn: "আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ (ডানে ও বামে)",
    pronunciationEn: "Assalamu alaikum wa rahmatullah (right & left)",
    meaningBn: "আপনাদের ওপর আল্লাহর শান্তি ও রহমত বর্ষিত হোক।",
    meaningEn: "Peace and mercy of Allah be upon you.",
    referenceBn: "সহিহ বুখারি: ৩৩৭০ (দরুদ); সহিহ মুসলিম: ৫৮২ (সালাম), ৫৮৮ (সালামের আগের দোয়া)",
    referenceEn: "Sahih al-Bukhari 3370; Sahih Muslim 582, 588"
  }
];

export const POST_SALAH_ADHKAR_SALAFI: GuideStep[] = [
  {
    id: "adhkar-1",
    stepNo: 1,
    icon: "🤍",
    titleBn: "৩ বার ইস্তিগফার ও আল্লাহুম্মা আন্তাস-সালাম",
    titleEn: "Istighfar (3x) & Allahumma Antas-Salam",
    descriptionBn: "সালাম ফিরানোর পরপরই সম্মিলিত মোনাজাত নয়; বরং প্রত্যেকে নিজে নিজে এই সহিহ জিকিরগুলো পড়বে।",
    descriptionEn: "Right after Salam, each person recites these authentic adhkar individually (collective raised-hand dua is not established after fard salah).",
    arabic: "أَسْتَغْفِرُ اللَّهَ (٣ مرات) ۝ اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
    pronunciationBn: "আস্তাগফিরুল্লাহ (৩ বার)। আল্লাহুম্মা আন্তাস-সালামু ওয়া মিনকাস-সালামু তাবারাকতা ইয়া যাল-জালালি ওয়াল-ইকরাম।",
    pronunciationEn: "Astaghfirullah (3x). Allahumma antas-salamu wa minkas-salam, tabarakta ya dhal-jalali wal-ikram.",
    meaningBn: "আমি আল্লাহর কাছে ক্ষমা চাই। হে আল্লাহ! আপনিই শান্তি, আপনার থেকেই শান্তি আসে; আপনি বরকতময়, হে মহিমা ও সম্মানের অধিকারী।",
    meaningEn: "I seek Allah's forgiveness. O Allah, You are Peace and from You comes peace; blessed are You, Possessor of majesty and honor.",
    referenceBn: "সহিহ মুসলিম: ৫৯১",
    referenceEn: "Sahih Muslim 591"
  },
  {
    id: "adhkar-2",
    stepNo: 2,
    icon: "📿",
    titleBn: "তাসবিহাতে ফাতিমা (৩৩ + ৩৩ + ৩৩ + ১)",
    titleEn: "Tasbih after Salah (33x, 33x, 33x + 1)",
    descriptionBn: "ডান হাতের আঙুলের গিরায় গুনে ৩৩ বার সুবহানাল্লাহ, ৩৩ বার আলহামদুলিল্লাহ, ৩৩ বার আল্লাহু আকবার এবং ১০০তম বারে নিচের কালিমা পড়তে হবে।",
    descriptionEn: "Count on the fingers of your right hand: SubhanAllah 33x, Alhamdulillah 33x, Allahu Akbar 33x, and complete 100 with La ilaha illallah...",
    arabic: "سُبْحَانَ اللَّهِ (٣٣) • الْحَمْدُ لِلَّهِ (٣٣) • اللَّهُ أَكْبَرُ (٣٣) ۝ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
    pronunciationBn: "সুবহানাল্লাহ (৩৩), আলহামদুলিল্লাহ (৩৩), আল্লাহু আকবার (৩৩), এবং শেষে: লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু লা শারীকা লাহু লাহুল মুলকু ওয়া লাহুল হামদু ওয়া হুয়া আলা কুল্লি শাইয়িন কাদীর।",
    pronunciationEn: "SubhanAllah (33), Alhamdulillah (33), Allahu Akbar (33), and once: La ilaha illallahu wahdahu la sharika lahu...",
    referenceBn: "সহিহ মুসলিম: ৫৯৭; সুনানে আবু দাউদ: ১৫০৬ (ডান হাতে গণনা)",
    referenceEn: "Sahih Muslim 597; Sunan Abi Dawud 1506"
  },
  {
    id: "adhkar-3",
    stepNo: 3,
    icon: "🛡️",
    titleBn: "প্রতিটি ফরজ সালাতের পর আয়াতুল কুরসি",
    titleEn: "Ayat al-Kursi After Every Obligatory Prayer",
    descriptionBn: "প্রত্যেক ফরজ নামাজের পর আয়াতুল কুরসি পড়লে জান্নাতে প্রবেশে মৃত্যু ছাড়া আর কোনো বাধা থাকে না।",
    descriptionEn: "Whoever recites Ayat al-Kursi after every fard prayer, nothing stands between them and Paradise except death.",
    arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ...",
    pronunciationBn: "আল্লাহু লা ইলাহা ইল্লা হুয়াল হাইয়্যুল কাইয়্যূম... (সূরা আল-বাকারা: ২৫৫)",
    pronunciationEn: "Allahu la ilaha illa huwal-hayyul-qayyum... (Surah Al-Baqarah 2:255)",
    referenceBn: "সুনানে নাসাঈ আল-কুবরা: ৯৮৪৮ (সহিহ আলবানি)",
    referenceEn: "Sunan an-Nasa'i al-Kubra 9848 (Sahih)"
  }
];
