import { useEffect, useState } from 'react';

const KEY = 'lb-intro-seen';
const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function seen() {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Abertura: letras sobem de máscaras, linha mostarda cresce e a cortina se abre.
 * Aparece uma vez por sessão; clique ou tecla pula. Respeita "reduzir movimento".
 */
export function Intro({ onDone }: { onDone: () => void }) {
  const [skip] = useState(() => seen() || reduced());
  const [phase, setPhase] = useState<'in' | 'out' | 'gone'>(skip ? 'gone' : 'in');

  useEffect(() => {
    if (skip) {
      onDone();
      return;
    }
    document.documentElement.style.overflow = 'hidden';
    const t1 = setTimeout(() => setPhase('out'), 1900);
    const t2 = setTimeout(finish, 2900);
    const onKey = () => leave();
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function finish() {
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* sem armazenamento: a abertura apenas volta na próxima visita */
    }
    document.documentElement.style.overflow = '';
    setPhase('gone');
  }

  function leave() {
    setPhase('out');
    onDone();
    setTimeout(finish, 1000);
  }

  // libera as animações do topo enquanto a cortina abre
  useEffect(() => {
    if (phase === 'out') onDone();
  }, [phase, onDone]);

  if (phase === 'gone') return null;
  const out = phase === 'out';

  const word = (text: string, delay: number, cls: string) => (
    <span className={`flex ${cls}`} aria-hidden="true">
      {text.split('').map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[.04em]">
          <span className="intro-letter inline-block" style={{ animationDelay: `${delay + i * 55}ms` }}>
            {ch}
          </span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="fixed inset-0 z-[200] cursor-pointer" onClick={leave} role="presentation" aria-label="Abertura Luciano Burger">
      {/* Cortina em duas metades */}
      <div className={`absolute inset-x-0 top-0 h-1/2 bg-ink-950 transition-transform duration-[1000ms] ease-curtain ${out ? '-translate-y-full' : ''}`} />
      <div className={`absolute inset-x-0 bottom-0 h-1/2 bg-ink-950 transition-transform duration-[1000ms] ease-curtain ${out ? 'translate-y-full' : ''}`} />

      <div className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-500 ${out ? 'scale-[.96] opacity-0' : ''}`}>
        <h1 className="display flex flex-col items-center text-[clamp(64px,15vw,190px)] leading-[.86]">
          {word('LUCIANO', 100, 'text-paper')}
          {word('BURGER', 520, 'text-mustard')}
        </h1>
        <span className="intro-line mt-6 block h-[2px] w-[min(70vw,520px)] origin-left bg-mustard" />
        <span className="intro-tag label mt-5 text-paper-mute">Hamburgueria · Cardápio digital</span>
      </div>

      <button onClick={(e) => { e.stopPropagation(); leave(); }} className={`label absolute bottom-6 right-6 text-paper-mute transition-opacity hover:text-paper ${out ? 'opacity-0' : ''}`}>
        Pular
      </button>

      <style>{`
        .intro-letter { transform: translateY(110%); animation: introUp 1s cubic-bezier(.16,1,.3,1) forwards; }
        .intro-line { transform: scaleX(0); animation: introLine 1.1s cubic-bezier(.77,0,.18,1) .9s forwards; }
        .intro-tag { opacity: 0; animation: fadeIn .8s ease 1.2s forwards; }
        @keyframes introUp { to { transform: none; } }
        @keyframes introLine { to { transform: scaleX(1); } }
      `}</style>
    </div>
  );
}
