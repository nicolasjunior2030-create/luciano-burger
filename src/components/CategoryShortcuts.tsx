import { Beef, CupSoda, Plus, Sandwich, Soup, UtensilsCrossed } from 'lucide-react';
import { CATEGORIES } from '../data/menu.ts';
import { goToCategory } from '../lib/nav.ts';
import type { CategoryId, Product } from '../types.ts';
import { Reveal } from './Reveal.tsx';

const ICON: Record<CategoryId, typeof Beef> = {
  hamburgueres: Beef,
  especiais: Sandwich,
  files: UtensilsCrossed,
  porcoes: Soup,
  bebidas: CupSoda,
  adicionais: Plus,
};

export function CategoryShortcuts({ products }: { products: Product[] }) {
  return (
    <section className="border-b border-line bg-cream py-10 sm:py-14" aria-label="Categorias">
      <div className="container-x">
        <div className="-mx-5 flex justify-start gap-5 overflow-x-auto px-5 pb-2 no-scrollbar sm:mx-0 sm:justify-center sm:gap-10 sm:px-0">
          {CATEGORIES.map((c, i) => {
            const Icon = ICON[c.id];
            const count = products.filter((p) => p.category === c.id).length;
            return (
              <Reveal key={c.id} delay={i * 70} className="shrink-0">
                <button onClick={() => goToCategory(c.id)} className="group flex w-[92px] flex-col items-center text-center sm:w-[112px]">
                  <span className="relative grid h-[84px] w-[84px] place-items-center overflow-hidden rounded-full border border-line-strong bg-white transition-all duration-500 ease-expo group-hover:-translate-y-1 group-hover:border-ink-950 group-hover:shadow-lift sm:h-[100px] sm:w-[100px]">
                    <span className="absolute inset-0 translate-y-full rounded-full bg-ink-950 transition-transform duration-500 ease-expo group-hover:translate-y-0" />
                    <Icon className="relative h-8 w-8 text-ink-950 transition-colors duration-500 group-hover:text-mustard" strokeWidth={1.6} />
                  </span>
                  <span className="mt-3 text-[13px] font-bold uppercase leading-tight tracking-[.08em] text-ink-950">{c.short}</span>
                  <span className="mt-0.5 text-xs text-ink-950/50">{count} {count === 1 ? 'item' : 'itens'}</span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
