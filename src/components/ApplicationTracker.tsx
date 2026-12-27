import { useEffect, useState } from 'react';
import { ClipboardList, Plus, Trash2, Copy, Check, Volume2, Square, Share2 } from 'lucide-react';
import { PORTALS, type Lang, type UIStrings } from '../data/content';

export type TrackerStatus = 'planned' | 'submitted' | 'pending' | 'approved' | 'rejected';

export interface TrackerRecord {
  id: string;
  portalId: string;
  appNo: string;
  dateSubmitted: string;
  status: TrackerStatus;
  followUpDate: string;
  notes: string;
}

const TRACKER_KEY = 'chaitanya_tracker_v1';

function loadRecords(): TrackerRecord[] {
  try {
    const raw = localStorage.getItem(TRACKER_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface ApplicationTrackerProps {
  lang: Lang;
  t: UIStrings;
  speakingId: string | null;
  onToggleSpeak: (id: string, text: string) => void;
}

export function ApplicationTracker({
  lang,
  t,
  speakingId,
  onToggleSpeak,
}: ApplicationTrackerProps) {
  const [records, setRecords] = useState<TrackerRecord[]>(loadRecords);
  const [portalId, setPortalId] = useState('udid');
  const [appNo, setAppNo] = useState('');
  const [dateSubmitted, setDateSubmitted] = useState('');
  const [status, setStatus] = useState<TrackerStatus>('submitted');
  const [followUpDate, setFollowUpDate] = useState('');
  const [notes, setNotes] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(TRACKER_KEY, JSON.stringify(records));
    } catch {
      /* ignore quota errors */
    }
  }, [records]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appNo.trim() && !notes.trim()) return;
    const item: TrackerRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      portalId,
      appNo: appNo.trim(),
      dateSubmitted,
      status,
      followUpDate,
      notes: notes.trim(),
    };
    setRecords((prev) => [item, ...prev]);
    setAppNo('');
    setDateSubmitted('');
    setFollowUpDate('');
    setNotes('');
  };

  const handleStatusChange = (id: string, nextStatus: TrackerStatus) => {
    setRecords((prev) => prev.map((r) => (r.id === id ? { ...r, status: nextStatus } : r)));
  };

  const handleDelete = (id: string) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  const formatSummary = (r: TrackerRecord) => {
    const portal = PORTALS.find((p) => p.id === r.portalId);
    const lines = [
      portal ? portal.name[lang] : r.portalId,
      r.appNo ? `${t.trackerAppNoLabel}: ${r.appNo}` : '',
      r.dateSubmitted ? `${t.trackerDateLabel}: ${r.dateSubmitted}` : '',
      `${t.trackerStatusLabel}: ${t.trackerStatuses[r.status]}`,
      r.followUpDate ? `${t.trackerFollowUpLabel}: ${r.followUpDate}` : '',
      r.notes ? `${t.trackerNotesLabel}: ${r.notes}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleCopy = async (r: TrackerRecord) => {
    const text = formatSummary(r);
    try {
      if (navigator.clipboard?.writeText) {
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
      setCopiedId(r.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      /* ignore */
    }
  };

  const statusList: TrackerStatus[] = ['planned', 'submitted', 'pending', 'approved', 'rejected'];
  const speakKey = 'tracker-section';
  const isSpeaking = speakingId === speakKey;

  return (
    <section
      id="tracker"
      aria-labelledby="tracker-heading"
      className="py-4 sm:py-6"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2 id="tracker-heading" className="text-3xl font-bold tracking-tight mb-2">
              {t.trackerTitle}
            </h2>
            <p className="text-lg" style={{ color: 'var(--ink-muted)' }}>
              {t.trackerDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onToggleSpeak(
                speakKey,
                `${t.trackerTitle}. ${t.trackerDesc} ${
                  records.length
                    ? records.map((r) => formatSummary(r).replace(/\n/g, '. ')).join(' ')
                    : t.trackerEmpty
                }`
              )
            }
            className="hc-border min-h-[46px] px-4 py-2.5 rounded-lg border text-sm font-semibold inline-flex items-center gap-2 self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: isSpeaking ? 'var(--accent)' : 'var(--surface)',
              color: isSpeaking ? 'var(--accent-ink)' : 'var(--ink)',
              borderColor: isSpeaking ? 'var(--accent)' : 'var(--border)',
            }}
          >
            {isSpeaking ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{isSpeaking ? t.stopAloud : t.readAloud}</span>
          </button>
        </div>

        {/* Add Record Form */}
        <form
          onSubmit={handleAdd}
          className="hc-border rounded-2xl border p-6 sm:p-7 mb-8"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-center gap-2.5 mb-5">
            <ClipboardList className="w-6 h-6 shrink-0" style={{ color: 'var(--accent)' }} />
            <h3 className="text-xl font-bold">{t.trackerAddHeading}</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <div>
              <label htmlFor="tracker-portal" className="block text-sm font-semibold mb-1.5">
                {t.trackerPortalLabel}
              </label>
              <select
                id="tracker-portal"
                value={portalId}
                onChange={(e) => setPortalId(e.target.value)}
                className="hc-border w-full min-h-[46px] px-3 py-2 rounded-lg border text-sm font-medium"
                style={{
                  backgroundColor: 'var(--canvas)',
                  color: 'var(--ink)',
                  borderColor: 'var(--border-strong)',
                }}
              >
                {PORTALS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="tracker-appno" className="block text-sm font-semibold mb-1.5">
                {t.trackerAppNoLabel}
              </label>
              <input
                id="tracker-appno"
                type="text"
                value={appNo}
                onChange={(e) => setAppNo(e.target.value)}
                placeholder="e.g. UDID/MH/2026/..."
                className="hc-border w-full min-h-[46px] px-3.5 py-2 rounded-lg border text-sm"
                style={{
                  backgroundColor: 'var(--canvas)',
                  color: 'var(--ink)',
                  borderColor: 'var(--border-strong)',
                }}
              />
            </div>

            <div>
              <label htmlFor="tracker-status" className="block text-sm font-semibold mb-1.5">
                {t.trackerStatusLabel}
              </label>
              <select
                id="tracker-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as TrackerStatus)}
                className="hc-border w-full min-h-[46px] px-3 py-2 rounded-lg border text-sm font-medium"
                style={{
                  backgroundColor: 'var(--canvas)',
                  color: 'var(--ink)',
                  borderColor: 'var(--border-strong)',
                }}
              >
                {statusList.map((st) => (
                  <option key={st} value={st}>
                    {t.trackerStatuses[st]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="tracker-date" className="block text-sm font-semibold mb-1.5">
                {t.trackerDateLabel}
              </label>
              <input
                id="tracker-date"
                type="date"
                value={dateSubmitted}
                onChange={(e) => setDateSubmitted(e.target.value)}
                className="hc-border w-full min-h-[46px] px-3.5 py-2 rounded-lg border text-sm"
                style={{
                  backgroundColor: 'var(--canvas)',
                  color: 'var(--ink)',
                  borderColor: 'var(--border-strong)',
                }}
              />
            </div>

            <div>
              <label htmlFor="tracker-followup" className="block text-sm font-semibold mb-1.5">
                {t.trackerFollowUpLabel}
              </label>
              <input
                id="tracker-followup"
                type="date"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
                className="hc-border w-full min-h-[46px] px-3.5 py-2 rounded-lg border text-sm"
                style={{
                  backgroundColor: 'var(--canvas)',
                  color: 'var(--ink)',
                  borderColor: 'var(--border-strong)',
                }}
              />
            </div>

            <div>
              <label htmlFor="tracker-notes" className="block text-sm font-semibold mb-1.5">
                {t.trackerNotesLabel}
              </label>
              <input
                id="tracker-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional note…"
                className="hc-border w-full min-h-[46px] px-3.5 py-2 rounded-lg border text-sm"
                style={{
                  backgroundColor: 'var(--canvas)',
                  color: 'var(--ink)',
                  borderColor: 'var(--border-strong)',
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!appNo.trim() && !notes.trim()}
            className="min-h-[48px] px-6 py-2.5 rounded-lg text-sm font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span>{t.trackerSaveBtn}</span>
          </button>
        </form>

        {/* Saved Records List */}
        {records.length === 0 ? (
          <div
            className="hc-border rounded-2xl border p-8 text-center text-base"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--ink-muted)',
            }}
          >
            {t.trackerEmpty}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {records.map((r) => {
              const portal = PORTALS.find((p) => p.id === r.portalId);
              const waUrl = `https://wa.me/?text=${encodeURIComponent(formatSummary(r))}`;
              return (
                <article
                  key={r.id}
                  className="hc-border rounded-xl border p-5 flex flex-col gap-3"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-lg font-bold leading-snug" style={{ color: 'var(--ink)' }}>
                        {portal ? portal.name[lang] : r.portalId}
                      </h4>
                      {r.appNo && (
                        <p className="text-sm font-semibold tabular-nums mt-0.5" style={{ color: 'var(--accent)' }}>
                          {r.appNo}
                        </p>
                      )}
                    </div>

                    <select
                      aria-label={t.trackerStatusLabel}
                      value={r.status}
                      onChange={(e) => handleStatusChange(r.id, e.target.value as TrackerStatus)}
                      className="hc-border min-h-[38px] px-2.5 py-1 rounded-lg border text-xs font-semibold shrink-0"
                      style={{
                        backgroundColor: 'var(--surface-subtle)',
                        color: 'var(--ink)',
                        borderColor: 'var(--border-strong)',
                      }}
                    >
                      {statusList.map((st) => (
                        <option key={st} value={st}>
                          {t.trackerStatuses[st]}
                        </option>
                      ))}
                    </select>
                  </div>

                  {(r.dateSubmitted || r.followUpDate) && (
                    <p className="text-sm tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                      {r.dateSubmitted ? `${t.trackerDateLabel}: ${r.dateSubmitted}` : ''}
                      {r.dateSubmitted && r.followUpDate ? '  ·  ' : ''}
                      {r.followUpDate ? `${t.trackerFollowUpLabel}: ${r.followUpDate}` : ''}
                    </p>
                  )}

                  {r.notes && (
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>
                      {r.notes}
                    </p>
                  )}

                  <div
                    className="pt-3 mt-auto border-t flex flex-wrap items-center gap-2"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <button
                      type="button"
                      onClick={() => handleCopy(r)}
                      className="hc-border min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: copiedId === r.id ? 'var(--accent-soft)' : 'var(--canvas)',
                        color: copiedId === r.id ? 'var(--accent-soft-ink)' : 'var(--ink)',
                        borderColor: copiedId === r.id ? 'var(--accent)' : 'var(--border)',
                      }}
                    >
                      {copiedId === r.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === r.id ? t.copiedBtn : t.trackerCopyBtn}</span>
                    </button>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hc-border min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5"
                      style={{
                        backgroundColor: 'var(--surface)',
                        color: 'var(--accent)',
                        borderColor: 'var(--border-strong)',
                      }}
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{t.whatsappShareBtn}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleDelete(r.id)}
                      className="hc-border min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 ml-auto cursor-pointer"
                      style={{
                        backgroundColor: 'var(--danger-bg)',
                        color: 'var(--danger-ink)',
                        borderColor: 'var(--danger-border)',
                      }}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.trackerDeleteBtn}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
