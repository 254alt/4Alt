interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

export function Header({ cartCount, onCartClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-md">
      <div className="max-w-[1120px] mx-auto px-5 h-[60px] flex items-center justify-between gap-4">
        {/* Zone 1: Brand Lockup with 4LT Icon */}
        <a
          href="#top"
          className="flex items-center gap-2.5 no-underline shrink-0 group"
        >
          <img
            src="/pwa-192x192.png"
            alt="4LT app icon"
            className="w-9 h-9 rounded-xl border border-[var(--line)] bg-white object-contain shadow-xs shrink-0"
          />
          <div className="flex items-baseline gap-2">
            <span className="font-display font-extrabold text-xl tracking-tight text-[var(--ink)]">
              4LT
            </span>
            <span className="hidden sm:inline text-sm font-medium text-[var(--muted)]">
              Altitude Kitchen
            </span>
          </div>
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          <a
            href="#menu"
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)] transition-colors whitespace-nowrap"
          >
            Menu
          </a>
          <a
            href="#delivery"
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)] transition-colors whitespace-nowrap"
          >
            Delivery
          </a>
          <a
            href="#order"
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)] transition-colors whitespace-nowrap"
          >
            Order
          </a>
          <a
            href="#find"
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)] transition-colors whitespace-nowrap"
          >
            Find us
          </a>
        </nav>

        {/* Zone 3: Primary Cart CTA */}
        <button
          type="button"
          onClick={onCartClick}
          className="min-h-[44px] px-4 py-2 rounded-full border border-[var(--green-border)] bg-[var(--green-btn)] hover:bg-[var(--green-btn-hover)] text-[var(--green-ink)] font-bold text-sm cursor-pointer transition-all whitespace-nowrap shrink-0 tabular-nums active:scale-[0.98]"
        >
          Cart ({cartCount})
        </button>
      </div>
    </header>
  );
}
