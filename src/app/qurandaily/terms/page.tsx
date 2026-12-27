import { A, Article, EmailLink, Lead, List, P, Section } from '@/components/Article';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'QuranDaily terms of use | Nahda Lab',
  description:
    'The terms for using the QuranDaily app: what you may do with it, where its content comes from, and how to report an error.',
  path: '/qurandaily/terms/',
  image: '/img/og-qurandaily.png',
});

export default function Page() {
  return (
    <Article title="QuranDaily terms of use">
      <p className="text-ink">Effective 27 December 2026</p>
      <Lead>
        These terms cover the QuranDaily app for Android, developed by Nahda Lab (“we”, “us”). By
        using the app, you agree to them.
      </Lead>

      <Section title="Using the app">
        <P>
          QuranDaily is free for personal use. You don’t need an account. Please use it lawfully and
          treat the Quran with respect.
        </P>
      </Section>
      <Section title="Quran content">
        <P>The app brings together work from others, which stays theirs:</P>
        <List>
          <li>
            English word meanings, pronunciation and recitations are provided by Quran Foundation,
            through <A href="https://quran.com">Quran.com</A> and{' '}
            <A href="https://everyayah.com">EveryAyah.com</A>. The recitations belong to their
            reciters and publishers.
          </li>
          <li>
            The sources and licences of the Arabic text and the fonts are listed in the app, under
            About.
          </li>
        </List>
        <P>
          You may read, listen and share short passages. Please do not extract, sell or republish
          the word meanings or recordings from the app.
        </P>
      </Section>
      <Section title="Accuracy">
        <P>
          We take great care with the Quran text and correct any error as a priority. If you notice
          one, please email us the surah and ayah.
        </P>
        <P>
          Word meanings help with understanding, but a single word cannot carry the full meaning of
          an ayah. The Tajweed colours are a reading aid. For religious rulings, interpretation or
          correct recitation, please consult a qualified scholar or teacher.
        </P>
      </Section>
      <Section title="Availability">
        <P>
          Some features depend on services run by others. They may change, pause or end, and a
          reciter may be removed if the rights holder asks. Your saved ayahs are stored only on your
          phone, so we cannot restore them if they are lost.
        </P>
      </Section>
      <Section title="Our responsibility">
        <P>
          The app is provided as it is, free of charge. As far as the law allows, we give no
          guarantees about it and are not liable for losses that result from using it. Nothing in
          these terms limits rights that the law gives you.
        </P>
      </Section>
      <Section title="Privacy">
        <P>
          Our <A href="/qurandaily/privacy/">privacy policy</A> explains what the app stores and
          when it uses the internet.
        </P>
      </Section>
      <Section title="Changes to these terms">
        <P>If we change these terms, we’ll update this page and its date.</P>
      </Section>
      <Section title="Contact">
        <P>
          For questions about these terms, email Nahda Lab at <EmailLink />.
        </P>
      </Section>
    </Article>
  );
}
