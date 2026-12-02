import type { Product } from '../types.ts';

/** Faixa contínua com nomes do cardápio. */
export function Marquee({ products }: { products: Product[] }) {
  const names = products.filter((p) => p.category !== 'adicionais' && p.category !== 'bebidas').map((p) => p.name);
  const row = (
    <div className="flex shrink-0 items-center">
      {names.map((n) => (
        <span key={n} className="flex items-center">
          <span className="display px-6 text-[40px] sm:text-[52px]">{n}</span>
          <span className="h-3 w-3 rotate-45 bg-ink-950" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee-wrap overflow-hidden border-y border-ink-950 bg-mustard py-4 text-ink-950" aria-hidden="true">
      <div className="marquee flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}
