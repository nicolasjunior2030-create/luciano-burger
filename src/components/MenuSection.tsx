import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CATEGORIES } from '../data/menu.ts';
import { normalize } from '../lib/format.ts';
import type { CategoryId, Product } from '../types.ts';
import { MenuItem } from './MenuItem.tsx';

type Filter = CategoryId | 'todos';

export function MenuSection({ products, onSelect }: { products: Product[]; onSelect: (p: Product) => void }) {
  const [filter, setFilter] = useState<Filter>('todos');
  const [query, setQuery] = useState('');

  // Atalhos de categoria (topo, cabeçalho e rodapé) filtram o cardápio
  useEffect(() => {
    const onCat = (e: Event) => {
      setFilter((e as CustomEvent<CategoryId>).detail);
      setQuery('');
    };
    window.addEventListener('lb:category', onCat);
    return () => window.removeEventListener('lb:category', onCat);
  }, []);

  const q = normalize(query.trim());
  const visible = useMemo(
    () => products.filter((p) => (filter === 'todos' || p.category === filter) && (!q || normalize(`${p.name} ${p.description}`).includes(q))),
    [products, filter, q],
  );
  const groups = CATEGORIES.map((c) => ({ ...c, items: visible.filter((p) => p.category === c.id) })).filter((g) => g.items.length);
  const tabs: { id: Filter; label: string }[] = [{ id: 'todos', label: 'Tudo' }, ...CATEGORIES.filter((c) => products.some((p) => p.category === c.id))];

  return (
    <section id="cardapio" className="bg-cream pt-16 sm:pt-24" aria-labelledby="cardapio-title">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="label text-brasa">Cardápio completo</p>
            <h2 id="cardapio-title" className="display mt-4 text-[clamp(60px,10vw,124px)] text-ink-950">
              O que vai <span className="text-mustard-dark">ser hoje?</span>
            </h2>
          </div>
          <label className="relative block w-full lg:max-w-[340px]">
            <span className="sr-only">Buscar no cardápio</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-950/40" />
            <input
              id="busca"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar lanche ou ingrediente"
              className="w-full rounded-full border border-line-strong bg-white py-3.5 pl-12 pr-11 text-base text-ink-950 outline-none transition-colors placeholder:text-ink-950/40 focus:border-ink-950"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-ink-950/50 hover:bg-cream-2 hover:text-ink-950" aria-label="Limpar busca">
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
        </div>
      </div>

      {/* Abas fixas */}
      <div className="sticky top-16 z-30 mt-10 border-y border-line bg-cream/95 backdrop-blur">
        <div className="container-x">
          <div role="tablist" aria-label="Categorias" className="-mx-5 flex overflow-x-auto px-5 no-scrollbar sm:mx-0 sm:px-0">
            {tabs.map((t) => {
              const active = filter === t.id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(t.id);
                    document.getElementById('cardapio-lista')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className={`relative h-14 shrink-0 px-4 text-[13px] font-semibold uppercase tracking-[.14em] transition-colors first:pl-0 ${active ? 'text-ink-950' : 'text-ink-950/50 hover:text-ink-950'}`}
                >
                  {t.label}
                  {active && <span className={`absolute bottom-0 right-4 h-[3px] bg-mustard-dark ${t.id === 'todos' ? 'left-0' : 'left-4'}`} />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div id="cardapio-lista" className="container-x scroll-mt-[130px] pb-16 pt-4 sm:pb-24">
        {groups.length === 0 && (
          <div className="py-20 text-center">
            <p className="display text-4xl text-ink-950">Nada encontrado</p>
            <p className="mt-3 text-ink-950/60">Tente outro nome ou ingrediente.</p>
            <button onClick={() => { setQuery(''); setFilter('todos'); }} className="btn-line-dark mt-8">Ver cardápio completo</button>
          </div>
        )}

        {groups.map((g) => (
          <div key={g.id} id={`cat-${g.id}`} className="scroll-mt-[130px] pt-12">
            <div className="flex items-end justify-between gap-4 border-b-2 border-ink-950 pb-3">
              <h3 className="display text-[44px] text-ink-950 sm:text-[56px]">{g.label}</h3>
              <span className="label pb-2 text-ink-950/50">{g.items.length} {g.items.length === 1 ? 'item' : 'itens'}</span>
            </div>
            {g.id === 'adicionais' && (
              <p className="mt-4 max-w-2xl text-[15px] text-ink-950/60">Escolha os adicionais ao montar seu lanche ou peça avulso. Valores confirmados no atendimento.</p>
            )}
            <ul className="grid gap-x-14 lg:grid-cols-2">
              {g.items.map((p) => (
                <MenuItem key={p.id} product={p} onSelect={onSelect} />
              ))}
            </ul>
          </div>
        ))}

        <p className="mt-12 text-sm text-ink-950/50">Itens marcados como “Consultar” têm o valor confirmado no atendimento pelo WhatsApp.</p>
      </div>
    </section>
  );
}
