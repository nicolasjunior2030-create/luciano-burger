import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import type { Product } from '../types.ts';
import { ProductCard } from './ProductCard.tsx';
import { Reveal } from './Reveal.tsx';

interface Props {
  id: string;
  kicker: string;
  title: string;
  accent?: string;
  products: Product[];
  onSelect: (p: Product) => void;
  onSeeAll?: () => void;
}

/** Vitrine horizontal com rolagem por arraste/toque e setas no computador. */
export function Shelf({ id, kicker, title, accent, products, onSelect, onSeeAll }: Props) {
  const track = useRef<HTMLDivElement>(null);
  if (!products.length) return null;
  const scroll = (dir: number) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' });
  };
  return (
    <section className="py-14 sm:py-20" aria-labelledby={`${id}-title`}>
      <div className="container-x">
        <Reveal className="flex items-end justify-between gap-6">
          <div>
            <p className="label text-brasa">{kicker}</p>
            <h2 id={`${id}-title`} className="display mt-3 text-[clamp(44px,6vw,76px)] text-ink-950">
              {title} {accent && <span className="text-mustard-dark">{accent}</span>}
            </h2>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {onSeeAll && (
              <button onClick={onSeeAll} className="mr-2 hidden text-[12px] font-bold uppercase tracking-[.14em] text-ink-950 underline-offset-[6px] hover:underline sm:block">
                Ver todos
              </button>
            )}
            {[{ d: -1, I: ArrowLeft, l: 'Anterior' }, { d: 1, I: ArrowRight, l: 'Próximo' }].map(({ d, I, l }) => (
              <button key={l} onClick={() => scroll(d)} aria-label={`${l} — ${title}`} className="hidden h-12 w-12 place-items-center rounded-full border border-ink-950/20 text-ink-950 transition-all duration-300 hover:border-ink-950 hover:bg-ink-950 hover:text-mustard md:grid">
                <I className="h-4 w-4" />
              </button>
            ))}
          </div>
        </Reveal>
      </div>
      <div ref={track} className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-8 pt-2 sm:px-8 xl:px-[max(2rem,calc((100vw-1280px)/2+2rem))]" style={{ scrollPaddingInline: '1.25rem' }}>
        {products.map((p, i) => (
          <Reveal key={p.id} delay={Math.min(i, 4) * 80} className="w-[78%] shrink-0 snap-start sm:w-[300px]">
            <ProductCard product={p} onSelect={onSelect} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
