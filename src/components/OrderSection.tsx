import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Minus, Navigation, Plus, Send } from 'lucide-react';
import {
  CartMap,
  deliveryFeeFor,
  DishItem,
  formatKes,
  mapsSearchUrl,
  PaymentMethod,
  SHOP,
  TransportMode,
} from '../data/menuData';

interface OrderSectionProps {
  cart: CartMap;
  transport: TransportMode;
  onChangeTransport: (mode: TransportMode) => void;
  onIncrement: (dishName: string) => void;
  onDecrement: (dishName: string) => void;
  allDishes: DishItem[];
}

export function OrderSection({
  cart,
  transport,
  onChangeTransport,
  onIncrement,
  onDecrement,
}: OrderSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState<PaymentMethod>('mpesa');
  const [note, setNote] = useState('');
  const [locMsg, setLocMsg] = useState('');
  const [sendMsg, setSendMsg] = useState('');
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  const keys = Object.keys(cart);
  const subtotal = keys.reduce((acc, key) => acc + cart[key].price * cart[key].qty, 0);
  const itemCount = keys.reduce((acc, key) => acc + cart[key].qty, 0);
  const deliveryFee = itemCount > 0 ? deliveryFeeFor(transport) : 0;
  const total = subtotal + deliveryFee;

  const pinQuery = address.trim() || `${SHOP.lat},${SHOP.lng}`;
  const pinHref = mapsSearchUrl(pinQuery);

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setLocMsg('Location is not available here. Type your address instead.');
      return;
    }
    setLocMsg('Finding you…');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = `${pos.coords.latitude.toFixed(5)},${pos.coords.longitude.toFixed(5)}`;
        setAddress(`My location (${coords})`);
        setLocMsg('Location added. Tap Check on Google Maps to confirm the pin.');
      },
      () => {
        setLocMsg('We could not get your location. Allow location access or type your address.');
      },
      { timeout: 10000 }
    );
  };

  const handleCopy = async (val: string) => {
    try {
      if (window.AndroidBridge?.copyText) {
        window.AndroidBridge.copyText(val);
        setCopiedValue(val);
        window.setTimeout(() => setCopiedValue(null), 2000);
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(val);
        setCopiedValue(val);
        window.setTimeout(() => setCopiedValue(null), 2000);
        return;
      }
    } catch {
      // Fallback below
    }
    const ta = document.createElement('textarea');
    ta.value = val;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      setCopiedValue(val);
      window.setTimeout(() => setCopiedValue(null), 2000);
    } finally {
      document.body.removeChild(ta);
    }
  };

  const transportLabel =
    transport === 'Car'
      ? `Car – ${formatKes(deliveryFeeFor('Car'))}`
      : `Motorbike (Boda boda) – ${formatKes(deliveryFeeFor('Motorbike'))}`;

  const paymentLabel =
    payment === 'mpesa' ? 'M-Pesa' : payment === 'paypal' ? 'PayPal' : 'Cash on delivery';

  const isOrderReady =
    keys.length > 0 && name.trim().length > 0 && phone.trim().length > 0 && address.trim().length > 0;

  const buildWhatsAppUrl = () => {
    const orderLines = keys.map((k) => `${cart[k].qty} x ${k}`);
    const cleanAddr = address.trim();
    const lines = [
      `New order – ${SHOP.name} (4LT)`,
      ...orderLines,
      `Total: ${formatKes(subtotal + deliveryFeeFor(transport))} (incl. delivery)`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Address: ${cleanAddr}`,
      `Map: ${mapsSearchUrl(cleanAddr)}`,
      `Transport: ${transportLabel}`,
      `Payment: ${paymentLabel}`,
    ];
    if (note.trim()) {
      lines.push(`Note: ${note.trim()}`);
    }
    return `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleOrderAttempt = (e?: React.MouseEvent) => {
    if (!keys.length) {
      e?.preventDefault();
      setSendMsg('Add at least one item to your cart.');
      return;
    }
    if (!name.trim() || !phone.trim() || !address.trim()) {
      e?.preventDefault();
      setSendMsg('Enter your name, phone and delivery address.');
      return;
    }
    setSendMsg('Opening WhatsApp…');
  };

  return (
    <section id="order" className="py-10">
      <h2 className="text-3xl font-bold text-[var(--ink)]">Your order</h2>
      <p className="text-[var(--muted)] mt-1">
        Review your cart, then tell us where to deliver.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
        {/* Cart Card */}
        <div className="rounded-2xl border border-[var(--green-border)] bg-[var(--green-bg)] p-5 sm:p-6 shadow-[var(--shadow)] flex flex-col">
          <h3 className="text-2xl font-bold text-[var(--ink)] mb-3">Cart</h3>

          <div className="flex-1">
            {keys.length === 0 ? (
              <p className="py-4 text-[var(--muted)] text-sm">
                Your cart is empty. Add something from the menu.
              </p>
            ) : (
              <div>
                {keys.map((k) => {
                  const entry = cart[k];
                  return (
                    <div
                      key={k}
                      className="flex items-center justify-between gap-2 py-2.5 border-b border-[var(--green-border)]"
                    >
                      <span className="font-medium text-sm sm:text-base text-[var(--ink)]">{k}</span>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          aria-label={`Remove one ${k}`}
                          onClick={() => onDecrement(k)}
                          className="w-8 h-8 rounded-full border border-[var(--green-border)] bg-[var(--green-btn)] hover:bg-[var(--green-btn-hover)] text-[var(--green-ink)] font-bold flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-5 text-center font-bold text-sm tabular-nums text-[var(--ink)]">
                          {entry.qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Add one ${k}`}
                          onClick={() => onIncrement(k)}
                          className="w-8 h-8 rounded-full border border-[var(--green-border)] bg-[var(--green-btn)] hover:bg-[var(--green-btn-hover)] text-[var(--green-ink)] font-bold flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <span className="min-w-[84px] text-right font-semibold text-sm tabular-nums text-[var(--ink)]">
                          {formatKes(entry.price * entry.qty)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="mt-4 pt-2 space-y-1.5">
            <div className="flex justify-between text-sm text-[var(--muted)] tabular-nums">
              <span>Subtotal</span>
              <span>{formatKes(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm text-[var(--muted)] tabular-nums">
              <span>Delivery ({transport === 'Car' ? 'car' : 'motorbike'})</span>
              <span>{formatKes(deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-[var(--ink)] border-t-2 border-[var(--ink)] pt-2.5 mt-2 tabular-nums">
              <span>Total</span>
              <span>{formatKes(total)}</span>
            </div>
          </div>
        </div>

        {/* Delivery Form Card */}
        <div className="rounded-2xl border border-[var(--blue-border)] bg-[var(--blue-bg)] text-[var(--blue-ink)] p-5 sm:p-6 shadow-[var(--shadow)]">
          <h3 className="text-2xl font-bold mb-3">Delivery details</h3>

          <div className="space-y-3">
            <div>
              <label htmlFor="order-name" className="block text-sm font-semibold mb-1">
                Your name
              </label>
              <input
                id="order-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[var(--blue-border)] bg-[var(--blue-surface)] text-[var(--blue-ink)]"
              />
            </div>

            <div>
              <label htmlFor="order-phone" className="block text-sm font-semibold mb-1">
                Phone (M-Pesa number)
              </label>
              <input
                id="order-phone"
                type="tel"
                autoComplete="tel"
                placeholder="07XX XXX XXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[var(--blue-border)] bg-[var(--blue-surface)] text-[var(--blue-ink)]"
              />
            </div>

            <div>
              <label htmlFor="order-addr" className="block text-sm font-semibold mb-1">
                Delivery address
              </label>
              <input
                id="order-addr"
                type="text"
                placeholder="Street, estate, landmark, town"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[var(--blue-border)] bg-[var(--blue-surface)] text-[var(--blue-ink)]"
              />
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleUseLocation}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[var(--blue-border)] bg-[var(--blue-btn)] hover:bg-[var(--blue-btn-hover)] text-[var(--blue-ink)] font-semibold text-sm inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Navigation className="w-4 h-4" />
                <span>Use my current location</span>
              </button>

              <a
                href={pinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[var(--blue-border)] bg-[var(--blue-btn)] hover:bg-[var(--blue-btn-hover)] text-[var(--blue-ink)] font-semibold text-sm inline-flex items-center gap-1.5 no-underline"
              >
                <MapPin className="w-4 h-4" />
                <span>Check on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" />
              </a>
            </div>

            {locMsg && <p className="text-sm opacity-90">{locMsg}</p>}

            <div>
              <label htmlFor="order-transport" className="block text-sm font-semibold mb-1">
                Delivery transport
              </label>
              <select
                id="order-transport"
                value={transport}
                onChange={(e) => onChangeTransport(e.target.value as TransportMode)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[var(--blue-border)] bg-[var(--blue-surface)] text-[var(--blue-ink)]"
              >
                <option value="Motorbike">
                  Motorbike (Boda boda) – {formatKes(deliveryFeeFor('Motorbike'))}
                </option>
                <option value="Car">Car – {formatKes(deliveryFeeFor('Car'))}</option>
              </select>
            </div>

            <div>
              <label htmlFor="order-pay" className="block text-sm font-semibold mb-1">
                Payment
              </label>
              <select
                id="order-pay"
                value={payment}
                onChange={(e) => setPayment(e.target.value as PaymentMethod)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[var(--blue-border)] bg-[var(--blue-surface)] text-[var(--blue-ink)]"
              >
                <option value="mpesa">M-Pesa</option>
                <option value="paypal">PayPal</option>
                <option value="cash">Cash on delivery</option>
              </select>
            </div>

            <div className="p-3.5 rounded-xl border border-dashed border-[var(--blue-border)] bg-[var(--blue-surface)] text-sm space-y-1.5">
              {payment === 'mpesa' && (
                <>
                  <div className="flex flex-wrap items-center gap-2">
                    <span>
                      Send money by M-Pesa to <strong className="text-base">{SHOP.mpesa}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(SHOP.mpesa)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--blue-border)] bg-[var(--blue-btn)] text-[var(--blue-ink)] text-xs font-semibold cursor-pointer"
                    >
                      {copiedValue === SHOP.mpesa ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs opacity-85 m-0">
                    After paying, write your M-Pesa confirmation code in the notes box.
                  </p>
                </>
              )}

              {payment === 'paypal' && (
                <>
                  <div className="flex flex-wrap items-center gap-2">
                    <span>
                      Send by PayPal to <strong className="text-base">{SHOP.paypal}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(SHOP.paypal)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--blue-border)] bg-[var(--blue-btn)] text-[var(--blue-ink)] text-xs font-semibold cursor-pointer"
                    >
                      {copiedValue === SHOP.paypal ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs opacity-85 m-0">
                    Add your name in the PayPal note, then write the transaction ID in the notes box.
                  </p>
                </>
              )}

              {payment === 'cash' && (
                <p className="m-0">Pay the rider in cash when your food arrives.</p>
              )}
            </div>

            <div>
              <label htmlFor="order-note" className="block text-sm font-semibold mb-1">
                Notes for the rider
              </label>
              <textarea
                id="order-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[var(--blue-border)] bg-[var(--blue-surface)] text-[var(--blue-ink)]"
              />
            </div>

            {isOrderReady ? (
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleOrderAttempt}
                className="w-full min-h-[48px] mt-2 px-5 py-3 rounded-xl bg-[var(--blue-primary)] text-white font-bold text-sm flex items-center justify-center gap-2 no-underline hover:opacity-95 transition-opacity"
              >
                <Send className="w-4 h-4" />
                <span>Send order on WhatsApp</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleOrderAttempt()}
                className="w-full min-h-[48px] mt-2 px-5 py-3 rounded-xl bg-[var(--blue-primary)] text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 transition-opacity"
              >
                <Send className="w-4 h-4" />
                <span>Send order on WhatsApp</span>
              </button>
            )}

            {sendMsg && <p className="text-sm font-medium opacity-90">{sendMsg}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
