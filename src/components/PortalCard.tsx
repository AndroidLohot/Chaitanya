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
  Bookmark,
} from 'lucide-react';
import type { Lang, PortalItem, UIStrings } from '../data/content';

interface PortalCardProps {
  portal: PortalItem;
  lang: Lang;
  t: UIStrings;
  checkedCount: number;
  isSpeaking: boolean;
  isBookmarked?: boolean;
  reason?: string;
  onToggleSpeak: () => void;
  onToggleBookmark?: () => void;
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
  isBookmarked = false,
  reason,
  onToggleSpeak,
  onToggleBookmark,
  onOpenChecklist,
  onPrint,
}: PortalCardProps) {
  const [copied, setCopied] = useState(false);
  const totalDocs = portal.documents[lang].length;
  const scopeLabel = portal.scope === 'central' ? t.centralLabel : portal.stateName?.[lang] ?? t.stateLabel;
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
      className="hc-border flex flex-col h-full rounded-2xl border p-6 transition-colors duration-150"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      {/* Quiet top line: scope + domain, with compact Save & Listen icon buttons */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <p className="text-sm font-medium leading-snug pt-1" style={{ color: 'var(--ink-muted)' }}>
          <span>{scopeLabel}</span>
          <span aria-hidden="true" className="mx-2">·</span>
          <span className="tabular-nums">{portal.domainLabel}</span>
        </p>

        <div className="flex items-center gap-1.5 shrink-0">
          {onToggleBookmark && (
            <button
              type="button"
              onClick={onToggleBookmark}
              aria-pressed={isBookmarked}
              aria-label={isBookmarked ? t.savedPortalBtn : t.savePortalBtn}
              title={isBookmarked ? t.savedPortalBtn : t.savePortalBtn}
              className="hc-border inline-flex items-center justify-center min-h-[42px] min-w-[42px] rounded-lg border cursor-pointer transition-colors"
              style={{
                backgroundColor: isBookmarked ? 'var(--accent-soft)' : 'transparent',
                color: isBookmarked ? 'var(--accent-soft-ink)' : 'var(--ink-muted)',
                borderColor: isBookmarked ? 'var(--accent)' : 'var(--border)',
              }}
            >
              <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
          )}
          <button
            type="button"
            onClick={onToggleSpeak}
            aria-pressed={isSpeaking}
            aria-label={isSpeaking ? t.stopAloud : t.readAloud}
            title={isSpeaking ? t.stopAloud : t.readAloud}
            className="hc-border inline-flex items-center justify-center min-h-[42px] min-w-[42px] rounded-lg border cursor-pointer transition-colors"
            style={{
              backgroundColor: isSpeaking ? 'var(--accent)' : 'transparent',
              color: isSpeaking ? 'var(--accent-ink)' : 'var(--ink-muted)',
              borderColor: isSpeaking ? 'var(--accent)' : 'var(--border)',
            }}
          >
            {isSpeaking ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Clear Title & Short Plain-Language Description */}
      <h3 className="text-xl font-bold leading-snug mb-1" style={{ color: 'var(--ink)' }}>
        {portal.name[lang]}
      </h3>
      <p className="text-sm mb-3" style={{ color: 'var(--ink-muted)' }}>
        {portal.department[lang]}
      </p>

      {reason && (
        <p
          className="text-sm font-medium rounded-lg px-3.5 py-2 mb-3"
          style={{
            backgroundColor: 'var(--accent-soft)',
            color: 'var(--accent-soft-ink)',
          }}
        >
          {reason}
        </p>
      )}

      <p className="text-base leading-relaxed mb-5" style={{ color: 'var(--ink)' }}>
        {portal.summary[lang]}
      </p>

      {/* Bottom section aligned cleanly: ONLY 2 big primary buttons + quiet utility text links */}
      <div className="mt-auto flex flex-col gap-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onOpenChecklist}
            className="min-h-[48px] px-4 py-2.5 rounded-xl text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
          >
            <span>{t.openPortalBtn}</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </button>

          <a
            href={`tel:${portal.helplineTel}`}
            className="hc-border min-h-[48px] px-4 py-2.5 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
            style={{
              backgroundColor: 'var(--surface-subtle)',
              color: 'var(--ink)',
              borderColor: 'var(--border)',
            }}
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span className="truncate">{portal.helpline}</span>
          </a>
        </div>

        {/* Quiet unboxed utility row — zero box clutter */}
        <div
          className="pt-3 border-t flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm"
          style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
        >
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <CheckSquare className="w-4 h-4 shrink-0" />
            <span>
              {checkedCount}/{totalDocs} {t.checklistProgress}
            </span>
          </span>

          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium hover:underline whitespace-nowrap"
              style={{ color: 'var(--accent)' }}
            >
              <Share2 className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 font-medium hover:underline whitespace-nowrap cursor-pointer"
              style={{ color: copied ? 'var(--accent)' : 'var(--ink-muted)' }}
            >
              {copied ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Copy className="w-3.5 h-3.5 shrink-0" />}
              <span>{copied ? t.copiedBtn : t.copyDetailsBtn}</span>
            </button>

            {onPrint && (
              <button
                type="button"
                onClick={onPrint}
                className="inline-flex items-center gap-1 font-medium hover:underline whitespace-nowrap cursor-pointer"
                style={{ color: 'var(--ink-muted)' }}
              >
                <Printer className="w-3.5 h-3.5 shrink-0" />
                <span>{t.printSheetBtn}</span>
              </button>
            )}
          </div>
        </div>

        {(portal.email || portal.whatsappBot) && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
            {portal.email && (
              <a
                href={`mailto:${portal.email}`}
                className="inline-flex items-center gap-1 hover:underline break-all"
                style={{ color: 'var(--link)' }}
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>{portal.email}</span>
              </a>
            )}
            {portal.whatsappBot && (
              <a
                href={`https://wa.me/91${portal.whatsappBot}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline tabular-nums"
                style={{ color: 'var(--accent)' }}
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{portal.whatsappBot}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
