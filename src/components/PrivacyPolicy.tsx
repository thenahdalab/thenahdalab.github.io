import type { ReactNode } from 'react';

import { A, Article, EmailLink, Lead, List, P, Section } from './Article';

type Props = { app: string; updated: string; summary: string; children: ReactNode };

/** What both apps' policies share. `children` is the part about that app's own data. */
export function PrivacyPolicy({ app, updated, summary, children }: Props) {
  return (
    <Article title={`${app} privacy policy`}>
      <p className="text-ink">Effective {updated}</p>
      <Lead>
        This policy covers the {app} app for Android, developed by Nahda Lab (“we”, “us”), an
        independent technology studio.
      </Lead>
      <p className="mt-8 border-y border-line py-5.5 text-[19px]">{summary}</p>

      {children}

      <Section title="How your data is kept safe">
        <P>
          App data sits in Android’s private storage for this app, which other apps can’t normally
          read. The app is left out of Android’s backups to your Google account. When you set up a
          new phone, some phones can copy app data to it directly from the old one.
        </P>
      </Section>
      <Section title="How long data is kept, and how to delete it">
        <P>
          Your data stays on your phone until you delete it. There is no {app} account to close. To
          delete everything:
        </P>
        <List>
          <li>
            Open your phone’s Settings, then Apps, then {app}, then Storage, and choose Clear data;
            or
          </li>
          <li>Uninstall the app.</li>
        </List>
        <P>
          If you email us, we receive your email address and whatever you write. We use them only to
          reply, delete them when they’re no longer needed, and will delete them sooner if you ask.
        </P>
      </Section>
      <Section title="Google Play">
        <P>
          If you install the app from Google Play, Google handles data about the download under{' '}
          <A href="https://policies.google.com/privacy">its own privacy policy</A>. Google may also
          share crash and performance reports with us, depending on your phone’s settings. They
          don’t tell us who you are.
        </P>
      </Section>
      <Section title="Children">
        <P>
          {app} is suitable for a general audience. We don’t knowingly collect personal data from
          anyone, including children.
        </P>
      </Section>
      <Section title="Changes to this policy">
        <P>
          If the app starts handling data differently, we’ll update this page and its date before
          the change is released.
        </P>
      </Section>
      <Section title="Contact">
        <P>
          For privacy questions or requests, email Nahda Lab at <EmailLink />.
        </P>
      </Section>
    </Article>
  );
}
