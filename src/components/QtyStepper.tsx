import { Minus, Plus } from 'lucide-react';

export function QtyStepper({ value, onDec, onInc, size = 'md', label }: { value: number; onDec: () => void; onInc: () => void; size?: 'sm' | 'md'; label: string }) {
  const b = size === 'sm' ? 'h-9 w-9' : 'h-[50px] w-12';
  return (
    <div className="inline-flex items-center overflow-hidden rounded-full border border-line-strong">
      <button onClick={onDec} className={`${b} grid place-items-center text-ink-950/65 transition-colors hover:bg-cream-2 hover:text-ink-950`} aria-label={`Diminuir quantidade de ${label}`}>
        <Minus className="h-4 w-4" />
      </button>
      <span className={`min-w-8 text-center font-bold text-ink-950 ${size === 'sm' ? 'text-sm' : 'text-base'}`} aria-live="polite">{value}</span>
      <button onClick={onInc} className={`${b} grid place-items-center text-ink-950/65 transition-colors hover:bg-cream-2 hover:text-ink-950`} aria-label={`Aumentar quantidade de ${label}`}>
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
