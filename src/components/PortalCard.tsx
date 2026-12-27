import { useState } from 'react';
import {
  ExternalLink,
  Phone,
  Share2,
  Volume2,
  Square,
  CheckSquare,
  Copy,
  Check,
  Printer,
  Mail,
  MessageCircle,
} from 'lucide-react';
import type { Lang, PortalItem, UIStrings } from '../data/content';

interface PortalCardProps {
  portal: PortalItem;
  lang: Lang;
  t: UIStrings;
  checkedCount: number;
  isSpeaking: boolean;
  reason?: string;
  onToggleSpeak: () => void;
  onOpenChecklist: () => void;
  onPrint?: () => void;
}

export function buildPlainTextSummary(portal: PortalItem, lang: Lang, t: UIStrings): string {
  const docs = portal.documents[lang].map((d, i) => `${i + 1}. ${d}`).join('\n');
  const lines = [
    t.whatsappIntro,
    '',
    portal.name[lang],
    portal.department[lang],
    `${t.whatsappLinkLabel}: ${portal.url}`,
    `${t.whatsappHelplineLabel}: ${portal.helpline}`,
  ];
  if (portal.whatsappBot) {
    lines.push(`${t.whatsappBotLabel}: ${portal.whatsappBot}`);
  }
  if (portal.email) {
    lines.push(`${t.emailLabel}: ${portal.email}`);
  }
  lines.push('', t.whatsappDocsHeading, docs, '', t.whatsappFooter);
  return lines.join('\n');
}

export function buildWhatsAppUrl(portal: PortalItem, lang: Lang, t: UIStrings): string {
  return `https://wa.me/?text=${encodeURIComponent(buildPlainTextSummary(portal, lang, t))}`;
}

export function PortalCard({
  portal,
  lang,
  t,
  checkedCount,
  isSpeaking,
  reason,
  onToggleSpeak,
  onOpenChecklist,
  onPrint,
}: PortalCardProps) {
  const [copied, setCopied] = useState(false);
  const totalDocs = portal.documents[lang].length;
  const scopeLabel = portal.scope === 'central' ? t.centralLabel : `${portal.stateName?.[lang] ?? ''} · ${t.stateLabel}`;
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
      /* clipboard permission denied — fail silently */
    }
  };

  return (
    <article
      className="hc-border flex flex-col h-full rounded-xl border p-6 transition-colors duration-150"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      {/* Top quiet unboxed metadata row (zero pills) */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <p
          className="text-sm font-medium leading-snug"
          style={{ color: 'var(--ink-muted)' }}
        >
          <span>{scopeLabel}</span>
          <span aria-hidden="true" className="mx-2">·</span>
          <span className="tabular-nums">{portal.domainLabel}</span>
        </p>

        <button
          type="button"
          onClick={onToggleSpeak}
          aria-pressed={isSpeaking}
          className="hc-border inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-lg border text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          style={{
            backgroundColor: isSpeaking ? 'var(--accent)' : 'var(--surface-subtle)',
            color: isSpeaking ? 'var(--accent-ink)' : 'var(--ink)',
            borderColor: isSpeaking ? 'var(--accent)' : 'var(--border)',
          }}
        >
          {isSpeaking ? <Square className="w-4 h-4 shrink-0" /> : <Volume2 className="w-4 h-4 shrink-0" />}
          <span>{isSpeaking ? t.stopAloud : t.readAloud}</span>
        </button>
      </div>

      {/* Title & Department */}
      <h3
        className="text-xl font-bold leading-snug mb-1.5"
        style={{ color: 'var(--ink)' }}
      >
        {portal.name[lang]}
      </h3>
      <p className="text-sm mb-3" style={{ color: 'var(--ink-muted)' }}>
        {portal.department[lang]}
      </p>

      {/* Optional eligibility match explanation */}
      {reason && (
        <p
          className="text-sm font-medium rounded-lg px-3.5 py-2.5 mb-3"
          style={{
            backgroundColor: 'var(--accent-soft)',
            color: 'var(--accent-soft-ink)',
          }}
        >
          {reason}
        </p>
      )}

      {/* Plain-language summary */}
      <p className="text-base leading-relaxed mb-4" style={{ color: 'var(--ink)' }}>
        {portal.summary[lang]}
      </p>

      {/* Highlights separated by middots (clean text, no pill clutter) */}
      <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--ink-muted)' }}>
        {portal.highlights[lang].join('  ·  ')}
      </p>

      {/* Optional direct email & WhatsApp Bot links */}
      {(portal.email || portal.whatsappBot) && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mb-4 text-sm">
          {portal.email && (
            <a
              href={`mailto:${portal.email}`}
              className="inline-flex items-center gap-1.5 font-medium underline underline-offset-2 break-all"
              style={{ color: 'var(--link)' }}
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>{portal.email}</span>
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

      {/* Bottom action stack aligned uniformly */}
      <div
        className="mt-auto pt-4 border-t flex flex-col gap-3"
        style={{ borderColor: 'var(--border)' }}
      >
        {/* Checklist status & quiet Last Verified line */}
        <div
          className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm"
          style={{ color: 'var(--ink-muted)' }}
        >
          <span className="inline-flex items-center gap-1.5">
            <CheckSquare className="w-4 h-4 shrink-0" />
            <span className="tabular-nums font-medium">
              {checkedCount} / {totalDocs} {t.checklistProgress}
            </span>
          </span>
          {portal.lastVerified && (
            <span className="text-xs tabular-nums">
              {t.lastVerifiedLabel}: {portal.lastVerified}
            </span>
          )}
        </div>

        {/* Primary button: opens Document Checklist popup before visiting */}
        <button
          type="button"
          onClick={onOpenChecklist}
          className="w-full min-h-[48px] px-4 py-3 rounded-lg text-base font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
          style={{
            backgroundColor: 'var(--accent)',
            color: 'var(--accent-ink)',
          }}
        >
          <span>{t.openPortalBtn}</span>
          <ExternalLink className="w-4 h-4 shrink-0" />
        </button>

        {/* Secondary equal-weight utility actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <a
            href={`tel:${portal.helplineTel}`}
            className="hc-border min-h-[46px] px-3.5 py-2.5 rounded-lg border text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
            style={{
              backgroundColor: 'var(--surface-subtle)',
              color: 'var(--ink)',
              borderColor: 'var(--border)',
            }}
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span className="truncate">{t.callHelplineBtn}: {portal.helpline}</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hc-border min-h-[46px] px-3.5 py-2.5 rounded-lg border text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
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

        {/* Copy & Print Helper Sheet row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="hc-border min-h-[44px] px-3.5 py-2 rounded-lg border text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
            style={{
              backgroundColor: copied ? 'var(--accent-soft)' : 'var(--canvas)',
              color: copied ? 'var(--accent-soft-ink)' : 'var(--ink)',
              borderColor: copied ? 'var(--accent)' : 'var(--border)',
            }}
          >
            {copied ? <Check className="w-4 h-4 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
            <span>{copied ? t.copiedBtn : t.copyDetailsBtn}</span>
          </button>

          {onPrint && (
            <button
              type="button"
              onClick={onPrint}
              className="hc-border min-h-[44px] px-3.5 py-2 rounded-lg border text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--canvas)',
                color: 'var(--ink)',
                borderColor: 'var(--border)',
              }}
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>{t.printSheetBtn}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
