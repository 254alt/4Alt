import { Check } from 'lucide-react';
import { deliveryFeeFor, formatKes, SHOP, TransportMode } from '../data/menuData';

interface DeliverySectionProps {
  transport: TransportMode;
  onSelectTransport: (mode: TransportMode) => void;
}

export function DeliverySection({ transport, onSelectTransport }: DeliverySectionProps) {
  const bikeFee = deliveryFeeFor('Motorbike');
  const carFee = deliveryFeeFor('Car');

  const options: Array<{
    mode: TransportMode;
    title: string;
    badge?: string;
    desc: string;
    fee: number;
    img: string;
    alt: string;
  }> = [
    {
      mode: 'Motorbike',
      title: 'Motorbike (Boda boda)',
      desc: 'Fast through traffic and hot on arrival. Best for 1 to 3 meals.',
      fee: bikeFee,
      img: SHOP.motorbikeImage,
      alt: 'Delivery motorbike with insulated food box',
    },
    {
      mode: 'Car',
      title: 'Car',
      badge: '+10%',
      desc: 'More space for big orders, drinks and sharing platters, and comfortable in rain.',
      fee: carFee,
      img: SHOP.carImage,
      alt: 'Delivery car',
    },
  ];

  return (
    <section id="delivery" className="py-10">
      <h2 className="text-3xl font-bold text-[var(--ink)]">Delivery options</h2>
      <p className="text-[var(--muted)] mt-1">
        Choose how your food reaches you. Car delivery costs 10% more than motorbike.
      </p>

      <div role="radiogroup" aria-label="Delivery transport" className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
        {options.map((opt) => {
          const isSelected = transport === opt.mode;
          return (
            <button
              key={opt.mode}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectTransport(opt.mode)}
              className={`text-left relative rounded-[18px] border-2 bg-[var(--surface)] overflow-hidden shadow-[var(--shadow)] hover:-translate-y-0.5 transition-all cursor-pointer ${
                isSelected ? 'border-[var(--accent)]' : 'border-[var(--line)]'
              }`}
            >
              {isSelected && (
                <span className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold">
                  <Check className="w-3.5 h-3.5" />
                  Selected
                </span>
              )}

              <div className="bg-[var(--sky)] overflow-hidden">
                <img
                  src={opt.img}
                  alt={opt.alt}
                  loading="lazy"
                  className="w-full h-[210px] object-cover block transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-[var(--ink)]">{opt.title}</h3>
                  {opt.badge && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[var(--gold)] text-[#1a1405] text-xs font-bold">
                      {opt.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm text-[var(--muted)] mt-1 mb-3">{opt.desc}</p>
                <div className="flex items-baseline gap-2">
                  <strong className="text-xl font-extrabold text-[var(--ink)] tabular-nums">
                    {formatKes(opt.fee)}
                  </strong>
                  <span className="text-sm text-[var(--muted)]">delivery fee</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
