import type { CategoryId } from '../types.ts';

/** Abre o cardápio completo já filtrado na categoria. */
export function goToCategory(id: CategoryId) {
  window.dispatchEvent(new CustomEvent<CategoryId>('lb:category', { detail: id }));
  document.getElementById('cardapio-lista')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
