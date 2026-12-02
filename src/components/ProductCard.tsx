import { Plus } from 'lucide-react';
import { formatPrice } from '../lib/format.ts';
import type { Product } from '../types.ts';
import { ProductVisual } from './ProductVisual.tsx';

export function priceText(p: Product) {
  if (p.options?.length) {
    const known = p.options.map((o) => o.price).filter((v): v is number => v !== null);
    return known.length ? { lead: 'a partir de', value: formatPrice(Math.min(...known)) } : null;
  }
  return p.price === null ? null : { lead: '', value: formatPrice(p.price) };
}

/** Card de produto no estilo loja: visual, nome, ingredientes, preço e botão. */
export function ProductCard({ product, onSelect }: { product: Product; onSelect: (p: Product) => void }) {
  const price = priceText(product);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-white shadow-card transition-all duration-500 ease-expo hover:-translate-y-1.5 hover:shadow-lift">
      <button onClick={() => onSelect(product)} className="relative block aspect-[4/4.2] overflow-hidden" aria-label={`Ver ${product.name}`}>
        <ProductVisual product={product} />
        <span className="absolute bottom-3 right-3 grid h-11 w-11 translate-y-3 place-items-center rounded-full bg-white text-ink-950 opacity-0 shadow-card transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100" aria-hidden="true">
          <Plus className="h-5 w-5" />
        </span>
      </button>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="display text-[26px] text-ink-950">{product.name}</h3>
        <p className="mt-2 line-clamp-2 min-h-[2.8em] text-sm leading-[1.4] text-ink-950/60">{product.description}</p>
        <div className="mt-4 flex items-end justify-between gap-3 border-t border-line pt-4">
          {price ? (
            <span className="leading-none">
              {price.lead && <span className="block text-[11px] uppercase tracking-[.12em] text-ink-950/50">{price.lead}</span>}
              <span className="display text-[28px] text-brasa">{price.value}</span>
            </span>
          ) : (
            <span className="text-[12px] font-semibold uppercase tracking-[.14em] text-ink-950/50">Consultar valor</span>
          )}
          <button onClick={() => onSelect(product)} className="btn-ink !min-h-[42px] !px-5 !text-[12px]" aria-label={`Adicionar ${product.name}`}>
            Adicionar
          </button>
        </div>
      </div>
    </article>
  );
}
