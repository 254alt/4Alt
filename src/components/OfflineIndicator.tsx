import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-4 left-4 right-4 md:left-auto md:right-4 z-50 max-w-sm rounded-xl border border-amber-500/40 bg-amber-950/90 text-amber-100 px-4 py-3 shadow-lg backdrop-blur-md flex items-center gap-3 text-sm font-medium"
    >
      <WifiOff className="w-4 h-4 shrink-0 text-amber-300" />
      <span>You are offline — menu browsing remains cached on 4LT.</span>
    </div>
  );
}
