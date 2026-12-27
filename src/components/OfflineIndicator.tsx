import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/usePWAInstall';
import type { UIStrings } from '../data/content';

interface OfflineIndicatorProps {
  t: UIStrings;
}

export function OfflineIndicator({ t }: OfflineIndicatorProps) {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print border-b px-4 py-2.5 text-center text-sm font-semibold"
      style={{
        backgroundColor: 'var(--accent-soft)',
        color: 'var(--accent-soft-ink)',
        borderColor: 'var(--accent)',
      }}
    >
      <span className="inline-flex items-center justify-center gap-2">
        <WifiOff className="w-4 h-4 shrink-0" />
        <span>{t.offlineBannerText}</span>
      </span>
    </div>
  );
}
