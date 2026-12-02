import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { SITE } from '../config/site.ts';
import type { Product } from '../types.ts';
import { ProductVisual } from './ProductVisual.tsx';
import { openWhatsappGreeting } from './whatsappActions.ts';

type Theme = 'dark' | 'mustard' | 'brasa';

interface Slide {
  key: string;
  theme: Theme;
  kicker: string;
  title: string[];
  text: string;
  productId?: string;
  cta: 'select' | 'whatsapp';
  ctaLabel: string;
  ghost: string;
}

const SLIDES: Slide[] = [
  {
    key: 'gourmet', theme: 'dark', kicker: 'Destaque da casa', title: ['X\u2011Gourmet'], ghost: 'Gourmet',
    text: 'Hambúrguer caseiro duplo, queijo cheddar, bacon em fatias, cebola caramelizada no molho barbecue e tomate.',
    productId: 'x-gourmet', cta: 'select', ctaLabel: 'Pedir o meu',
  },
  {
    key: 'batata', theme: 'mustard', kicker: 'Porções', title: ['Batata', 'frita'], ghost: 'Batata',
    text: 'Pequena R$ 13,00 · Média R$ 17,00 · Grande R$ 20,00. Escolha o tamanho e adicione ao pedido.',
    productId: 'batata-frita', cta: 'select', ctaLabel: 'Escolher tamanho',
  },
  {
    key: 'nordestino', theme: 'brasa', kicker: 'Sanduíche especial', title: ['Nordestino', 'de Sol'], ghost: 'Nordeste',
    text: 'Isca de carne de sol, queijo coalho acebolado e tomate.',
    productId: 'nordestino-de-sol', cta: 'select', ctaLabel: 'Quero esse',
  },
  {
    key: 'whats', theme: 'dark', kicker: 'Pedido sem complicação', title: ['Monte.', 'Envie.', 'Pronto.'], ghost: 'WhatsApp',
    text: `Escolha no cardápio, personalize com adicionais e o pedido chega organizado no nosso WhatsApp ${SITE.whatsappDisplay}.`,
    cta: 'whatsapp', ctaLabel: 'Chamar no WhatsApp',
  },
];

const THEME: Record<Theme, { bg: string; text: string; sub: string; accent: string; ghost: string; btn: string; btn2: string }> = {
  dark: { bg: 'bg-ink-950', text: 'text-paper', sub: 'text-paper-dim', accent: 'text-mustard', ghost: 'rgba(246,241,231,.06)', btn: 'btn-mustard', btn2: 'btn-line-light' },
  mustard: { bg: 'bg-mustard', text: 'text-ink-950', sub: 'text-ink-950/75', accent: 'text-brasa', ghost: 'rgba(15,13,11,.08)', btn: 'btn-ink', btn2: 'btn-line-dark' },
  brasa: { bg: 'bg-brasa', text: 'text-paper', sub: 'text-paper/75', accent: 'text-mustard-light', ghost: 'rgba(246,241,231,.06)', btn: 'btn-mustard', btn2: 'btn-line-light' },
};

const DURATION = 6500;

