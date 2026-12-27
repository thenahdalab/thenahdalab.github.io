import Link from 'next/link';

const GROUPS = [
  {
    title: 'QuranDaily',
    links: [
      { href: '/qurandaily/', label: 'About the app' },
      { href: '/qurandaily/privacy/', label: 'Privacy policy' },
      { href: '/qurandaily/terms/', label: 'Terms of use' },
    ],
  },
  {
    title: 'Mindful Muslim',
    links: [
      { href: '/mindfulmuslim/', label: 'About the app' },
      { href: '/mindfulmuslim/privacy/', label: 'Privacy policy' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { href: '/', label: 'Home' },
      { href: '/support/', label: 'Support and contact' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-navy gutter pt-18 pb-9 text-white">
      <div className="wrap">
        <div className="flex flex-wrap gap-x-12 gap-y-10">
          <div className="flex-[1_1_300px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo-light.svg" alt="Nahda Lab" width={190} height={45} />
            <p className="mt-4.5 text-mist">Technology that enlightens.</p>
          </div>
          {GROUPS.map(({ title, links }) => (
            <div key={title} className="flex-[0_1_180px]">
              <p className="mb-1.5 text-[15px] text-haze">{title}</p>
              {links.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex min-h-10 items-center underline-offset-4 hover:underline"
                >
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-14 border-t border-[#2c436f] pt-6 text-[15px] text-haze">
          © 2026 Nahda Lab
        </p>
      </div>
    </footer>
  );
}
