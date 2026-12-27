import Link from 'next/link';
import type { ReactNode } from 'react';

import { AppIcon } from '@/components/AppIcon';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { PhonePair } from '@/components/Phone';
import { mindfulMuslim, quranDaily } from '@/lib/products';
import { EMAIL, pageMetadata, SITE_NAME, SITE_URL } from '@/lib/site';

const description =
  'Nahda Lab is an independent technology studio building thoughtful digital products inspired by Islamic values, with a focus on purpose, integrity, and excellence.';

export const metadata = pageMetadata({
  title: 'Nahda Lab | Technology that enlightens',
  description,
  path: '/',
});

/** The logo's peak, repeated: how far down each stands, its colour and when it rises. */
const PEAKS = [
  { y: 680, color: '#17315F', delay: '0s' },
  { y: 510, color: '#1D3B70', delay: '0.08s' },
  { y: 340, color: '#274A88', delay: '0.16s' },
  { y: 170, color: '#3C63AB', delay: '0.24s' },
  { y: 0, color: '#FF7A3D', delay: '0.34s' },
];

const PRODUCTS = [
  {
    app: quranDaily,
    card: 'bg-teal text-white',
    soft: 'text-teal-soft',
    button: 'bg-sand text-teal hover:bg-[#f7cb9a]',
  },
  {
    app: mindfulMuslim,
    card: 'flex-row-reverse bg-sky text-night',
    soft: 'text-night-soft',
    button: 'bg-night text-white hover:bg-[#1c3750]',
  },
];

