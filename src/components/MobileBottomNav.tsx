import { MapPin, ShoppingBag, Sparkles, UtensilsCrossed } from 'lucide-react';

interface MobileBottomNavProps {
  cartCount: number;
  activeSection: string;
}

export function MobileBottomNav({ cartCount, activeSection }: MobileBottomNavProps) {
  const navItems = [
    { id: 'kitchen-reel', label: 'Showcase', href: '#kitchen-reel', icon: Sparkles },
    { id: 'menu', label: 'Menu', href: '#menu', icon: UtensilsCrossed },
    {
      id: 'order',
      label: cartCount > 0 ? `Order (${cartCount})` : 'Order',
      href: '#order',
      icon: ShoppingBag,
    },
    { id: 'find', label: 'Find us', href: '#find', icon: MapPin },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[var(--surface)]/95 backdrop-blur-md border-t border-[var(--line)] pb-[env(safe-area-inset-bottom,0px)]"
    >
      <div className="grid grid-cols-4 h-16 items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] tracking-tight transition-colors ${
                isActive
                  ? 'text-[var(--accent)] font-bold'
                  : 'text-[var(--muted)] font-medium'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 1.9} />
              <span className="tabular-nums">{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
