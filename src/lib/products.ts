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
  alt: 'MindfulMuslim Today screen with Maghrib in 43 minutes and the five prayer times',
};
const fajr = {
  src: '/img/mindfulmuslim-fajr.webp',
  alt: 'MindfulMuslim Fajr alarm set 10 minutes before Fajr begins',
};
const reminders = {
  src: '/img/mindfulmuslim-reminders.webp',
  alt: 'MindfulMuslim reminder settings for each prayer',
};

export const quranDaily: Product = {
  id: 'qurandaily',
  name: 'QuranDaily',
  path: '/qurandaily/',
  metaTitle: 'QuranDaily: offline Quran app with ayah bookmarks',
  metaDescription:
    'Read the whole Quran offline on Android, in IndoPak or Madani script. Save a range of ayahs, listen to recitation and tap a word for its meaning.',
  category: 'BooksApplication',
  card: {
    heading: 'Read a few ayahs at a time',
    text: 'The whole Quran offline, with clear Arabic text and an easy way to save the part you want to read next.',
    shots: [choose, word],
  },
  heading: 'Read the Quran, a few ayahs at a time',
  intro:
    'QuranDaily is an offline Quran reading app for Android, with the whole Quran in large Arabic text and a simple way to save the part you want to read next.',
  shots: [choose, saved],
  features: [
    { title: 'The whole Quran', text: 'All 114 surahs and 30 paras, stored inside the app.' },
    { title: 'Works offline', text: 'You don’t need an internet connection to read.' },
    { title: 'Save a range', text: 'Tap the first ayah and the last, then save them for later.' },
    { title: 'Two ways to read', text: 'Go ayah by ayah, or see the surah as a flowing page.' },
    { title: 'IndoPak or Madani script', text: 'Choose the print style you learned to read with.' },
    {
      title: 'Comfortable to read',
      text: 'Change the text size, and pick one of five colour themes.',
    },
    {
      title: 'Listen to recitation',
      text: 'Choose from six reciters. Each surah downloads once, then plays offline.',
    },
    {
      title: 'Tap a word',
      text: 'See its meaning in English and hear how it is said. This needs the internet.',
    },
    {
      title: 'Tajweed colours',
      text: 'Colour the rules while you read, with a short guide to each.',
    },
  ],
  gallery: [
    { shot: choose, caption: 'Choose a range of ayahs' },
    { shot: saved, caption: 'Return to it from Saved' },
    { shot: word, caption: 'Tap a word for its meaning' },
  ],
};

export const mindfulMuslim: Product = {
  id: 'mindfulmuslim',
  name: 'MindfulMuslim',
  path: '/mindfulmuslim/',
  metaTitle: 'MindfulMuslim: prayer times and automatic Fajr alarm',
  metaDescription:
    'A prayer reminder app for Android. It works out the prayer times where you are each day and moves your Fajr alarm to match. No ads, account or tracking.',
  category: 'LifestyleApplication',
  card: {
    heading: 'A Fajr alarm that moves with the season',
    text: 'Prayer times worked out each day, with an alarm and reminders that adjust to match.',
    shots: [today, fajr],
  },
  heading: 'A Fajr alarm that moves with the season',
  intro:
    'MindfulMuslim is a prayer reminder app for Android. It works out the prayer times for your location each day, so you don’t have to reset your alarm.',
  shots: [today, fajr],
  features: [
    {
      title: 'Daily prayer times',
      text: 'Fajr, Dhuhr, Asr, Maghrib and Isha, calculated again every day.',
    },
    {
      title: 'Automatic Fajr alarm',
      text: 'Choose how many minutes before Fajr or sunrise to wake. The app adjusts the clock time.',
    },
    {
      title: 'Reminders before a prayer begins',
      text: 'Set a different number of minutes for each prayer.',
    },
    {
      title: 'Reminders before a prayer ends',
      text: 'Tap Prayed and the end reminder is cancelled.',
    },
    {
      title: 'Your calculation method',
      text: 'Pick the method, the Asr rule and when Isha ends.',
    },
    {
      title: 'Check with your mosque',
      text: 'Calculated times can differ from your local timetable by a few minutes, so compare them before relying on the app.',
    },
  ],
  gallery: [
    { shot: today, caption: 'See what’s next today' },
    { shot: fajr, caption: 'Set an alarm before Fajr or sunrise' },
    { shot: reminders, caption: 'Set each prayer separately' },
  ],
};
