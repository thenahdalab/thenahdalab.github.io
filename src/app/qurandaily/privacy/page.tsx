import { A, List, P, Section } from '@/components/Article';
import { PrivacyPolicy } from '@/components/PrivacyPolicy';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'QuranDaily privacy policy | Nahda Lab',
  description:
    'What the QuranDaily app stores on your phone, when it uses the internet, and how to delete your data.',
  path: '/qurandaily/privacy/',
  image: '/img/og-qurandaily.png',
});

export default function Page() {
  return (
    <PrivacyPolicy
      app="QuranDaily"
      updated="26 December 2026"
      summary="We don’t collect your personal data. What you save stays on your phone. The app uses the internet only when you ask for a word’s meaning or for recitation."
    >
      <Section title="What the app stores on your phone">
        <List>
          <li>The ranges of ayahs you save</li>
          <li>Your place in each surah and para</li>
          <li>Your settings, such as text size, script, theme and reciter</li>
          <li>The recitations you have played, so that they work offline</li>
        </List>
        <P>
          The app uses these only to show your saved reading and remember your settings. Your saved
          ayahs, reading places and settings are not sent to us or to anyone else.
        </P>
      </Section>
      <Section title="When the app uses the internet">
        <P>
          Reading works offline. Two features fetch something from another service when you use
          them:
        </P>
        <List>
          <li>
            <strong className="font-semibold text-navy">Word meanings and pronunciation</strong>{' '}
            come from <A href="https://quran.com/privacy">Quran.com</A> when you tap a word.
          </li>
          <li>
            <strong className="font-semibold text-navy">Recitations</strong> come from{' '}
            <A href="https://everyayah.com">EveryAyah.com</A> the first time you play them.
          </li>
        </List>
        <P>
          As with any website, the service receives your IP address and which ayahs or word you
          asked for. The app sends no name, account or other identifier. How these services handle
          such requests is up to them, and we don’t receive the information.
        </P>
      </Section>
      <Section title="What the app does not do">
        <P>
          QuranDaily has no accounts, ads, analytics or tracking. It does not ask for your location,
          contacts, camera, microphone or files.
        </P>
      </Section>
    </PrivacyPolicy>
  );
}
