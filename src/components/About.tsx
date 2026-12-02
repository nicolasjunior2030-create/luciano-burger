import type { Product } from '../types.ts';
import { Reveal } from './Reveal.tsx';

export function About({ products }: { products: Product[] }) {
  const n = (cats: string[]) => products.filter((p) => cats.includes(p.category)).length;
  const facts = [
    { value: n(['hamburgueres', 'especiais', 'files']), label: 'lanches no cardápio' },
    { value: n(['adicionais']), label: 'adicionais para personalizar' },
    { value: n(['bebidas']), label: 'opções de bebida' },
  ];
  return (
    <section id="sobre" className="grain relative overflow-hidden bg-ink-950 py-24 text-paper sm:py-32" aria-labelledby="sobre-title">
      <span aria-hidden="true" className="display pointer-events-none absolute -right-[.1em] top-1/2 -translate-y-1/2 text-[clamp(200px,34vw,480px)] text-white/[.035]">LB</span>
      <div className="container-x relative grid gap-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
        <Reveal>
          <p className="label text-mustard">Sobre a Luciano Burger</p>
          <h2 id="sobre-title" className="display mt-5 text-[clamp(54px,8vw,104px)]">
            <span className="mask block"><span>Lanche bem</span></span>
            <span className="mask block"><span style={{ transitionDelay: '100ms' }}>servido, sem</span></span>
            <span className="mask block text-mustard"><span style={{ transitionDelay: '200ms' }}>complicação.</span></span>
          </h2>
        </Reveal>
        <Reveal className="lg:pt-12" delay={150}>
          <p className="text-lg leading-relaxed text-paper">
            A Luciano Burger trabalha com um cardápio direto: do X-Burguer clássico ao X-Gourmet com hambúrguer caseiro duplo, passando pelos filés, pelos nordestinos com queijo coalho e pelas porções de batata.
          </p>
          <p className="mt-5 leading-relaxed text-paper-dim">Você escolhe, ajusta do seu jeito e o pedido chega pronto no nosso WhatsApp.</p>
          <dl className="mt-12 grid grid-cols-3 border-t border-white/10">
            {facts.map((f) => (
              <div key={f.label} className="border-r border-white/10 pr-3 pt-6 last:border-0 [&:not(:first-child)]:pl-5">
                <dt className="sr-only">{f.label}</dt>
                <dd className="display text-6xl text-mustard sm:text-7xl">{f.value}</dd>
                <dd className="mt-2 text-[13px] leading-snug text-paper-dim">{f.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
