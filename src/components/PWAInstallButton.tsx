import { useState } from 'react';
import { Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { UIStrings } from '../data/content';

interface PWAInstallButtonProps {
  t: UIStrings;
  variant?: 'toolbar' | 'footer';
}

export function PWAInstallButton({ t, variant = 'toolbar' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled || (!isInstallable && !isIOS)) return null;

  const handleClick = async () => {
    if (isInstallable) {
      await promptInstall();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          variant === 'footer'
            ? 'hc-border min-h-[44px] px-4 py-2 rounded-lg border text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors'
            : 'hc-border min-h-[46px] px-3.5 py-2 rounded-lg border text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors'
        }
        style={{
          backgroundColor: 'var(--surface)',
          color: 'var(--ink)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <Smartphone className="w-4 h-4 shrink-0" />
        <span>{t.installAppBtn}</span>
      </button>

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowIOSGuide(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="hc-border w-full max-w-md rounded-2xl border p-6"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink)',
            }}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 id="ios-install-title" className="text-xl font-bold">
                {t.installIOSTitle}
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label={t.checklistCloseBtn}
                className="hc-border min-h-[40px] min-w-[40px] rounded-lg border inline-flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: 'var(--surface-subtle)',
                  borderColor: 'var(--border)',
                  color: 'var(--ink)',
                }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-base leading-relaxed mb-5" style={{ color: 'var(--ink-muted)' }}>
              {t.installIOSDesc}
            </p>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="w-full min-h-[46px] rounded-lg text-sm font-bold cursor-pointer"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              {t.checklistCloseBtn}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
