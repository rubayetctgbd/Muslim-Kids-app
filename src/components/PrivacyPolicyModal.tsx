import React from "react";
import { Shield, X, ExternalLink } from "lucide-react";

interface PrivacyPolicyModalProps {
  language: 'bn' | 'en';
  isBedtime: boolean;
  onClose: () => void;
}

export function PrivacyPolicyModal({ language, isBedtime, onClose }: PrivacyPolicyModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-xl max-h-[85vh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden ${
          isBedtime ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-emerald-100 text-slate-800'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-emerald-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            <h3 className="font-black text-base">
              {language === 'bn' ? 'গোপনীয়তা নীতি (Privacy Policy)' : 'Privacy Policy'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-full hover:bg-white/20 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-3 text-xs sm:text-sm leading-relaxed">
          <p className="font-bold text-emerald-700 dark:text-emerald-300">
            {language === 'bn'
              ? 'MUSLIM KIDS — শিশু ও পরিবারের জন্য নিরাপদ প্ল্যাটফর্ম'
              : 'MUSLIM KIDS — Child & Family Safe Platform'}
          </p>
          <p>
            {language === 'bn'
              ? '১. ব্যক্তিগত তথ্য সংগ্রহ নেই: এই অ্যাপে শিশুদের কোনো অ্যাকাউন্ট, লগইন বা সাইনআপ নেই। আমরা নাম, ঠিকানা, ফোন নম্বর, ইমেইল, ছবি, ভয়েস রেকর্ডিং বা লোকেশন সংগ্রহ করি না। ক্যামেরা, মাইক্রোফোন বা জিপিএস অনুমতি চাওয়া হয় না।'
              : '1. No Personal Data Collected: There is no account, login, or signup for children. We do not collect names, addresses, phone numbers, emails, photos, voice recordings, or location, and we do not request camera, microphone, or GPS permissions.'}
          </p>
          <p>
            {language === 'bn'
              ? '২. ডিভাইসেই সংরক্ষণ: প্রিয় গল্প, অর্জিত তারা (Stars), ব্যাজ, পড়ার পছন্দ ও অফলাইনে সেভ করা অডিও কেবল আপনার নিজের ডিভাইসেই (localStorage / IndexedDB) সংরক্ষিত থাকে। সেটিংস থেকে যেকোনো সময় পরিষ্কার করা যায়।'
              : '2. Local-Only Storage: Favorites, earned stars, badges, display preferences, and saved offline audio stay strictly on your device (localStorage / IndexedDB) and can be cleared anytime from Settings.'}
          </p>
          <p>
            {language === 'bn'
              ? '৩. বিজ্ঞাপন, কুকি ও ট্র্যাকিং নেই: এই অ্যাপে কোনো বিজ্ঞাপন নেটওয়ার্ক, অ্যানালিটিক্স ট্র্যাকার বা বিজ্ঞাপনী কুকি ব্যবহার করা হয় না।'
              : '3. No Ads, Cookies, or Tracking: The app contains zero advertising SDKs, third-party analytics trackers, or tracking cookies.'}
          </p>
          <p>
            {language === 'bn'
              ? '৪. অনলাইন AI ও অডিও প্রক্রিয়াকরণ: নতুন গল্প তৈরি, সার্চ বা অডিও শোনার সময় কেবল নির্বাচিত বিষয় বা গল্পের লেখা আমাদের সার্ভারে সাময়িকভাবে পাঠানো হয় এবং ব্যবহারের পর স্থায়ীভাবে সংরক্ষণ করা হয় না। দয়া করে অনুসন্ধানের ঘরে কোনো ব্যক্তিগত তথ্য লিখবেন না।'
              : '4. Online AI & Audio Processing: When generating a story, searching, or playing narration, only the topic or story text is processed transiently on our server to fulfill the request and is not permanently retained by the app. Please do not type personal information in search or topic boxes.'}
          </p>
          <p>
            {language === 'bn'
              ? '৫. কনটেন্ট নিরাপত্তা ও রিপোর্ট: কোনো গল্পে রেফারেন্সগত ভুল বা অনুপযুক্ত কিছু মনে হলে প্রতিটি গল্পের নিচে থাকা "রিপোর্ট করুন" বাটন থেকে সরাসরি অ্যাপের ভেতর থেকেই রিপোর্ট করা যাবে।'
              : '5. Content Safety & Reporting: If you ever notice an inaccurate reference or anything inappropriate, use the in-app "Report" button available directly inside every story.'}
          </p>
          <p>
            {language === 'bn'
              ? '৬. সম্পূর্ণ বিনামূল্যে: কোনো সাবস্ক্রিপশন ফি বা ইন-অ্যাপ পেমেন্ট নেই। যোগাযোগ বা গোপনীয়তা সংক্রান্ত প্রশ্নের জন্য Google Play Store পেইজে দেওয়া প্রকাশকের ইমেইলে যোগাযোগ করুন।'
              : '6. Completely Free: There are no subscriptions or in-app purchases. For privacy questions or requests, contact the publisher listed on the Google Play Store page.'}
          </p>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
            <a
              href="/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              <span>{language === 'bn' ? 'পূর্ণ ওয়েব পেইজে গোপনীয়তা নীতি দেখুন' : 'Open standalone Privacy Policy page'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
