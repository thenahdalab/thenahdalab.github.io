import Link from 'next/link';

import { Article, EmailLink, Lead, P, Question, Section } from '@/components/Article';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Support and Contact | Nahda Lab',
  description:
    'Get support for QuranDaily and Mindful Muslim, report an issue, or share feedback with Nahda Lab.',
  path: '/support/',
});

export default function Page() {
  return (
    <Article title="Support and contact">
      <Lead>
        For assistance with our products, feedback, or general enquiries, contact us at{' '}
        <EmailLink />.
      </Lead>
      <p className="mt-3 max-w-[60ch] text-ink">
        When reporting an issue, please include the app name, phone model, Android version, and a
        brief description of the problem. Do not share passwords or sensitive personal information.
      </p>

      <Section title="QuranDaily">
        <Question title="How do I report an error in the Quran text?">
          <P>
            Please email the surah name, ayah number, and a screenshot if available. Reports
            concerning Quranic text accuracy receive our highest priority.
          </P>
        </Question>
        <Question title="Where can I find my bookmarked passages?">
          <P>
            Open the Saved section to access your bookmarked ayah ranges. Bookmarks are stored
            locally on your device and will be removed if you uninstall the app or clear its data.
          </P>
        </Question>
        <Question title="Which features require an internet connection?">
          <P>
            Quran reading is available offline. Word meanings are downloaded when you first open the
            app and are available offline afterward. Hearing a word’s pronunciation requires an
            internet connection. Recitation requires a connection unless you have turned on “Keep
            recitations for offline” under Reciter and have already played the surah.
          </P>
        </Question>
      </Section>

      <Section title="Mindful Muslim">
        <Question title="Why do my prayer times differ from my mosque’s timetable?">
          <P>
            Check your location, calculation method, and Asr rule. Local mosques may use different
            timetable conventions. Follow your mosque’s guidance if you are unsure.
          </P>
        </Question>
        <Question title="Why did my Fajr alarm not ring?">
          <P>
            Ensure Mindful Muslim has permission to send notifications and schedule alarms in your
            Android settings. Check whether your device’s battery optimisation settings restrict the
            app; you may need to allow unrestricted battery usage.
          </P>
        </Question>
      </Section>

      <Section title="Privacy and data">
        <Question title="How can I delete my app data?">
          <P>
            Both apps store personal app data on your device. To remove it, uninstall the app or
            clear its data in your device settings. Refer to each app’s privacy policy (
            <Link href="/qurandaily/privacy/" className="text-navy underline">
              QuranDaily
            </Link>
            ,{' '}
            <Link href="/mindfulmuslim/privacy/" className="text-navy underline">
              Mindful Muslim
            </Link>
            ) for further details.
          </P>
        </Question>
        <Question title="Does this website collect visitor data?">
          <P>
            This website does not use cookies, analytics, or contact forms. It is hosted on GitHub
            Pages, where GitHub may log visitors’ IP addresses for security purposes.
          </P>
        </Question>
      </Section>
    </Article>
  );
}
