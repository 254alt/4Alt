import { useEffect, useState } from 'react';
import { MonitorSmartphone, Moon, Sun } from 'lucide-react';
import { DeliverySection } from './components/DeliverySection';
import { FindUsSection } from './components/FindUsSection';
import { Header } from './components/Header';
import { MenuSection } from './components/MenuSection';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OfflineIndicator } from './components/OfflineIndicator';
import { OrderSection } from './components/OrderSection';
import { PWAInstallButton } from './components/PWAInstallButton';
import { ShowcaseReel } from './components/ShowcaseReel';
import { CartMap, DishItem, mapsSearchUrl, MENU_ITEMS, SHOP, TransportMode } from './data/menuData';
import { ThemeMode, useTheme } from './hooks/useTheme';

export default function App() {
  const { mode, setThemeMode } = useTheme();
  const [cart, setCart] = useState<CartMap>({});
  const [transport, setTransport] = useState<TransportMode>('Motorbike');
  const [activeSection, setActiveSection] = useState('kitchen-reel');

  const totalCount = Object.values(cart).reduce((sum, entry) => sum + entry.qty, 0);

  useEffect(() => {
    const sections = ['kitchen-reel', 'menu', 'order', 'find'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addDish = (dish: DishItem) => {
    setCart((prev) => ({
      ...prev,
      [dish.name]: {
        price: dish.price,
        qty: (prev[dish.name]?.qty ?? 0) + 1,
      },
    }));
  };

  const incrementByName = (dishName: string) => {
    const found = MENU_ITEMS.find((m) => m.name === dishName);
    if (found) addDish(found);
  };

  const decrementByName = (dishName: string) => {
    setCart((prev) => {
      const current = prev[dishName];
      if (!current) return prev;
      if (current.qty <= 1) {
        const next = { ...prev };
        delete next[dishName];
        return next;
      }
      return {
        ...prev,
        [dishName]: { ...current, qty: current.qty - 1 },
      };
    });
  };

  const scrollToOrder = () => {
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
  };

  const shopMapsUrl = mapsSearchUrl(`${SHOP.lat},${SHOP.lng}`);
  const waUrl = `https://wa.me/${SHOP.whatsapp}`;

  const themeOptions: Array<{ value: ThemeMode; label: string; icon: typeof Sun }> = [
    { value: 'system', label: 'System', icon: MonitorSmartphone },
    { value: 'light', label: 'White', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] transition-colors duration-200 pb-20 md:pb-0">
      <Header cartCount={totalCount} onCartClick={scrollToOrder} />

      <main id="top">
        {/* Hero */}
        <section className="max-w-[1120px] mx-auto px-5 py-8 sm:py-11 grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr] gap-8 sm:gap-10 items-center">
          <div>
            <h1 className="font-display font-extrabold text-[clamp(36px,5.2vw,58px)] leading-[1.12] tracking-tight text-[var(--ink)]">
              Fresh Kenyan dishes &amp; drinks, delivered hot.
            </h1>
            <p className="text-lg text-[var(--muted)] max-w-[46ch] mt-4 mb-6 leading-relaxed">
              Browse real photos of our kitchen favorites at honest, everyday prices. Drop a pin on Google Maps and pay with M-Pesa, PayPal or cash on delivery.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#menu"
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] font-semibold text-base inline-flex items-center justify-center no-underline hover:opacity-92 transition-opacity"
              >
                Order now
              </a>
              <a
                href={shopMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 py-2.5 rounded-xl border border-[var(--ink)] text-[var(--ink)] font-semibold text-base inline-flex items-center justify-center no-underline hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                Open in Google Maps
              </a>
            </div>

            {/* Utility Controls: Dark Mode Switcher, PWA Install, Android 10+ Package */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <div
                role="group"
                aria-label="Theme mode"
                className="inline-flex items-center p-1 rounded-xl border border-[var(--line)] bg-[var(--surface)]"
              >
                {themeOptions.map((opt) => {
                  const Icon = opt.icon;
                  const active = mode === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setThemeMode(opt.value)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        active
                          ? 'bg-[var(--ink)] text-[var(--bg)]'
                          : 'text-[var(--muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              <PWAInstallButton />
            </div>

            <div className="flex flex-wrap gap-7 mt-7 text-[var(--muted)] text-sm">
              <div>
                <strong className="block text-[var(--ink)] text-base">30–45 min</strong>
                average delivery
              </div>
              <div>
                <strong className="block text-[var(--ink)] text-base tabular-nums">From KES 150</strong>
                delivery fee
              </div>
              <div>
                <strong className="block text-[var(--ink)] text-base">10am – 10pm</strong>
                open daily
              </div>
            </div>
          </div>

          <div className="order-first md:order-last">
            <img
              src={SHOP.heroImage}
              alt="Host enjoying a glass of wine on a flight for Altitude Kitchen"
              className="w-full max-h-[380px] md:max-h-[540px] object-cover object-[center_22%] rounded-t-[200px] rounded-b-[20px] block border-[6px] border-[var(--surface)] shadow-[var(--shadow)]"
            />
          </div>
        </section>

        <div className="max-w-[1120px] mx-auto px-5">
          <ShowcaseReel cart={cart} onAddDish={addDish} />
          <MenuSection
            cart={cart}
            onIncrement={addDish}
            onDecrement={decrementByName}
          />
          <DeliverySection
            transport={transport}
            onSelectTransport={setTransport}
          />
          <OrderSection
            cart={cart}
            transport={transport}
            onChangeTransport={setTransport}
            onIncrement={incrementByName}
            onDecrement={decrementByName}
            allDishes={MENU_ITEMS}
          />
          <FindUsSection />
        </div>
      </main>

      <footer className="border-t border-[var(--line)] py-6 text-sm text-[var(--muted)]">
        <div className="max-w-[1120px] mx-auto px-5 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>© 4LT · Altitude Kitchen</span>
          <span>·</span>
          <span>Prices in Kenyan shillings (KES)</span>
          <span>·</span>
          <a href={SHOP.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)]">
            Instagram
          </a>
          <span>·</span>
          <a href={SHOP.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)]">
            TikTok
          </a>
          <span>·</span>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)]">
            WhatsApp
          </a>
        </div>
      </footer>

      <MobileBottomNav cartCount={totalCount} activeSection={activeSection} />
      <OfflineIndicator />
    </div>
  );
}
