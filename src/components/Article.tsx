import type { ReactNode } from 'react';

import { EMAIL } from '@/lib/site';

import { Footer } from './Footer';
import { Header } from './Header';

/** A page of text: the privacy policies and support. */
export function Article({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Header tone="white" />
      <main className="gutter pt-[clamp(36px,5vw,64px)] pb-[clamp(56px,8vw,112px)]">
        <article className="mx-auto max-w-180">
          <h1 className="text-[clamp(36px,5vw,60px)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance">
            {title}
          </h1>
          {children}
        </article>
      </main>
      <Footer />
    </>
  );
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="mt-6 max-w-[44ch] text-xl leading-[1.55] text-slate">{children}</p>;
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mt-12 mb-2.5 text-[23px] leading-tight font-semibold tracking-[-0.02em]">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Question({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <h3 className="mt-6.5 mb-1 text-[19px] leading-[1.35] font-semibold">{title}</h3>
      {children}
    </>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className="max-w-[60ch] text-ink [p+&,ul+&]:mt-3">{children}</p>;
}

export function List({ children }: { children: ReactNode }) {
  return <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-ink">{children}</ul>;
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-navy underline underline-offset-[0.22em]">
      {children}
    </a>
  );
}

export function EmailLink() {
  return (
    <a href={`mailto:${EMAIL}`} className="underlined wrap-anywhere text-navy decoration-orange">
      {EMAIL}
    </a>
  );
}
