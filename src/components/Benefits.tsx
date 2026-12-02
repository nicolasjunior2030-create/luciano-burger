import { ListChecks, MessageCircle, Search } from 'lucide-react';
import { Reveal } from './Reveal.tsx';

const ITEMS = [
  { icon: Search, title: 'Cardápio completo', text: 'Todos os lanches, porções e bebidas com ingredientes, em um só lugar.' },
  { icon: ListChecks, title: 'Do seu jeito', text: 'Escolha adicionais e deixe observações como “sem tomate”.' },
  { icon: MessageCircle, title: 'Pedido no WhatsApp', text: 'Seu pedido chega organizado, com itens, quantidades e total.' },
];

export function Benefits() {
  return (
    <section className="border-y border-line bg-cream-2" aria-label="Como funciona">
      <div className="container-x grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {ITEMS.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 100} className="flex gap-4 py-8 sm:px-8 sm:first:pl-0 sm:last:pr-0">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink-950 text-mustard">
              <Icon className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[15px] font-bold uppercase tracking-[.06em] text-ink-950">{title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-ink-950/60">{text}</span>
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
