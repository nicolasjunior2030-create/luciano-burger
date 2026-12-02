import { useEffect, useState } from 'react';
import { SITE } from '../config/site.ts';

const MESSAGES = [
  `Peça pelo WhatsApp ${SITE.whatsappDisplay}`,
  'Batata frita a partir de R$ 13,00',
  'Personalize seu lanche com adicionais',
];

/** Faixa de avisos do topo, com troca suave das mensagens. */
export function AnnouncementBar() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % MESSAGES.length), 4000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative h-9 overflow-hidden bg-mustard text-ink-950">
      {MESSAGES.map((m, idx) => (
        <p
          key={m}
          aria-hidden={idx !== i}
          className={`label absolute inset-0 flex items-center justify-center px-4 text-center !tracking-[.16em] transition-all duration-700 ease-expo ${idx === i ? 'translate-y-0 opacity-100' : idx === (i + MESSAGES.length - 1) % MESSAGES.length ? '-translate-y-full opacity-0' : 'translate-y-full opacity-0'}`}
        >
          {m}
        </p>
      ))}
    </div>
  );
}
