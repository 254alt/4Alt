import { Clock, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { mapsDirectionsUrl, mapsSearchUrl, SHOP } from '../data/menuData';

export function FindUsSection() {
  const shopQuery = `${SHOP.lat},${SHOP.lng}`;
  const mapSearch = mapsSearchUrl(shopQuery);
  const mapDirections = mapsDirectionsUrl(shopQuery);
  const waUrl = `https://wa.me/${SHOP.whatsapp}`;

  return (
    <section id="find" className="py-10">
      <h2 className="text-3xl font-bold text-[var(--ink)]">Find us</h2>
      <p className="text-[var(--muted)] mt-1">{SHOP.address}</p>

      <div className="grid grid-cols-1 md:grid-cols-[1.08fr_0.92fr] gap-6 mt-5 items-stretch">
        {/* Stylized Map Card */}
        <a
          href={mapSearch}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Altitude Kitchen location in Google Maps"
          className="relative min-h-[300px] rounded-[18px] border border-[var(--line)] overflow-hidden block no-underline bg-[var(--sky)] shadow-[var(--shadow)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)] transition-all"
        >
          <svg
            viewBox="0 0 600 380"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full block"
          >
            <rect width="600" height="380" fill="none" />
            <rect x="38" y="34" width="110" height="74" rx="14" fill="rgba(255,255,255,0.22)" />
            <rect x="186" y="42" width="128" height="66" rx="14" fill="rgba(255,255,255,0.18)" />
            <rect x="356" y="30" width="196" height="84" rx="16" fill="rgba(185,138,62,0.15)" />
            <rect x="44" y="148" width="102" height="106" rx="16" fill="rgba(185,138,62,0.12)" />
            <rect x="364" y="152" width="176" height="96" rx="16" fill="rgba(255,255,255,0.22)" />
            <path
              d="M-20 128 Q 160 112, 310 132 T 620 118"
              fill="none"
              stroke="rgba(255,255,255,0.68)"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M-20 272 Q 190 256, 360 274 T 620 258"
              fill="none"
              stroke="rgba(255,255,255,0.52)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path d="M164 -10 L 154 390" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="12" />
            <path
              d="M332 -10 Q 344 190, 326 390"
              fill="none"
              stroke="rgba(255,255,255,0.72)"
              strokeWidth="16"
            />
            <path d="M472 -10 L 486 390" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="8" />
            <circle
              cx="300"
              cy="176"
              r="56"
              fill="none"
              stroke="rgba(122,31,61,0.18)"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
          </svg>

          <div className="absolute top-3.5 left-3.5 right-3.5 flex justify-between items-center gap-2 pointer-events-none">
            <span className="px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--line)] text-xs font-semibold text-[var(--ink)] shadow-[var(--shadow)]">
              Open now
            </span>
            <span className="px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--line)] text-xs font-semibold text-[var(--ink)] shadow-[var(--shadow)] tabular-nums">
              {SHOP.lat.toFixed(5)}, {SHOP.lng.toFixed(5)}
            </span>
          </div>

          <div className="absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2 grid place-items-center pointer-events-none">
            <div className="w-[42px] h-[42px] rounded-full rounded-bl-none -rotate-45 bg-[var(--accent)] border-[3px] border-[var(--surface)] shadow-lg grid place-items-center">
              <div className="w-3 h-3 rounded-full bg-[var(--surface)]" />
            </div>
          </div>

          <div className="absolute left-3.5 right-3.5 bottom-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--line)] p-3 flex items-center justify-between gap-3 shadow-[var(--shadow)]">
            <div>
              <strong className="block font-display text-base text-[var(--ink)]">
                {SHOP.name}
              </strong>
              <small className="block text-xs text-[var(--muted)]">{SHOP.address}</small>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-semibold whitespace-nowrap">
              View map →
            </span>
          </div>
        </a>

        {/* Info & Social Card */}
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 shadow-[var(--shadow)] flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-bold text-[var(--ink)] mb-4">Pick up or visit</h3>

            <div className="space-y-2.5 mb-5">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg)] border border-[var(--line)]">
                <Clock className="w-5 h-5 text-[var(--accent)] shrink-0" />
                <div>
                  <div className="font-semibold text-sm text-[var(--ink)]">{SHOP.hours}</div>
                  <div className="text-xs text-[var(--muted)]">
                    Freshly cooked for pickup &amp; delivery
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg)] border border-[var(--line)]">
                <MapPin className="w-5 h-5 text-[var(--accent)] shrink-0" />
                <div>
                  <div className="font-semibold text-sm text-[var(--ink)]">{SHOP.address}</div>
                  <div className="text-xs text-[var(--muted)] tabular-nums">
                    GPS: {SHOP.lat}, {SHOP.lng}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={mapSearch}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] font-semibold text-sm inline-flex items-center gap-1.5 no-underline hover:opacity-90"
              >
                <MapPin className="w-4 h-4" />
                <span>Open in Google Maps</span>
              </a>
              <a
                href={mapDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-xl border border-[var(--ink)] text-[var(--ink)] font-semibold text-sm inline-flex items-center gap-1.5 no-underline hover:bg-black/5 dark:hover:bg-white/5"
              >
                <Navigation className="w-4 h-4" />
                <span>Get directions</span>
              </a>
            </div>
            <p className="text-xs text-[var(--muted)] mt-2.5">
              Directions open in the Google Maps app on your phone.
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-[var(--line)]">
            <h4 className="text-base font-bold text-[var(--ink)] mb-2.5">
              Follow and chat with us
            </h4>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={SHOP.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] font-semibold text-sm inline-flex items-center gap-1.5 no-underline hover:border-[var(--ink)]"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
              <a
                href={SHOP.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] font-semibold text-sm inline-flex items-center gap-1.5 no-underline hover:border-[var(--ink)]"
              >
                <span>TikTok</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] font-semibold text-sm inline-flex items-center gap-1.5 no-underline hover:border-[var(--ink)]"
              >
                <span>WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
