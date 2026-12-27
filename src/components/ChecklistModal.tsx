import { useEffect, useRef, useState } from 'react';
import {
  X,
  ExternalLink,
  Phone,
  Share2,
  Volume2,
  Square,
  RotateCcw,
  FileCheck2,
  Copy,
  Check,
  Printer,
  Mail,
  MessageCircle,
} from 'lucide-react';
import type { Lang, PortalItem, UIStrings } from '../data/content';
import { buildPlainTextSummary, buildWhatsAppUrl } from './PortalCard';

interface ChecklistModalProps {
  portal: PortalItem | null;
  lang: Lang;
  t: UIStrings;
  checkedIndices: number[];
  isSpeaking: boolean;
  onToggleItem: (portalId: string, index: number) => void;
  onResetItems: (portalId: string) => void;
  onToggleSpeak: () => void;
  onGoToTools: () => void;
  onPrint: (portal: PortalItem) => void;
  onClose: () => void;
}

export function ChecklistModal({
  portal,
  lang,
  t,
  checkedIndices,
  isSpeaking,
  onToggleItem,
  onResetItems,
  onToggleSpeak,
  onGoToTools,
  onPrint,
  onClose,
}: ChecklistModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!portal) return;
    const prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setCopied(false);
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [portal, onClose]);

  if (!portal) return null;

  const docs = portal.documents[lang];
  const readyCount = checkedIndices.length;
  const pct = docs.length ? Math.round((readyCount / docs.length) * 100) : 0;
  const whatsappUrl = buildWhatsAppUrl(portal, lang, t);

  const handleCopy = async () => {
    const text = buildPlainTextSummary(portal, lang, t);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', 'true');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* ignore */
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checklist-modal-title"
        className="hc-border w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border-strong)',
          color: 'var(--ink)',
        }}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-sm font-medium mb-1" style={{ color: 'var(--ink-muted)' }}>
              {portal.domainLabel} · {t.checklistModalTitle}
            </p>
            <h2 id="checklist-modal-title" className="text-2xl font-bold leading-snug">
              {portal.name[lang]}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.checklistCloseBtn}
            className="hc-border min-h-[44px] min-w-[44px] rounded-lg border inline-flex items-center justify-center shrink-0 cursor-pointer"
            style={{
              backgroundColor: 'var(--surface-subtle)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress strip */}
        <div className="mb-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2 text-sm">
            <span className="font-semibold tabular-nums">
              {readyCount} / {docs.length} {t.checklistReadyCount} ({pct}%)
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onToggleSpeak}
                className="hc-border min-h-[40px] px-3 py-1.5 rounded-lg border text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: isSpeaking ? 'var(--accent)' : 'var(--surface-subtle)',
                  color: isSpeaking ? 'var(--accent-ink)' : 'var(--ink)',
                  borderColor: 'var(--border)',
                }}
              >
                {isSpeaking ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                <span>{isSpeaking ? t.stopAloud : t.readAloud}</span>
              </button>
              {readyCount > 0 && (
                <button
                  type="button"
                  onClick={() => onResetItems(portal.id)}
                  className="hc-border min-h-[40px] px-3 py-1.5 rounded-lg border text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--surface)',
                    color: 'var(--ink-muted)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.checklistReset}</span>
                </button>
              )}
            </div>
          </div>

          <div
            className="h-2.5 w-full rounded-full overflow-hidden"
            style={{ backgroundColor: 'var(--surface-subtle)' }}
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full transition-all duration-200"
              style={{
                width: `${pct}%`,
                backgroundColor: 'var(--accent)',
              }}
            />
          </div>
        </div>

        {/* Interactive checkbox list */}
        <ul className="space-y-2.5 mb-5">
          {docs.map((doc, idx) => {
            const isChecked = checkedIndices.includes(idx);
            const checkboxId = `modal-doc-${portal.id}-${idx}`;
            return (
              <li key={checkboxId}>
                <label
                  htmlFor={checkboxId}
                  className="hc-border flex items-start gap-3.5 p-3.5 rounded-lg border cursor-pointer transition-colors min-h-[52px]"
                  style={{
                    backgroundColor: isChecked ? 'var(--accent-soft)' : 'var(--canvas)',
                    borderColor: isChecked ? 'var(--accent)' : 'var(--border)',
                  }}
                >
                  <input
                    id={checkboxId}
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onToggleItem(portal.id, idx)}
                    className="w-5 h-5 mt-0.5 shrink-0 cursor-pointer accent-emerald-700"
                  />
                  <span
                    className="text-base leading-snug"
                    style={{
                      color: isChecked ? 'var(--accent-soft-ink)' : 'var(--ink)',
                      textDecoration: isChecked ? 'line-through' : 'none',
                    }}
                  >
                    {doc}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>

        {/* Official Email & WhatsApp Bot if available */}
        {(portal.email || portal.whatsappBot) && (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-4 text-sm">
            {portal.email && (
              <a
                href={`mailto:${portal.email}`}
                className="inline-flex items-center gap-1.5 font-medium underline underline-offset-2 break-all"
                style={{ color: 'var(--link)' }}
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{t.emailLabel}: {portal.email}</span>
              </a>
            )}
            {portal.whatsappBot && (
              <a
                href={`https://wa.me/91${portal.whatsappBot}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium underline underline-offset-2 tabular-nums"
                style={{ color: 'var(--accent)' }}
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t.whatsappBotLabel}: {portal.whatsappBot}</span>
              </a>
            )}
          </div>
        )}

        {/* Link to built-in Photo/PDF tools */}
        <div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3 border-t border-b mb-5 text-sm"
          style={{ borderColor: 'var(--border)' }}
        >
          <span className="inline-flex items-center gap-2 font-medium" style={{ color: 'var(--ink-muted)' }}>
            <FileCheck2 className="w-4 h-4 shrink-0" />
            <span>{t.checklistNeedTools}</span>
          </span>
          <button
            type="button"
            onClick={onGoToTools}
            className="font-semibold underline text-left sm:text-right cursor-pointer whitespace-nowrap"
            style={{ color: 'var(--link)' }}
          >
            {t.navTools}
          </button>
        </div>

        {/* Helpline + WhatsApp */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <a
            href={`tel:${portal.helplineTel}`}
            className="hc-border min-h-[48px] px-4 py-2.5 rounded-lg border text-sm font-semibold inline-flex items-center justify-center gap-2"
            style={{
              backgroundColor: 'var(--surface-subtle)',
              color: 'var(--ink)',
              borderColor: 'var(--border)',
            }}
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>{t.callHelplineBtn}: {portal.helpline}</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hc-border min-h-[48px] px-4 py-2.5 rounded-lg border text-sm font-semibold inline-flex items-center justify-center gap-2"
            style={{
              backgroundColor: 'var(--surface)',
              color: 'var(--accent)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <Share2 className="w-4 h-4 shrink-0" />
            <span>{t.whatsappShareBtn}</span>
          </a>
        </div>

        {/* Copy & Print Helper Sheet */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
          <button
            type="button"
            onClick={handleCopy}
            className="hc-border min-h-[46px] px-4 py-2 rounded-lg border text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            style={{
              backgroundColor: copied ? 'var(--accent-soft)' : 'var(--canvas)',
              color: copied ? 'var(--accent-soft-ink)' : 'var(--ink)',
              borderColor: copied ? 'var(--accent)' : 'var(--border)',
            }}
          >
            {copied ? <Check className="w-4 h-4 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
            <span>{copied ? t.copiedBtn : t.copyDetailsBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => onPrint(portal)}
            className="hc-border min-h-[46px] px-4 py-2 rounded-lg border text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            style={{
              backgroundColor: 'var(--canvas)',
              color: 'var(--ink)',
              borderColor: 'var(--border)',
            }}
          >
            <Printer className="w-4 h-4 shrink-0" />
            <span>{t.printSheetBtn}</span>
          </button>
        </div>

        {/* Proceed anchor (never window.open) */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <a
            href={portal.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[52px] px-6 py-3 rounded-lg text-base font-bold inline-flex items-center justify-center gap-2"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
          >
            <span>{t.checklistProceedBtn}</span>
            <ExternalLink className="w-5 h-5 shrink-0" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="hc-border min-h-[52px] px-5 py-3 rounded-lg border text-base font-semibold cursor-pointer"
            style={{
              backgroundColor: 'var(--surface-subtle)',
              color: 'var(--ink)',
              borderColor: 'var(--border)',
            }}
          >
            {t.checklistCloseBtn}
          </button>
        </div>

        <p className="text-xs mt-4 leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
          {t.checklistTip}
        </p>
      </div>
    </div>
  );
}
