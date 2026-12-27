import Link from 'next/link';

const TONES = {
  navy: 'bg-navy text-white',
  teal: 'bg-teal text-white',
  sky: 'bg-sky text-navy',
  white: 'bg-white text-navy',
};

export type HeaderTone = keyof typeof TONES;

const LINKS = [
  { href: '/#about', label: 'About' },
  { href: '/#products', label: 'Products' },
  { href: '/support/', label: 'Support' },
];

export function Header({ tone }: { tone: HeaderTone }) {
  const logo = tone === 'navy' || tone === 'teal' ? 'logo-light' : 'logo-dark';
  return (
    <header className={`gutter ${TONES[tone]}`}>
      <div className="wrap flex min-h-22 flex-wrap items-center justify-between gap-x-4 py-2">
        <Link href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/img/${logo}.svg`} alt="Nahda Lab" width={164} height={39} />
        </Link>
        <nav aria-label="Main" className="flex gap-8 text-base font-medium">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
