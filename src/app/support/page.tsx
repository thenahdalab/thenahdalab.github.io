import Link from 'next/link';

import { Article, EmailLink, Lead, P, Question, Section } from '@/components/Article';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Support and contact | Nahda Lab',
  description:
    'Get help with QuranDaily and MindfulMuslim, report an error in the Quran text, or contact Nahda Lab by email.',
  path: '/support/',
});

export default function Page() {
  return (
    <Article title="Support and contact">
      <Lead>
        For product support, feedback or business enquiries, email <EmailLink />.
      </Lead>
      <p className="mt-3 max-w-[60ch] text-ink">
        When reporting a problem, please include the app name, your phone model, your Android
        version and a short description. Please do not send passwords or other private details.
      </p>

      <Section title="QuranDaily">
        <Question title="How do I report an error in the Quran text?">
          <P>
            Please email us the surah name, the ayah number and, if possible, a screenshot. We give
            these reports the highest priority.
          </P>
        </Question>
        <Question title="Where are my saved ayahs?">
          <P>
            Open Saved at the bottom of the screen. Saved ranges live only on your phone, so
            uninstalling the app or clearing its data removes them.
          </P>
        </Question>
        <Question title="What needs the internet?">
          <P>
            Reading works offline. Word meanings and their pronunciation need a connection each
            time. Recitation needs one only the first time you play a surah.
          </P>
        </Question>
      </Section>

      <Section title="MindfulMuslim">
        <Question title="Why do the times differ from my mosque’s?">
          <P>
            Check your location, calculation method and Asr rule first. Mosques can also set their
            own timetable, so a small difference is normal. Follow your mosque if you’re unsure.
          </P>
        </Question>
        <Question title="Why didn’t my Fajr alarm ring?">
          <P>
            In your phone’s settings, make sure MindfulMuslim may send notifications and set alarms.
            Some phones also stop apps to save battery, so set the app’s battery use to
            Unrestricted.
          </P>
        </Question>
      </Section>

      <Section title="Your data">
        <Question title="How do I delete my data?">
          <P>
            Both apps keep your data on your phone. Uninstall the app, or clear its data in your
            phone’s Settings. The full details are in the{' '}
            <Link href="/qurandaily/privacy/" className="text-navy underline">
              QuranDaily
            </Link>{' '}
            and{' '}
            <Link href="/mindfulmuslim/privacy/" className="text-navy underline">
              MindfulMuslim
            </Link>{' '}
            privacy policies.
          </P>
        </Question>
        <Question title="Does this website collect anything?">
          <P>
            It has no cookies, analytics or forms. It’s hosted on GitHub Pages, and GitHub may log
            visitors’ IP addresses for security.
          </P>
        </Question>
      </Section>
    </Article>
  );
}
