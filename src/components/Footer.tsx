import { MessageCircle } from 'lucide-react';
import { SITE } from '../config/site.ts';
import { CATEGORIES } from '../data/menu.ts';
import { goToCategory } from '../lib/nav.ts';
import { openWhatsappGreeting } from './whatsappActions.ts';
import { Wordmark } from './Wordmark.tsx';

export function Footer() {
  const head = 'label mb-5 text-paper-mute';
  const link = 'text-[15px] text-paper-dim transition-colors hover:text-mustard';
  return (
    <footer className="bg-ink-950 pb-28 pt-16 text-paper md:pb-10">
      <div className="container-x grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Wordmark className="!text-[40px]" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper-dim">Hambúrgueres, sanduíches especiais, filés, porções e bebidas. Pedidos pelo WhatsApp.</p>
        </div>
        <nav aria-label="Cardápio">
          <p className={head}>Cardápio</p>
          <ul className="space-y-3">
            {CATEGORIES.map((c) => (
              <li key={c.id}><button onClick={() => goToCategory(c.id)} className={link}>{c.label}</button></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Institucional">
          <p className={head}>Institucional</p>
          <ul className="space-y-3">
            <li><a href="#inicio" className={link}>Início</a></li>
            <li><a href="#sobre" className={link}>Sobre</a></li>
            <li><a href="#contato" className={link}>Contato</a></li>
            {SITE.instagram && <li><a href={`https://instagram.com/${SITE.instagram}`} target="_blank" rel="noreferrer" className={link}>Instagram</a></li>}
          </ul>
        </nav>
        <div>
          <p className={head}>Atendimento</p>
          <button onClick={openWhatsappGreeting} className="group flex items-center gap-3 text-left">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-whats text-white"><MessageCircle className="h-5 w-5" /></span>
            <span>
              <span className="block text-xs text-paper-mute">WhatsApp</span>
              <span className="block font-bold group-hover:text-mustard">{SITE.whatsappDisplay}</span>
            </span>
          </button>
          {SITE.address && <p className="mt-5 text-sm text-paper-dim">{SITE.address}</p>}
          {SITE.hours.length > 0 && <p className="mt-2 text-sm text-paper-dim">{SITE.hours.join(' · ')}</p>}
        </div>
      </div>
      <div className="container-x mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-paper-mute sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} {SITE.name}. Todos os direitos reservados.</span>
        <span>Valores marcados como “consultar” são confirmados no atendimento.</span>
      </div>
    </footer>
  );
}
