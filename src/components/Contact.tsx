import { ArrowUpRight, Clock, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { SITE } from '../config/site.ts';
import { Reveal } from './Reveal.tsx';
import { openWhatsappGreeting } from './whatsappActions.ts';

export function Contact() {
  const items = [
    SITE.address && { icon: MapPin, label: 'Endereço', value: SITE.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address)}` },
    SITE.hours.length > 0 && { icon: Clock, label: 'Horário', value: SITE.hours.join(' · ') },
    SITE.instagram && { icon: Instagram, label: 'Instagram', value: `@${SITE.instagram}`, href: `https://instagram.com/${SITE.instagram}` },
  ].filter(Boolean) as { icon: typeof MapPin; label: string; value: string; href?: string }[];

  return (
    <section id="contato" className="bg-cream py-16 sm:py-24" aria-labelledby="contato-title">
      <div className="container-x">
        <Reveal className="grain relative overflow-hidden rounded-[32px] bg-mustard px-7 py-14 text-ink-950 sm:px-14 sm:py-20">
          <span aria-hidden="true" className="display pointer-events-none absolute -bottom-[.18em] right-0 text-[clamp(140px,24vw,340px)] text-ink-950/[.06]">Pedido</span>
          <div className="relative grid gap-10 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
            <div>
              <p className="label">Contato · Pedidos</p>
              <h2 id="contato-title" className="display mt-4 text-[clamp(52px,8.5vw,112px)]">Peça pelo WhatsApp</h2>
              <button onClick={openWhatsappGreeting} className="group mt-6 inline-flex items-center gap-3 text-left" aria-label={`Chamar no WhatsApp ${SITE.whatsappDisplay}`}>
                <span className="display text-[clamp(38px,6vw,72px)] underline decoration-2 underline-offset-[10px] transition-all group-hover:decoration-4">{SITE.whatsappDisplay}</span>
                <ArrowUpRight className="h-9 w-9 shrink-0 transition-transform duration-500 ease-expo group-hover:-translate-y-1 group-hover:translate-x-1" />
              </button>
            </div>
            <div className="flex flex-col gap-6">
              {items.length > 0 && (
                <ul className="border-t-2 border-ink-950">
                  {items.map(({ icon: Icon, label, value, href }) => {
                    const inner = (
                      <>
                        <Icon className="h-5 w-5 shrink-0" />
                        <span>
                          <span className="block text-[11px] font-bold uppercase tracking-[.2em] opacity-70">{label}</span>
                          <span className="block font-semibold">{value}</span>
                        </span>
                      </>
                    );
                    return (
                      <li key={label} className="border-b border-ink-950/20">
                        {href ? <a href={href} target="_blank" rel="noreferrer" className="flex items-center gap-4 py-4 hover:underline">{inner}</a> : <div className="flex items-center gap-4 py-4">{inner}</div>}
                      </li>
                    );
                  })}
                </ul>
              )}
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <button onClick={openWhatsappGreeting} className="btn-ink flex-1">
                  <MessageCircle className="h-4 w-4" /> Chamar no WhatsApp
                </button>
                <a href="#cardapio" className="btn-line-dark flex-1">Montar pedido</a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
