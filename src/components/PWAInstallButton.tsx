import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { canInstall, isInstalled, isIos, install } = usePWAInstall();
  const [showIosGuide, setShowIosGuide] = useState(false);

  if (isInstalled) return null;
  if (!canInstall && !isIos) return null;

  return (
    <>
      <button
        type="button"
        onClick={canInstall ? install : () => setShowIosGuide(true)}
        className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] text-sm font-semibold hover:border-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
      >
        <Download className="w-4 h-4 text-[var(--accent)]" />
        <span>Install 4LT App</span>
      </button>

      {showIosGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 backdrop-blur-sm p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <h3 id="ios-install-title" className="text-xl font-bold text-[var(--ink)]">
                Add 4LT to Home Screen
              </h3>
              <button
                type="button"
                onClick={() => setShowIosGuide(false)}
                aria-label="Close install guide"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[var(--muted)] hover:bg-[var(--bg)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
              Install 4LT on your phone for quick offline menu access:
            </p>
            <ol className="mt-4 space-y-2.5 text-sm text-[var(--ink)]">
              <li className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[var(--bg)] border border-[var(--line)] flex items-center justify-center text-xs font-bold">
                  1
                </span>
                <span>
                  Tap <Share className="inline w-4 h-4 mx-1 align-text-bottom" /> Share in your browser bar.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[var(--bg)] border border-[var(--line)] flex items-center justify-center text-xs font-bold">
                  2
                </span>
                <span>Scroll and tap “Add to Home Screen”.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[var(--bg)] border border-[var(--line)] flex items-center justify-center text-xs font-bold">
                  3
                </span>
                <span>Confirm the app name 4LT and tap Add.</span>
              </li>
            </ol>
          </div>
        </div>
      )}
    </>
  );
}
