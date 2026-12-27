import type { ReactNode } from 'react';

import { List, P, Section } from '@/components/Article';
import { PrivacyPolicy } from '@/components/PrivacyPolicy';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Mindful Muslim privacy policy | Nahda Lab',
  description:
    'How the Mindful Muslim app uses your location, what it stores on your phone, and how to delete your data.',
  path: '/mindfulmuslim/privacy/',
  image: '/img/og-mindfulmuslim.png',
});

function Permission({ name, children }: { name: string; children: ReactNode }) {
  return (
    <li>
      <strong className="font-semibold text-navy">{name}:</strong> {children}
    </li>
  );
}

export default function Page() {
  return (
    <PrivacyPolicy
      app="Mindful Muslim"
      updated="26 December 2026"
      summary="Mindful Muslim uses your location on your phone to work out prayer times. We never receive your location, settings or prayer marks. Your phone’s own place lookup is used to find the name of your city."
    >
      <Section title="Location">
        <P>
          With your permission, the app reads your phone’s approximate location while you are using
          it. Prayer times depend on where you are, so the location is used to calculate them. The
          calculation happens on your phone, and the last location is saved there so that reminders
          keep working.
        </P>
        <P>
          To show the name of the place, or to find a city you type, the app uses the place lookup
          built into your phone. On most Android phones this is provided by Google, which receives
          the location or the text you typed.
        </P>
        <P>
          The app does not track your location in the background. You can refuse location access and
          choose a city instead, or withdraw access at any time in your phone’s settings.
        </P>
      </Section>
      <Section title="Other data stored on your phone">
        <List>
          <li>Your calculation method, Asr rule and other prayer time settings</li>
          <li>Your alarm and reminder settings</li>
          <li>
            The prayers you mark as prayed, used to cancel the end reminder and kept for 30 days
          </li>
        </List>
        <P>
          We understand that prayer is personal. This information stays on your phone, and we can’t
          see it.
        </P>
      </Section>
      <Section title="Permissions">
        <List>
          <Permission name="Location">to calculate prayer times where you are</Permission>
          <Permission name="Notifications">to show prayer reminders</Permission>
          <Permission name="Alarms">to ring at the exact time you chose</Permission>
          <Permission name="Full-screen display">
            to show the Fajr alarm on a locked phone
          </Permission>
          <Permission name="Run at startup">
            to set your alarms again after the phone restarts
          </Permission>
        </List>
      </Section>
      <Section title="What the app does not do">
        <P>
          Mindful Muslim has no accounts, ads, analytics or tracking. We do not sell or share your
          data.
        </P>
      </Section>
    </PrivacyPolicy>
  );
}
