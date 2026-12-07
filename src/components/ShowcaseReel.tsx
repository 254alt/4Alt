import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Plus } from 'lucide-react';
import { CartMap, DishItem, formatKes, MENU_ITEMS } from '../data/menuData';

interface ShowcaseReelProps {
  cart: CartMap;
  onAddDish: (dish: DishItem) => void;
}

export function ShowcaseReel({ cart, onAddDish }: ShowcaseReelProps) {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const duration = 4500;

  const current = MENU_ITEMS[idx];
  const inCartQty = cart[current.name]?.qty ?? 0;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 100;
        if (next >= duration) {
          setIdx((i) => (i + 1) % MENU_ITEMS.length);
          return 0;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [playing]);

  const go = (nextIdx: number) => {
    setIdx((nextIdx + MENU_ITEMS.length) % MENU_ITEMS.length);
    setElapsed(0);
  };

  return (
    <section id="kitchen-reel" className="py-10">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-3xl font-bold text-[var(--ink)]">From the kitchen</h2>
          <p className="text-[var(--muted)] mt-1">
            Freshly plated dishes from our menu. Tap any dish below to preview and add to your order.
          </p>
        </div>
        <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold uppercase tracking-wider">
          Chef&apos;s Showcase
        </span>
      </div>

      <div className="relative rounded-[20px] overflow-hidden border border-[var(--line)] bg-black shadow-[var(--shadow-hover)] aspect-[4/3] sm:aspect-[16/9] max-h-[480px] w-full">
        {MENU_ITEMS.map((dish, i) => {
          const isActive = i === idx;
          return (
            <div
              key={dish.name}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ${
                isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <img
                src={dish.img}
                alt={dish.name}
                className={`w-full h-full object-cover block ${
                  isActive ? 'reel-kenburns' : ''
                }`}
              />
            </div>
          );
        })}

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.08) 40%, rgba(0,0,0,0.88) 100%)',
          }}
        />

        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
          <span className="px-3 py-1.5 rounded-full bg-black/60 text-white text-xs font-semibold backdrop-blur-md border border-white/20 tabular-nums">
            {idx + 1} / {MENU_ITEMS.length}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(idx - 1)}
              aria-label="Previous dish"
              className="min-h-[40px] px-3 rounded-full border border-white/30 bg-black/70 hover:bg-black/90 text-white text-xs font-semibold backdrop-blur-md flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Prev</span>
            </button>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="min-h-[40px] px-3.5 rounded-full border border-white/30 bg-black/70 hover:bg-black/90 text-white text-xs font-semibold backdrop-blur-md flex items-center gap-1.5 cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{playing ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={() => go(idx + 1)}
              aria-label="Next dish"
              className="min-h-[40px] px-3 rounded-full border border-white/30 bg-black/70 hover:bg-black/90 text-white text-xs font-semibold backdrop-blur-md flex items-center gap-1 cursor-pointer"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="absolute left-4 right-4 bottom-4 sm:left-5 sm:right-5 sm:bottom-5 flex flex-wrap items-end justify-between gap-3 z-10 text-white">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--gold)] mb-1">
              {current.cat}
            </div>
            <h3 className="text-xl sm:text-3xl font-bold text-white mb-1">{current.name}</h3>
            <p className="text-sm text-white/85 m-0">{current.desc}</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-lg font-extrabold text-white tabular-nums">
              {formatKes(current.price)}
            </span>
            <button
              type="button"
              onClick={() => onAddDish(current)}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-[var(--green-border)] bg-[var(--green-btn)] hover:bg-[var(--green-btn-hover)] text-[var(--green-ink)] font-bold text-sm flex items-center gap-1.5 cursor-pointer transition-transform active:scale-[0.98]"
            >
              <Plus className="w-4 h-4" />
              <span>{inCartQty > 0 ? `Add another (${inCartQty})` : 'Add to cart'}</span>
            </button>
          </div>
        </div>

        <div className="absolute left-0 right-0 bottom-0 h-1 bg-white/20 z-20">
          <div
            className="h-full bg-[var(--gold)] transition-[width] duration-100 ease-linear"
            style={{ width: `${Math.min(100, (elapsed / duration) * 100)}%` }}
          />
        </div>
      </div>

      <div
        role="region"
        aria-label="Choose a dish"
        className="flex gap-2.5 overflow-x-auto pt-3 pb-1"
      >
        {MENU_ITEMS.map((dish, i) => {
          const isCurrent = i === idx;
          return (
            <button
              key={dish.name}
              type="button"
              aria-current={isCurrent ? 'true' : 'false'}
              onClick={() => go(i)}
              className={`min-h-[44px] shrink-0 flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer transition-all ${
                isCurrent
                  ? 'border-[var(--accent)] bg-[var(--sky)] text-[var(--ink)]'
                  : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)]'
              }`}
            >
              <img
                src={dish.img}
                alt=""
                className="w-9 h-9 rounded-lg object-cover shrink-0"
                loading="lazy"
              />
              <span className="whitespace-nowrap">{dish.name}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
