import type { ProductId } from '@/lib/products';

export function AppIcon({ id }: { id: ProductId }) {
  return (
    <svg width="44" height="44" viewBox="0 0 100 100" aria-hidden="true">
      {id === 'qurandaily' ? (
        <>
          <rect width="100" height="100" rx="22.5" fill="#DDE9E6" />
          <path
            d="M50 33C40 25 28 23 17 25V72C28 70 40 72 50 79C60 72 72 70 83 72V25C72 23 60 25 50 33Z"
            fill="#12333A"
          />
          <path d="M50 33V79" stroke="#DDE9E6" strokeWidth="3.5" />
          <path d="M62 26.5C66 25.3 70 24.8 74 24.7V52L68 46.5L62 53Z" fill="#F4BE82" />
        </>
      ) : (
        <>
          <rect width="100" height="100" rx="22.5" fill="#0F2233" />
          <path
            d="M50 44C46 35 42 29.5 37.5 24.5L38.5 22.6A12.5 12.5 0 0 1 61.5 22.6L62.5 24.5C58 29.5 54 35 50 44Z"
            fill="#FF9D57"
          />
          <path
            d="M15 78V50C15 38 24 28 34 18C41 25 47 33 50 42C53 33 59 25 66 18C76 28 85 38 85 50V78H74V62C74 55 71 50 66 45C61 50 58 55 58 62V78H42V62C42 55 39 50 34 45C29 50 26 55 26 62V78Z"
            fill="#FFFFFF"
          />
        </>
      )}
    </svg>
  );
}
