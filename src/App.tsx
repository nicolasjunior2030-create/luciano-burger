import { useCallback, useState } from 'react';
import { About } from './components/About.tsx';
import { AnnouncementBar } from './components/AnnouncementBar.tsx';
import { Benefits } from './components/Benefits.tsx';
import { CartDrawer } from './components/CartDrawer.tsx';
import { CategoryShortcuts } from './components/CategoryShortcuts.tsx';
import { Contact } from './components/Contact.tsx';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { HeroCarousel } from './components/HeroCarousel.tsx';
import { Intro } from './components/Intro.tsx';
import { Marquee } from './components/Marquee.tsx';
import { needsModal } from './components/MenuItem.tsx';
import { MenuSection } from './components/MenuSection.tsx';
import { MobileCartBar } from './components/MobileCartBar.tsx';
import { ProductModal } from './components/ProductModal.tsx';
import { Shelf } from './components/Shelf.tsx';
import { Toaster } from './components/Toaster.tsx';
import { useCart } from './context/CartContext.tsx';
import { useMenu } from './hooks/useMenu.ts';
import { goToCategory } from './lib/nav.ts';
import { toast } from './lib/toast.ts';
import type { CategoryId, Product } from './types.ts';

export default function App() {
  const { products } = useMenu();
  const { add } = useCart();
  const [selected, setSelected] = useState<Product | null>(null);
  const [ready, setReady] = useState(false);
  const extras = products.filter((p) => p.category === 'adicionais');
  const by = (...cats: CategoryId[]) => products.filter((p) => cats.includes(p.category));

  /** Lanches e itens com opções abrem a janela de personalização; os demais vão direto ao pedido. */
  const onSelect = useCallback(
    (p: Product) => {
      if (needsModal(p)) return setSelected(p);
      add({ productId: p.id, name: p.name, unitPrice: p.price, extras: [], note: '', qty: 1, image: p.image, art: p.art, description: p.description });
      toast(`${p.name} adicionado ao pedido`);
    },
    [add],
  );
  const close = useCallback(() => setSelected(null), []);
  const onIntroDone = useCallback(() => setReady(true), []);

  return (
    <>
      <Intro onDone={onIntroDone} />
      <a href="#cardapio" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-ink-950">
        Pular para o cardápio
      </a>
      <AnnouncementBar />
      <Header />
      <main>
        <HeroCarousel products={products} onSelect={onSelect} ready={ready} />
        <CategoryShortcuts products={products} />
        <Shelf id="casa" kicker="Sugestões" title="Os da" accent="casa" products={products.filter((p) => p.featured)} onSelect={onSelect} />
        <Marquee products={products} />
        <Shelf id="burgers" kicker="Do X-Burguer ao X-Tudo" title="Hambúrgueres" products={by('hamburgueres')} onSelect={onSelect} onSeeAll={() => goToCategory('hamburgueres')} />
        <Benefits />
        <Shelf id="files" kicker="Para quem quer mais" title="Filés e" accent="especiais" products={by('files', 'especiais')} onSelect={onSelect} onSeeAll={() => goToCategory('files')} />
        <Shelf id="porcoes" kicker="Para acompanhar" title="Porções e" accent="bebidas" products={by('porcoes', 'bebidas')} onSelect={onSelect} onSeeAll={() => goToCategory('bebidas')} />
        <About products={products} />
        <MenuSection products={products} onSelect={onSelect} />
        <Contact />
      </main>
      <Footer />
      <MobileCartBar />
      <CartDrawer />
      <ProductModal product={selected} extras={extras} onClose={close} />
      <Toaster />
    </>
  );
}