function Principle({
  title,
  text,
  className,
  textClass,
  children,
}: {
  title: string;
  text: string;
  className: string;
  textClass: string;
  children: ReactNode;
}) {
  return (
    <article
      className={`flex min-h-95 flex-col justify-between gap-8 rounded-[28px] p-8 ${className}`}
    >
      <svg viewBox="0 0 280 160" aria-hidden="true" className="h-auto w-full max-w-75">
        {children}
      </svg>
      <div>
        <h2 className="mb-2 text-[26px] leading-tight font-semibold tracking-[-0.02em]">{title}</h2>
        <p className={textClass}>{text}</p>
      </div>
    </article>
  );
}

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': `${SITE_URL}/#organization`,
              name: SITE_NAME,
              url: SITE_URL,
              logo: `${SITE_URL}/img/logo-square.png`,
              description,
              email: EMAIL,
            },
            {
              '@type': 'WebSite',
              name: SITE_NAME,
              url: SITE_URL,
              publisher: { '@id': `${SITE_URL}/#organization` },
            },
          ],
        }}
      />
      <Header tone="navy" />
      <main>
        <section className="overflow-hidden bg-navy gutter text-white">
          <div className="wrap flex flex-wrap justify-between gap-x-10 gap-y-6">
            <div className="min-w-0 flex-[1.1_1_340px] pt-[clamp(40px,7vw,104px)] pb-[clamp(32px,7vw,112px)]">
              <h1 className="text-[clamp(42px,6.2vw,80px)] leading-none font-semibold tracking-[-0.04em] text-balance">
                Technology that enlightens.
              </h1>
              <p className="mt-7 max-w-[42ch] text-xl leading-[1.55] text-mist">
                Nahda Lab is an independent technology studio creating thoughtful digital products
                inspired by Islamic values and built for modern life.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
                <a href="#products" className="pill bg-orange text-navy hover:bg-[#ff9160]">
                  Explore our products
                </a>
                <Link
                  href="/support/"
                  className="inline-flex min-h-11 items-center underlined decoration-orange"
                >
                  Contact us
                </Link>
              </div>
            </div>
            <div className="relative min-h-95 min-w-0 flex-[1_1_320px] self-stretch">
              <svg
                viewBox="0 -70 660 860"
                preserveAspectRatio="xMidYMin slice"
                aria-hidden="true"
                fill="none"
                strokeWidth="118"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="absolute inset-0 size-full overflow-visible"
              >
                {PEAKS.map(({ y, color, delay }) => (
                  <path
                    key={y}
                    d={`M70 ${y + 280}L330 ${y + 20}L590 ${y + 280}`}
                    stroke={color}
                    style={{ animationDelay: delay }}
                    className="motion-safe:animate-rise"
                  />
                ))}
              </svg>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="gutter pt-[clamp(72px,10vw,144px)] pb-[clamp(48px,6vw,80px)]"
        >
          <div className="wrap">
            <p className="max-w-[24em] text-[clamp(27px,3.7vw,48px)] leading-[1.2] font-medium tracking-[-0.025em] text-pretty">
              Nahda (
              <span lang="ar" dir="rtl">
                نهضة
              </span>
              ) means awakening, renewal, and progress. Guided by this spirit, we bring together
              timeless values and modern engineering{' '}
              <span className="text-[#6b7994]">to enrich everyday life.</span>
            </p>
          </div>
        </section>

        <section className="gutter pb-[clamp(72px,10vw,136px)]" aria-label="Our principles">
          <div className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(100%,290px),1fr))] gap-5">
            <Principle
              title="Purposeful design"
              text="Every product begins with a meaningful need. We build intuitive experiences that make room for what matters."
              className="bg-[#eef1f6]"
              textClass="text-[#4c5b78]"
            >
              {Array.from({ length: 28 }, (_, i) => (
                <circle
                  key={i}
                  cx={16 + 41 * (i % 7)}
                  cy={16 + 41 * Math.floor(i / 7)}
                  r="14"
                  fill={i === 10 ? '#FF7A3D' : '#CBD4E3'}
                />
              ))}
            </Principle>
            <Principle
              title="Digital integrity"
              text="Trust is fundamental to our work. We respect user privacy, minimise data collection, and prioritise on-device processing wherever possible."
              className="bg-navy text-white"
              textClass="text-mist"
            >
              <rect
                x="4"
                y="4"
                width="92"
                height="152"
                rx="18"
                fill="none"
                stroke="#5F7FB8"
                strokeWidth="7"
              />
              <path
                d="M34 76V64a16 16 0 0 1 32 0v12"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="7"
              />
              <rect x="26" y="74" width="48" height="38" rx="9" fill="#FF7A3D" />
              <path
                d="M124 80H168M234 80H274"
                stroke="#3A568A"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="0.1 19"
              />
              <path
                d="M190 58L212 102M212 58L190 102"
                stroke="#FFFFFF"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </Principle>
            <Principle
              title="Engineering excellence"
              text="We pursue quality through simplicity, reliability, and careful craftsmanship, building products designed for everyday use."
              className="bg-[#ffe3d5]"
              textClass="text-[#4a4e63]"
            >
              {Array.from({ length: 7 }, (_, i) => (
                <rect
                  key={i}
                  x={4 + 40 * i}
                  y="6"
                  width="28"
                  height="148"
                  rx="14"
                  fill={i === 6 ? '#FF7A3D' : '#10264D'}
                />
              ))}
            </Principle>
          </div>
        </section>

        <section id="products" className="gutter pb-[clamp(72px,10vw,136px)]">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
              <h2 className="title">Our products</h2>
              <p className="max-w-[34ch] text-lg text-slate">
                Explore our Android apps, designed to support meaningful habits and everyday
                worship. Coming soon to Google Play.
              </p>
            </div>
            <div className="mt-11 flex flex-col gap-6">
              {PRODUCTS.map(({ app, card, soft, button }) => (
                <article
                  key={app.id}
                  className={`flex flex-wrap gap-x-8 gap-y-6 overflow-hidden rounded-[36px] ${card}`}
                >
                  <div className="min-w-0 flex-[1_1_320px] self-center px-[clamp(24px,4.5vw,64px)] py-[clamp(32px,5vw,72px)]">
                    <p className="flex items-center gap-3.5 text-[19px] font-semibold">
                      <AppIcon id={app.id} />
                      {app.name}
                    </p>
                    <h3 className="mt-6.5 text-[clamp(30px,3.5vw,46px)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance">
                      {app.card.heading}
                    </h3>
                    <p className={`mt-4.5 max-w-[38ch] text-lg ${soft}`}>{app.card.text}</p>
                    <div className="mt-7.5 flex flex-wrap items-center gap-x-5.5 gap-y-2.5">
                      <Link href={app.path} className={`pill ${button}`}>
                        Explore {app.name}
                      </Link>
                      <span className={soft}>Coming soon</span>
                    </div>
                  </div>
                  <PhonePair shots={app.card.shots} className="h-[clamp(340px,42vw,520px)]" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-orange gutter py-[clamp(64px,9vw,120px)]">
          <svg
            viewBox="0 0 660 400"
            aria-hidden="true"
            fill="none"
            stroke="#F96A2A"
            strokeWidth="118"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="absolute -right-10 -bottom-15 h-auto w-[min(62%,660px)]"
          >
            <path d="M70 330L330 70L590 330" />
          </svg>
          <div className="relative wrap">
            <h2 className="title">Let’s connect.</h2>
            <p className="mt-4.5 max-w-[40ch] text-xl leading-normal">
              For product support, feedback, or collaboration opportunities, we welcome hearing from
              you.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-7 inline-block text-[clamp(22px,3.4vw,42px)] leading-[1.3] font-semibold tracking-[-0.02em] wrap-anywhere underline decoration-2 underline-offset-[0.18em]"
            >
              {EMAIL}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
