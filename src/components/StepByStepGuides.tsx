import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Volume2, Square, ExternalLink } from 'lucide-react';
import { PORTALS, STEP_BY_STEP_GUIDES, type Lang, type PortalItem, type UIStrings } from '../data/content';

interface StepByStepGuidesProps {
  lang: Lang;
  t: UIStrings;
  speakingId: string | null;
  onToggleSpeak: (id: string, text: string) => void;
  onOpenChecklist: (portal: PortalItem) => void;
}

export function StepByStepGuides({
  lang,
  t,
  speakingId,
  onToggleSpeak,
  onOpenChecklist,
}: StepByStepGuidesProps) {
  const [openId, setOpenId] = useState<string>(STEP_BY_STEP_GUIDES[0].id);

  return (
    <section
      id="guides"
      aria-labelledby="guides-heading"
      className="py-4 sm:py-6"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <h2 id="guides-heading" className="text-3xl font-bold tracking-tight mb-2">
            {t.guidesTitle}
          </h2>
          <p className="text-lg" style={{ color: 'var(--ink-muted)' }}>
            {t.guidesDesc}
          </p>
        </div>

        <div className="space-y-4">
          {STEP_BY_STEP_GUIDES.map((guide) => {
            const isOpen = openId === guide.id;
            const speakKey = `guide-${guide.id}`;
            const isSpeaking = speakingId === speakKey;
            const relatedPortal = PORTALS.find((p) => p.id === guide.relatedPortalId);
            const fullSpeech = `${guide.title[lang]}. ${guide.summary[lang]}. ${guide.steps[lang]
              .map((s, idx) => `${idx + 1}. ${s}`)
              .join(' ')} ${t.guidesTipLabel}: ${guide.tip[lang]}`;

            return (
              <article
                key={guide.id}
                className="hc-border rounded-2xl border overflow-hidden"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: isOpen ? 'var(--accent)' : 'var(--border)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : guide.id)}
                  aria-expanded={isOpen}
                  aria-controls={`panel-${guide.id}`}
                  className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-start gap-3.5">
                    <BookOpen
                      className="w-6 h-6 shrink-0 mt-0.5"
                      style={{ color: 'var(--accent)' }}
                    />
                    <div>
                      <h3 className="text-xl font-bold leading-snug mb-1" style={{ color: 'var(--ink)' }}>
                        {guide.title[lang]}
                      </h3>
                      <p className="text-base" style={{ color: 'var(--ink-muted)' }}>
                        {guide.summary[lang]}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 mt-1" style={{ color: 'var(--ink)' }}>
                    {isOpen ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`panel-${guide.id}`}
                    className="px-5 sm:px-6 pb-6 pt-2 border-t"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div className="flex flex-wrap items-center justify-end gap-2 mb-4">
                      <button
                        type="button"
                        onClick={() => onToggleSpeak(speakKey, fullSpeech)}
                        className="hc-border min-h-[42px] px-3.5 py-2 rounded-lg border text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                        style={{
                          backgroundColor: isSpeaking ? 'var(--accent)' : 'var(--surface-subtle)',
                          color: isSpeaking ? 'var(--accent-ink)' : 'var(--ink)',
                          borderColor: isSpeaking ? 'var(--accent)' : 'var(--border)',
                        }}
                      >
                        {isSpeaking ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                        <span>{isSpeaking ? t.stopAloud : t.readAloud}</span>
                      </button>
                    </div>

                    <ol className="space-y-3 mb-5 list-none p-0">
                      {guide.steps[lang].map((step, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3.5 text-base leading-relaxed"
                          style={{ color: 'var(--ink)' }}
                        >
                          <span
                            className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-sm font-bold shrink-0 mt-0.5 tabular-nums"
                            style={{
                              backgroundColor: 'var(--accent-soft)',
                              color: 'var(--accent-soft-ink)',
                            }}
                          >
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>

                    <div
                      className="rounded-xl p-4 mb-5 text-sm leading-relaxed"
                      style={{
                        backgroundColor: 'var(--surface-subtle)',
                        color: 'var(--ink)',
                      }}
                    >
                      <strong className="mr-1.5">{t.guidesTipLabel}:</strong>
                      <span>{guide.tip[lang]}</span>
                    </div>

                    {relatedPortal && (
                      <button
                        type="button"
                        onClick={() => onOpenChecklist(relatedPortal)}
                        className="min-h-[48px] px-5 py-2.5 rounded-lg text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                        style={{
                          backgroundColor: 'var(--accent)',
                          color: 'var(--accent-ink)',
                        }}
                      >
                        <span>{t.guidesOpenPortalBtn}: {relatedPortal.name[lang]}</span>
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </button>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
