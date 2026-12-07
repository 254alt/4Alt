import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import {
  CartMap,
  DishCategory,
  DishItem,
  formatKes,
  MENU_CATEGORIES,
  MENU_ITEMS,
} from '../data/menuData';

interface MenuSectionProps {
  cart: CartMap;
  onIncrement: (dish: DishItem) => void;
  onDecrement: (dishName: string) => void;
}

type CategoryFilter = 'All' | DishCategory;

export function MenuSection({ cart, onIncrement, onDecrement }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const categories: CategoryFilter[] = ['All', ...MENU_CATEGORIES];
  const visibleItems =
    selectedCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.cat === selectedCategory);

  return (
    <section id="menu" className="py-10">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
        <div>
          <h2 className="text-3xl font-bold text-[var(--ink)]">Menu</h2>
          <p className="text-[var(--muted)] mt-1">
            Freshly prepared to order. Tap Add to build your meal.
          </p>
        </div>
      </div>

      <div role="tablist" aria-label="Menu categories" className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[44px] px-4 py-2 rounded-full border text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                isSelected
                  ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                  : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--ink)]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
        {visibleItems.map((item) => {
          const qty = cart[item.name]?.qty ?? 0;
          return (
            <article
              key={item.name}
              className="flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden shadow-[var(--shadow)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)] transition-all"
            >
              <div
                className={`relative aspect-[4/3] overflow-hidden bg-[var(--sky)] ${
                  item.isCold ? 'dish-chill' : 'dish-steam'
                }`}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover block dish-live-img"
                />
                {item.tag && (
                  <span className="absolute top-2.5 left-2.5 z-10 px-2.5 py-1 rounded-full bg-[var(--badge-bg)] text-[var(--badge-ink)] text-xs font-semibold backdrop-blur-sm">
                    {item.tag}
                  </span>
                )}
              </div>

              <div className="flex flex-col flex-1 p-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold)] mb-1">
                  {item.cat}
                </span>
                <h3 className="text-lg font-bold text-[var(--ink)] mb-1">{item.name}</h3>
                <p className="text-sm text-[var(--muted)] leading-snug mb-4 flex-1">{item.desc}</p>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--line)]">
                  <span className="font-extrabold text-base text-[var(--ink)] tabular-nums">
                    {formatKes(item.price)}
                  </span>

                  {qty > 0 ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Remove one ${item.name}`}
                        onClick={() => onDecrement(item.name)}
                        className="w-10 h-10 rounded-xl border border-[var(--green-border)] bg-[var(--green-btn)] hover:bg-[var(--green-btn-hover)] text-[var(--green-ink)] font-bold flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="min-w-[20px] text-center font-bold text-sm tabular-nums text-[var(--ink)]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Add one ${item.name}`}
                        onClick={() => onIncrement(item)}
                        className="w-10 h-10 rounded-xl border border-[var(--green-border)] bg-[var(--green-btn)] hover:bg-[var(--green-btn-hover)] text-[var(--green-ink)] font-bold flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onIncrement(item)}
                      className="min-h-[44px] px-4 py-2 rounded-xl border border-[var(--green-border)] bg-[var(--green-btn)] hover:bg-[var(--green-btn-hover)] text-[var(--green-ink)] font-bold text-sm cursor-pointer transition-colors"
                    >
                      Add
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
