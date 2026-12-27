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
      updated="27 December 2026"
      summary="We don’t collect your personal data. What you save stays on your phone. The app uses the internet only to fetch word meanings, pronunciation and recitations."
    >
      <Section title="What the app stores on your phone">
        <List>
          <li>The ranges of ayahs you save</li>
          <li>Your place in each surah and para</li>
          <li>Your settings, such as text size, script, theme and reciter</li>
          <li>A copy of the English word meanings, so that they work offline</li>
          <li>
            Recitations you have played. They are removed after about a week, unless you turn on
            “Keep recitations for offline”
          </li>
        </List>
        <P>
          The app uses these only to show your saved reading and remember your settings. Your saved
          ayahs, reading places and settings are not sent to us or to anyone else.
        </P>
      </Section>
      <Section title="When the app uses the internet">
        <P>Reading works offline. The app fetches the following from the internet:</P>
        <List>
          <li>
            <strong className="font-semibold text-navy">Word meanings</strong> and a list of the
            available recordings come from our own server when you open the app. After that, the app
            checks for corrections every few days, when you open it.
          </li>
          <li>
            <strong className="font-semibold text-navy">Word pronunciation</strong> is played from{' '}
            <A href="https://quran.com/privacy">Quran.com</A> when you choose to hear a word.
          </li>
          <li>
            <strong className="font-semibold text-navy">Recitations</strong> come from{' '}
            <A href="https://everyayah.com">EveryAyah.com</A> or Quran.com when you play them,
            unless they are already on your phone.
          </li>
        </List>
        <P>
          As with any internet connection, the service receives your IP address and what the app
          asks for. The app sends no name, account or personal identifier.
        </P>
        <P>
          Our server is hosted by <A href="https://www.cloudflare.com/privacypolicy/">Cloudflare</A>
          , which handles IP addresses to deliver the files and keep the service secure. The app
          downloads the same files for everyone, so our server does not learn which words you look
          up or what you read. We see only overall figures, such as the number of requests.
          Quran.com and EveryAyah.com, both run by Quran Foundation, are responsible for how they
          handle requests.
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