export function HeroCarousel({ products, onSelect, ready }: { products: Product[]; onSelect: (p: Product) => void; ready: boolean }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const n = SLIDES.length;

  const go = useCallback((v: number) => setI(((v % n) + n) % n), [n]);

  useEffect(() => {
    if (!ready || paused) return;
    const t = setTimeout(() => go(i + 1), DURATION);
    return () => clearTimeout(t);
  }, [i, ready, paused, go]);

  useEffect(() => {
    const vis = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', vis);
    return () => document.removeEventListener('visibilitychange', vis);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => (drag.current = { x: e.clientX, y: e.clientY });
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - d.y)) go(i + (dx < 0 ? 1 : -1));
  };

  const theme = THEME[SLIDES[i].theme];

  return (
    <section
      id="inicio"
      className={`grain relative isolate overflow-hidden transition-colors duration-[900ms] ease-expo ${theme.bg}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      aria-roledescription="carrossel"
      aria-label="Destaques"
    >
      <div className="relative min-h-[640px] sm:min-h-[680px] lg:h-[min(calc(100svh-160px),760px)] lg:min-h-[600px]">
        {SLIDES.map((s, idx) => {
          const active = idx === i && ready;
          const th = THEME[s.theme];
          const product = s.productId ? products.find((p) => p.id === s.productId) : undefined;
          const d = (ms: number): CSSProperties => ({ transitionDelay: active ? `${ms}ms` : '0ms' });
          return (
            <div
              key={s.key}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} de ${n}`}
              aria-hidden={idx !== i}
              className={`absolute inset-0 ${idx === i ? 'z-10' : 'pointer-events-none z-0'} ${active ? 'is-in' : ''}`}
            >
              {/* Palavra gigante de fundo */}
              <span
                aria-hidden="true"
                className={`display pointer-events-none absolute -bottom-[.12em] left-0 whitespace-nowrap text-[clamp(160px,30vw,420px)] transition-all duration-[1.6s] ease-expo ${active ? 'translate-x-0 opacity-100' : 'translate-x-16 opacity-0'}`}
                style={{ color: th.ghost }}
              >
                {s.ghost}
              </span>

              <div className="container-x relative grid h-full items-end gap-8 pb-28 pt-10 sm:items-center sm:pb-24 lg:grid-cols-[1.1fr_.9fr] lg:pb-16 lg:pt-0">
                {/* Texto */}
                <div className={th.text}>
                  <p className={`label flex items-center gap-3 transition-all duration-700 ease-expo ${th.accent} ${active ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`} style={d(150)}>
                    <span className="h-px w-8 bg-current" /> {s.kicker}
                  </p>
                  <h2 className="display mt-5 text-[clamp(60px,9vw,136px)]">
                    {s.title.map((line, li) => (
                      <span key={li} className="mask block">
                        <span style={d(250 + li * 110)}>{line}</span>
                      </span>
                    ))}
                  </h2>
                  <p className={`mt-6 max-w-[44ch] text-base leading-relaxed transition-all duration-1000 ease-expo sm:text-lg ${th.sub} ${active ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`} style={d(550)}>
                    {s.text}
                  </p>
                  <div className={`mt-8 flex flex-wrap gap-3 transition-all duration-1000 ease-expo ${active ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`} style={d(700)}>
                    {s.cta === 'whatsapp' ? (
                      <button onClick={openWhatsappGreeting} className={th.btn} tabIndex={idx === i ? 0 : -1}>
                        <MessageCircle className="h-4 w-4" /> {s.ctaLabel}
                      </button>
                    ) : (
                      product && (
                        <button onClick={() => onSelect(product)} className={th.btn} tabIndex={idx === i ? 0 : -1}>
                          {s.ctaLabel} <ArrowRight className="h-4 w-4" />
                        </button>
                      )
                    )}
                    <a href="#cardapio" className={th.btn2} tabIndex={idx === i ? 0 : -1}>Ver cardápio</a>
                  </div>
                </div>

                {/* Visual */}
                <div className="relative mx-auto hidden w-full max-w-[460px] sm:block">
                  <div className={`transition-all duration-[1.4s] ease-expo ${active ? 'translate-y-0 rotate-0 opacity-100' : 'translate-y-16 rotate-6 opacity-0'}`} style={d(300)}>
                    <div className="drift">
                      {product ? (
                        <div className="group aspect-[4/5] overflow-hidden rounded-[28px] shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)] ring-1 ring-white/10">
                          <ProductVisual product={product} size="hero" />
                        </div>
                      ) : (
                        <OrderTicket />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controles */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <div className="container-x flex items-center gap-4 pb-6 sm:gap-6 sm:pb-8">
          <div className="flex flex-1 gap-2">
            {SLIDES.map((s, idx) => (
              <button key={s.key} onClick={() => go(idx)} className="group flex-1 py-3" aria-label={`Ir para o destaque ${idx + 1}: ${s.title.join(' ')}`} aria-current={idx === i}>
                <span className={`relative block h-[3px] overflow-hidden rounded-full ${theme.text === 'text-ink-950' ? 'bg-ink-950/15' : 'bg-white/15'}`}>
                  {idx < i && <span className={`absolute inset-0 ${theme.text === 'text-ink-950' ? 'bg-ink-950' : 'bg-paper'}`} />}
                  {idx === i && (
                    <span
                      key={`${i}-${paused}-${ready}`}
                      className={`absolute inset-0 origin-left ${theme.text === 'text-ink-950' ? 'bg-ink-950' : 'bg-mustard'}`}
                      style={{ animation: ready && !paused ? `progress ${DURATION}ms linear forwards` : 'none', transform: ready && !paused ? undefined : 'scaleX(1)' }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
          <span className={`label tabular-nums ${theme.text}`}>
            {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
          <div className="flex gap-2">
            {[{ d: -1, I: ArrowLeft, l: 'Anterior' }, { d: 1, I: ArrowRight, l: 'Próximo' }].map(({ d, I, l }) => (
              <button
                key={l}
                onClick={() => go(i + d)}
                aria-label={l}
                className={`grid h-11 w-11 place-items-center rounded-full border transition-all duration-300 ${theme.text === 'text-ink-950' ? 'border-ink-950/25 text-ink-950 hover:bg-ink-950 hover:text-mustard' : 'border-white/25 text-paper hover:bg-paper hover:text-ink-950'}`}
              >
                <I className="h-4 w-4" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Cartão ilustrativo do formato da mensagem enviada ao WhatsApp. */
function OrderTicket() {
  const lines = [
    ['1x', 'X-Gourmet', 'consultar'],
    ['2x', 'Batata Frita (Grande)', 'R$ 40,00'],
    ['1x', 'Refrigerante Lata', 'consultar'],
  ];
  return (
    <div className="rotate-[-3deg] rounded-[28px] bg-paper p-7 text-ink-950 shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)]">
      <div className="flex items-center justify-between">
        <span className="label text-ink-950/60">Exemplo de pedido</span>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-whats text-white">
          <MessageCircle className="h-4 w-4" />
        </span>
      </div>
      <p className="display mt-4 text-4xl">Novo pedido</p>
      <ul className="mt-5 divide-y divide-ink-950/10 border-y border-ink-950/10">
        {lines.map(([q, name, price]) => (
          <li key={name} className="flex items-baseline justify-between gap-3 py-3 text-sm">
            <span><b>{q}</b> {name}</span>
            <span className="text-ink-950/60">{price}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-baseline justify-between">
        <span className="display text-2xl">Total</span>
        <span className="display text-3xl text-brasa">R$ 40,00</span>
      </div>
      <p className="mt-1 text-right text-[11px] text-ink-950/50">+ itens com valor a confirmar</p>
    </div>
  );
}
