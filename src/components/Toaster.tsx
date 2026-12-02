import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { onToast } from '../lib/toast.ts';

export function Toaster() {
  const [msg, setMsg] = useState<{ text: string; id: number } | null>(null);
  useEffect(() => onToast((text) => setMsg({ text, id: Date.now() })), []);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 2400);
    return () => clearTimeout(t);
  }, [msg]);
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-24 z-[80] flex justify-center px-4">
      {msg && (
        <div key={msg.id} className="flex max-w-md items-center gap-3 rounded-full bg-ink-950 py-2.5 pl-2.5 pr-5 text-sm font-semibold text-paper shadow-2xl" style={{ animation: 'sheetUp .25s ease' }}>
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mustard text-ink-950"><Check className="h-4 w-4" strokeWidth={3} /></span>
          {msg.text}
        </div>
      )}
    </div>
  );
}
