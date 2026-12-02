import { Menu, MessageCircle, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext.tsx';
import { CATEGORIES } from '../data/menu.ts';
import { goToCategory } from '../lib/nav.ts';
import { openWhatsappGreeting } from './whatsappActions.ts';
import { Wordmark } from './Wordmark.tsx';

const NAV = [
  { href: '#inicio', label: 'Início' },
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
];

export function Header() {
  const { count, setOpen, bump } = useCart();
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 120);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  const search = () => {
    setMenuOpen(false);
    document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => (document.getElementById('busca') as HTMLInputElement | null)?.focus({ preventScroll: true }), 700);
  };

  const icon = 'grid h-11 w-11 place-items-center rounded-full text-paper transition-colors hover:bg-white/10';

  return (
    <>
      <header className="sticky top-0 z-50 bg-ink-950 text-paper shadow-[0_1px_0_rgba(255,255,255,.06)]">
        <div className={`container-x flex items-center justify-between gap-6 transition-[height] duration-500 ease-expo ${compact ? 'h-16' : 'h-[76px]'}`}>
          <a href="#inicio" aria-label="Luciano Burger — início" onClick={() => setMenuOpen(false)}>
            <Wordmark className={`transition-all duration-500 ease-expo ${compact ? '!text-[24px]' : '!text-[28px]'}`} />
          </a>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Principal">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="group relative py-2 text-[13px] font-semibold uppercase tracking-[.14em] text-paper-dim transition-colors hover:text-paper">
                {n.label}
                <span className="absolute bottom-0 left-0 h-[2px] w-full origin-right scale-x-0 bg-mustard transition-transform duration-500 ease-expo group-hover:origin-left group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button onClick={search} className={icon} aria-label="Buscar no cardápio">
              <Search className="h-5 w-5" />
            </button>
            <button onClick={openWhatsappGreeting} className={`${icon} hidden sm:grid`} aria-label="Falar no WhatsApp">
              <MessageCircle className="h-5 w-5" />
            </button>
            <button onClick={() => setOpen(true)} className={`${icon} relative`} aria-label={`Abrir pedido (${count} ${count === 1 ? 'item' : 'itens'})`}>
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span key={bump} className="animate-bump absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-mustard px-1 text-[11px] font-bold text-ink-950">
                  {count}
                </span>
              )}
            </button>
            <a href="#cardapio" className="btn-mustard ml-2 hidden !min-h-[42px] !px-5 md:inline-flex">
              Fazer pedido
            </a>
            <button className={`${icon} lg:hidden`} onClick={() => setMenuOpen((v) => !v)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}>
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Categorias (desktop) */}
        <div className={`hidden overflow-hidden border-t border-white/[.06] transition-all duration-500 ease-expo lg:block ${compact ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100'}`}>
          <div className="container-x flex h-12 items-center justify-center gap-10">
            {CATEGORIES.map((c) => (
              <button key={c.id} onClick={() => goToCategory(c.id)} className="text-[12px] font-semibold uppercase tracking-[.16em] text-paper-mute transition-colors hover:text-mustard">
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Menu mobile */}
      <div id="mobile-menu" className={`fixed inset-0 z-[60] bg-ink-950 text-paper transition-[clip-path] duration-700 ease-curtain lg:hidden ${menuOpen ? '[clip-path:inset(0_0_0_0)]' : 'pointer-events-none [clip-path:inset(0_0_100%_0)]'}`}>
        <div className="container-x flex h-[76px] items-center justify-between">
          <Wordmark />
          <button className={icon} onClick={() => setMenuOpen(false)} aria-label="Fechar menu">
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav className="container-x flex flex-col pt-4" aria-label="Menu mobile">
          {NAV.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setMenuOpen(false)}
              className={`display border-b border-white/10 py-5 text-[46px] transition-all duration-700 ease-expo ${menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
              style={{ transitionDelay: menuOpen ? `${200 + i * 70}ms` : '0ms' }}
            >
              {n.label}
            </a>
          ))}
          <div className="mt-8 grid gap-3">
            <a href="#cardapio" onClick={() => setMenuOpen(false)} className="btn-mustard w-full">Fazer pedido</a>
            <button onClick={() => { setMenuOpen(false); openWhatsappGreeting(); }} className="btn-line-light w-full">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
