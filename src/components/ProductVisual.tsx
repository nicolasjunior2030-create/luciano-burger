import { asset } from '../lib/assets.ts';
import type { CategoryId, Product } from '../types.ts';

const TONES: Record<CategoryId, { bg: string; fg: string; accent: string; seal: string }> = {
  hamburgueres: { bg: '#171411', fg: '#f6f1e7', accent: '#e3a21a', seal: '#e3a21a' },
  especiais: { bg: '#e3a21a', fg: '#0f0d0b', accent: '#5e1b0f', seal: '#0f0d0b' },
  files: { bg: '#5e1b0f', fg: '#f6f1e7', accent: '#f0b93f', seal: '#f0b93f' },
  porcoes: { bg: '#eee6d6', fg: '#0f0d0b', accent: '#5e1b0f', seal: '#5e1b0f' },
  bebidas: { bg: '#25201b', fg: '#f6f1e7', accent: '#f0b93f', seal: '#c9c0b1' },
  adicionais: { bg: '#e4d9c4', fg: '#0f0d0b', accent: '#5e1b0f', seal: '#5e1b0f' },
};

const CAT_LABEL: Record<CategoryId, string> = {
  hamburgueres: 'Hambúrguer',
  especiais: 'Sanduíche especial',
  files: 'Filé',
  porcoes: 'Porção',
  bebidas: 'Bebida',
  adicionais: 'Adicional',
};

/** Selo circular com texto girando. */
function Seal({ color, id }: { color: string; id: string }) {
  return (
    <svg viewBox="0 0 120 120" className="spin-slow h-full w-full" aria-hidden="true">
      <defs>
        <path id={`seal-${id}`} d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
      </defs>
      <text fill={color} fontSize="11.5" fontWeight="700" letterSpacing="3.2" fontFamily="Archivo Variable, Archivo, sans-serif">
        <textPath href={`#seal-${id}`}>LUCIANO BURGER • HAMBURGUERIA • </textPath>
      </text>
      <circle cx="60" cy="60" r="27" fill="none" stroke={color} strokeWidth="1.5" />
      <text x="60" y="66" textAnchor="middle" fill={color} fontSize="17" fontWeight="800" fontFamily="Archivo Variable, Archivo, sans-serif" style={{ fontStretch: '70%' }}>
        LB
      </text>
    </svg>
  );
}

/**
 * Visual do produto: foto real quando cadastrada; senão, um rótulo tipográfico
 * (estilo embalagem) com nome, categoria e ingredientes oficiais.
 */
export function ProductVisual({ product, size = 'card', className = '' }: { product: Product; size?: 'card' | 'hero' | 'thumb'; className?: string }) {
  const img = asset(product.image);
  if (img) {
    return <img src={img} alt={product.name} loading="lazy" className={`h-full w-full object-cover transition-transform duration-[1.2s] ease-expo group-hover:scale-[1.05] ${className}`} />;
  }
  const t = TONES[product.category];
  const ingredients = product.description.replace(/\.$/, '').split(/,\s*|\s+e\s+/).slice(0, 4);
  const big = size === 'hero';
  const thumb = size === 'thumb';
  const name = product.name.replace(/-/g, '\u2011'); // hífen que não quebra linha
  const nameSize = thumb ? 'text-[15px]' : big ? 'text-[clamp(56px,7vw,104px)]' : name.length > 16 ? 'text-[34px]' : name.length > 10 ? 'text-[40px]' : 'text-[48px]';

  return (
    <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${thumb ? 'p-2' : big ? 'p-8 sm:p-10' : 'p-5'} ${className}`} style={{ background: t.bg, color: t.fg }}>
      {!thumb && (
        <>
          <div className="flex items-start justify-between gap-3">
            <span className="text-[10px] font-bold uppercase tracking-[.24em]" style={{ color: t.accent }}>{CAT_LABEL[product.category]}</span>
          </div>
          <div className={`pointer-events-none absolute ${big ? '-right-10 -top-10 h-56 w-56' : '-right-8 -top-8 h-32 w-32'} opacity-25 transition-transform duration-[1.4s] ease-expo group-hover:rotate-45`}>
            <Seal color={t.seal} id={`${product.id}-${size}`} />
          </div>
        </>
      )}
      <div className="relative">
        <p className={`display ${nameSize} transition-transform duration-[1.2s] ease-expo group-hover:-translate-y-1`}>{name}</p>
        {!thumb && (
          <>
            <span className="mt-4 block h-[2px] w-12 transition-all duration-700 ease-expo group-hover:w-20" style={{ background: t.accent }} />
            <p className="mt-3 text-[10px] font-semibold uppercase leading-relaxed tracking-[.18em] opacity-75">{ingredients.join(' · ')}</p>
          </>
        )}
      </div>
    </div>
  );
}
