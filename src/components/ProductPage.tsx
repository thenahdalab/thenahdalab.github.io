import Link from 'next/link';

import { mindfulMuslim, quranDaily, type ProductId } from '@/lib/products';
import { SITE_NAME, SITE_URL } from '@/lib/site';

import { AppIcon } from './AppIcon';
import { Footer } from './Footer';
import { Header, type HeaderTone } from './Header';
import { JsonLd } from './JsonLd';
import { Phone, PhonePair } from './Phone';

type Style = {
  header: HeaderTone;
  hero: string;
  soft: string;
  pale: string;
  button: string;
  line: string;
};

const STYLES: Record<ProductId, Style> = {
  qurandaily: {
    header: 'teal',
    hero: 'bg-teal text-white',
    soft: 'text-teal-soft',
    pale: 'bg-teal-pale',
    button: 'bg-sand text-teal hover:bg-[#f7cb9a]',
    line: 'decoration-sand',
  },
  mindfulmuslim: {
    header: 'sky',
    hero: 'bg-sky text-night',
    soft: 'text-night-soft',
    pale: 'bg-sky-pale',
    button: 'bg-night text-white hover:bg-[#1c3750]',
    line: 'decoration-[#e8762d]',
  },
};

export function ProductPage({ id }: { id: ProductId }) {
  const app = id === 'qurandaily' ? quranDaily : mindfulMuslim;
  const s = STYLES[id];
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'MobileApplication',
          name: app.name,
          description: app.metaDescription,
          url: SITE_URL + app.path,
          image: SITE_URL + app.shots[0].src,
          operatingSystem: 'Android',
          applicationCategory: app.category,
          publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
        }}
      />
      <Header tone={s.header} />
      <main>
        <section className={`overflow-hidden gutter ${s.hero}`}>
          <div className="wrap flex flex-wrap gap-x-10 gap-y-6">
            <div className="min-w-0 flex-[1_1_340px] self-center py-[clamp(36px,5vw,72px)]">
              <p className="flex items-center gap-3.5 text-xl font-semibold">
                <AppIcon id={id} />
                {app.name}
              </p>
              <h1 className="mt-7 text-[clamp(40px,5.2vw,68px)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
                {app.heading}
              </h1>
              <p className={`mt-6 max-w-[42ch] text-xl leading-[1.55] ${s.soft}`}>{app.intro}</p>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
                <Link href="/support/" className={`pill ${s.button}`}>
                  Get support
                </Link>
                <Link
                  href={`${app.path}privacy/`}
                  className={`inline-flex min-h-11 items-center underlined ${s.line}`}
                >
                  Privacy policy
                </Link>
              </div>
              <p className={`mt-6 ${s.soft}`}>Coming soon to Google Play</p>
            </div>
            <PhonePair shots={app.shots} eager className="h-[clamp(340px,42vw,570px)]" />
          </div>
        </section>

        <section className="gutter py-[clamp(72px,9vw,128px)]">
          <div className="wrap">
            <h2 className="title">Features</h2>
            <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
              {app.features.map(({ title, text }) => (
                <div key={title} className={`rounded-3xl px-7 pt-7 pb-8 ${s.pale}`}>
                  <h3 className="mb-2 text-[21px] leading-[1.3] font-semibold tracking-[-0.01em]">
                    {title}
                  </h3>
                  <p className="text-[#44536d]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`gutter py-[clamp(56px,7vw,96px)] ${s.pale}`} aria-label="Screens">
          <div className="mx-auto grid max-w-235 grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-x-[clamp(20px,5vw,72px)] gap-y-10">
            {app.gallery.map(({ shot, caption }) => (
              <figure key={shot.src} className="flex flex-col items-center">
                <Phone shot={shot} className="w-full max-w-61.5" />
                <figcaption className="mt-5.5 text-center font-medium">{caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-9 text-center text-[15px] text-[#44536d]">
            Screens reflect the current design and may change before release.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
