export type ProductId = 'qurandaily' | 'mindfulmuslim';
export type Shot = { src: string; alt: string };

type Product = {
  id: ProductId;
  name: string;
  path: string;
  /** For search results and link previews. */
  metaTitle: string;
  metaDescription: string;
  category: string;
  /** On the home page. */
  card: { heading: string; text: string; shots: Shot[] };
  heading: string;
  intro: string;
  shots: Shot[];
  features: { title: string; text: string }[];
  gallery: { shot: Shot; caption: string }[];
};

const choose = {
  src: '/img/qurandaily-choose.webp',
  alt: 'QuranDaily page view of Surah Al-Kahf with ayahs 1 to 3 chosen to save',
};
const saved = {
  src: '/img/qurandaily-saved.webp',
  alt: 'QuranDaily list of saved ayahs, with buttons to read or listen to each',
};
const word = {
  src: '/img/qurandaily-word.webp',
  alt: 'QuranDaily showing the meaning and pronunciation of a word in Surah Al-Mulk',
};
const today = {
  src: '/img/mindfulmuslim-today.webp',
  alt: 'Mindful Muslim Today screen with Maghrib in 43 minutes and the five prayer times',
};
const fajr = {
  src: '/img/mindfulmuslim-fajr.webp',
  alt: 'Mindful Muslim Fajr alarm set 10 minutes before Fajr begins',
};
const reminders = {
  src: '/img/mindfulmuslim-reminders.webp',
  alt: 'Mindful Muslim reminder settings for each prayer',
};

export const quranDaily: Product = {
  id: 'qurandaily',
  name: 'QuranDaily',
  path: '/qurandaily/',
  metaTitle: 'QuranDaily | Offline Quran & Verse-Range Bookmarks',
  metaDescription:
    'Read the Quran offline with IndoPak and Madani scripts, bookmark ranges of ayahs, listen to recitation, and explore individual word meanings.',
  category: 'BooksApplication',
  card: {
    heading: 'Read with intention. Return with ease.',
    text: 'Experience the Quran offline and bookmark entire ranges of ayahs, not just individual verses. Save meaningful passages and return to them whenever you wish.',
    shots: [choose, word],
  },
  heading: 'Your Quran. Your pace.',
  intro:
    'A refined Quran reading experience designed for daily connection with the Quran. Read offline, bookmark personalised ranges of ayahs, and explore the meaning of individual words at your own pace.',
  shots: [choose, saved],
  features: [
    {
      title: 'Verse-range bookmarking',
      text: 'Select a starting and ending ayah to bookmark an entire passage. Create meaningful reading portions and revisit them whenever you wish.',
    },
    {
      title: 'Complete Quran',
      text: 'Access all 114 surahs and 30 juz (paras), included within the app.',
    },
    { title: 'Offline reading', text: 'Read the Quran anytime, without an internet connection.' },
    {
      title: 'Flexible reading modes',
      text: 'Read ayah by ayah or explore a surah in a continuous page view.',
    },
    {
      title: 'IndoPak and Madani scripts',
      text: 'Choose the Arabic script that suits your reading preference.',
    },
    {
      title: 'Personalised reading experience',
      text: 'Adjust text size and choose from five colour themes for comfortable reading.',
    },
    {
      title: 'Quran recitation',
      text: 'Listen to six reciters, and choose to keep recitations on your phone for offline playback.',
    },
    {
      title: 'Word-level exploration',
      text: 'Tap a word to discover its English meaning and hear its pronunciation. Meanings are available offline after the first download.',
    },
    {
      title: 'Tajweed guidance',
      text: 'Read with colour-coded Tajweed rules and consult a concise guide to each rule.',
    },
  ],
  gallery: [
    { shot: choose, caption: 'Bookmark a complete range of ayahs' },
    { shot: saved, caption: 'Revisit your saved passages' },
    { shot: word, caption: 'Explore word meanings and pronunciation' },
  ],
};

export const mindfulMuslim: Product = {
  id: 'mindfulmuslim',
  name: 'Mindful Muslim',
  path: '/mindfulmuslim/',
  metaTitle: 'Mindful Muslim | Adaptive Salah Alarms & Reminders',
  metaDescription:
    'Stay mindful and pray on time with adaptive reminders before each prayer begins and ends, plus a Fajr alarm that adjusts with daily prayer times.',
  category: 'LifestyleApplication',
  card: {
    heading: 'Make time for every Salah.',
    text: 'Personalised reminders adapt automatically to the beginning and end of each prayer window, helping you prepare for Salah and pray within its appointed time.',
    shots: [today, fajr],
  },
  heading: 'Stay mindful. Pray on time.',
  intro:
    'An adaptive Salah reminder that automatically aligns your alerts with changing prayer times. Set personalised reminders before each prayer begins and before its time ends, and let Mindful Muslim adjust them throughout the year.',
  shots: [today, fajr],
  features: [
    {
      title: 'Adaptive prayer times',
      text: 'View the daily times for Fajr, Dhuhr, Asr, Maghrib, and Isha, calculated for your selected location.',
    },
    {
      title: 'Pre-prayer reminders',
      text: 'Choose how far in advance to be reminded before each prayer begins. Your reminders adjust automatically as prayer times change.',
    },
    {
      title: 'End-of-prayer reminders',
      text: 'Receive a reminder before a prayer window closes. Mark the prayer as completed to cancel its remaining reminder.',
    },
    {
      title: 'Adaptive Fajr alarm',
      text: 'Set your wake-up alarm relative to Fajr or sunrise. The alarm automatically adjusts to the changing time, without manual daily scheduling.',
    },
    {
      title: 'Personalised calculation settings',
      text: 'Choose your preferred calculation method, Asr rule, and Isha end-time convention.',
    },
    {
      title: 'Local timetable guidance',
      text: 'Calculated prayer times may differ from your mosque’s timetable. Compare the times with your local mosque and follow its guidance if you are unsure.',
    },
  ],
  gallery: [
    { shot: today, caption: 'View today’s prayer schedule' },
    { shot: fajr, caption: 'Schedule an adaptive Fajr alarm' },
    { shot: reminders, caption: 'Personalise reminders for each Salah' },
  ],
};
