import type { Shot } from '@/lib/products';

type Props = { shot: Shot; className?: string; eager?: boolean };

/** An app screen in a phone frame. */
export function Phone({ shot, className = '', eager = false }: Props) {
  return (
    <div
      className={`overflow-hidden rounded-[34px] border-6 border-[#0a1830] shadow-phone ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={shot.src}
        alt={shot.alt}
        width={780}
        height={1689}
        loading={eager ? 'eager' : 'lazy'}
        className="block h-auto w-full"
      />
    </div>
  );
}

/** Two phones side by side, cut off at the bottom. */
export function PhonePair({
  shots,
  className,
  eager,
}: {
  shots: Shot[];
  className: string;
  eager?: boolean;
}) {
  return (
    <div
      className={`flex min-w-0 flex-[1.15_1_320px] justify-center gap-5.5 self-end overflow-hidden px-4 ${className}`}
    >
      {shots.map((shot, i) => (
        <Phone
          key={shot.src}
          shot={shot}
          eager={eager}
          className={`min-w-0 flex-[0_1_246px] self-start ${i === 0 ? 'mt-8.5' : 'mt-23'}`}
        />
      ))}
    </div>
  );
}
