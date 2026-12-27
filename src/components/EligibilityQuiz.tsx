import { useState } from 'react';
import { ArrowLeft, RotateCcw, Share2, Volume2, Square, CheckCircle2 } from 'lucide-react';
import {
  QUIZ_QUESTIONS,
  getQuizRecommendations,
  type Lang,
  type PortalItem,
  type UIStrings,
} from '../data/content';
import { PortalCard } from './PortalCard';

interface EligibilityQuizProps {
  lang: Lang;
  t: UIStrings;
  checkedMap: Record<string, number[]>;
  bookmarkedIds?: string[];
  speakingId: string | null;
  onToggleSpeak: (id: string, text: string) => void;
  onToggleBookmark?: (portalId: string) => void;
  onOpenChecklist: (portal: PortalItem) => void;
  onPrint?: (portal: PortalItem) => void;
  onSelectState: (code: string) => void;
}

export function EligibilityQuiz({
  lang,
  t,
  checkedMap,
  bookmarkedIds = [],
  speakingId,
  onToggleSpeak,
  onToggleBookmark,
  onOpenChecklist,
  onPrint,
  onSelectState,
}: EligibilityQuizProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<{
    age?: string;
    disability?: string;
    udid?: string;
    need?: string;
    goal?: string;
    state?: string;
  }>({});

  const completed = stepIndex >= QUIZ_QUESTIONS.length;
  const currentQ = QUIZ_QUESTIONS[stepIndex];
  const recommendations = completed ? getQuizRecommendations(answers) : [];

  const handleChoose = (questionId: string, value: string) => {
    const next = { ...answers, [questionId]: value };
    setAnswers(next);
    if (questionId === 'state' && value !== 'OTHER') {
      onSelectState(value);
    }
    setStepIndex((prev) => prev + 1);
  };

  const handleRestart = () => {
    setAnswers({});
    setStepIndex(0);
  };

  const buildResultsWhatsApp = () => {
    const lines = [
      t.quizResultTitle,
      '',
      ...recommendations.map(
        (r, i) => `${i + 1}. ${r.portal.name[lang]}\n   ${r.portal.url}\n   ${t.whatsappHelplineLabel}: ${r.portal.helpline}`
      ),
      '',
      t.whatsappFooter,
    ];
    return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const sectionSpeakId = 'quiz-section';
  const isSectionSpeaking = speakingId === sectionSpeakId;
  const currentSpeakText = completed
    ? `${t.quizResultTitle}. ${recommendations.map((r) => `${r.portal.name[lang]}. ${r.reason[lang]}`).join(' ')}`
    : `${t.quizTitle}. ${currentQ.title[lang]}. ${currentQ.options.map((o) => o.label[lang]).join('. ')}`;

  return (
    <section
      id="quiz"
      aria-labelledby="quiz-heading"
      className="py-8 sm:py-10"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2 id="quiz-heading" className="text-3xl font-bold tracking-tight mb-2">
              {t.quizTitle}
            </h2>
            <p className="text-lg" style={{ color: 'var(--ink-muted)' }}>
              {t.quizDesc}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleSpeak(sectionSpeakId, currentSpeakText)}
            className="hc-border min-h-[46px] px-4 py-2.5 rounded-lg border text-sm font-semibold inline-flex items-center gap-2 self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: isSectionSpeaking ? 'var(--accent)' : 'var(--surface)',
              color: isSectionSpeaking ? 'var(--accent-ink)' : 'var(--ink)',
              borderColor: isSectionSpeaking ? 'var(--accent)' : 'var(--border)',
            }}
          >
            {isSectionSpeaking ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{isSectionSpeaking ? t.stopAloud : t.readAloud}</span>
          </button>
        </div>

        {!completed ? (
          <div
            className="hc-border rounded-2xl border p-6 sm:p-8"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
          >
            {/* Progress indicator */}
            <div className="flex items-center justify-between gap-4 mb-4 text-sm font-medium" style={{ color: 'var(--ink-muted)' }}>
              <span className="tabular-nums">
                {t.quizStepOf} {stepIndex + 1} / {QUIZ_QUESTIONS.length}
              </span>
              {stepIndex > 0 && (
                <button
                  type="button"
                  onClick={() => setStepIndex((p) => Math.max(0, p - 1))}
                  className="inline-flex items-center gap-1.5 font-semibold underline cursor-pointer min-h-[40px]"
                  style={{ color: 'var(--link)' }}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.quizBack}</span>
                </button>
              )}
            </div>

            <div
              className="h-2 w-full rounded-full overflow-hidden mb-7"
              style={{ backgroundColor: 'var(--surface-subtle)' }}
            >
              <div
                className="h-full transition-all duration-200"
                style={{
                  width: `${((stepIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                  backgroundColor: 'var(--accent)',
                }}
              />
            </div>

            <h3 className="text-2xl font-bold mb-6" style={{ color: 'var(--ink)' }}>
              {currentQ.title[lang]}
            </h3>

            {currentQ.id === 'state' ? (
              <div className="max-w-lg">
                <label htmlFor="quiz-state-select" className="block text-sm font-semibold mb-2">
                  {t.stateSelectorLabel}
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <select
                    id="quiz-state-select"
                    value={answers.state || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      setAnswers((prev) => ({ ...prev, state: val }));
                    }}
                    className="hc-border flex-1 min-h-[54px] px-4 py-3 rounded-xl border text-base font-semibold"
                    style={{
                      backgroundColor: 'var(--canvas)',
                      color: 'var(--ink)',
                      borderColor: 'var(--border-strong)',
                    }}
                  >
                    <option value="">{t.stateSelectPlaceholder}</option>
                    <optgroup label={t.statesGroupLabel}>
                      {currentQ.options
                        .filter((o) => o.value !== 'OTHER')
                        .filter((o) => !['AN', 'CH', 'DN', 'DL', 'JK', 'LA', 'LD', 'PY'].includes(o.value))
                        .map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label[lang]}
                          </option>
                        ))}
                    </optgroup>
                    <optgroup label={t.utsGroupLabel}>
                      {currentQ.options
                        .filter((o) => ['AN', 'CH', 'DN', 'DL', 'JK', 'LA', 'LD', 'PY'].includes(o.value))
                        .map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label[lang]}
                          </option>
                        ))}
                    </optgroup>
                    <option value="OTHER">
                      {currentQ.options.find((o) => o.value === 'OTHER')?.label[lang] ?? 'Other'}
                    </option>
                  </select>

                  <button
                    type="button"
                    disabled={!answers.state}
                    onClick={() => handleChoose('state', answers.state || 'OTHER')}
                    className="min-h-[54px] px-6 py-3 rounded-xl text-base font-bold whitespace-nowrap cursor-pointer disabled:opacity-50"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    {t.quizResultTitle}
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid gap-3.5 grid-cols-1 sm:grid-cols-2">
                {currentQ.options.map((opt) => {
                  const selected = answers[currentQ.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleChoose(currentQ.id, opt.value)}
                      className="hc-border min-h-[64px] text-left px-5 py-4 rounded-xl border text-lg font-semibold cursor-pointer transition-colors flex items-center justify-between gap-3"
                      style={{
                        backgroundColor: selected ? 'var(--accent)' : 'var(--canvas)',
                        color: selected ? 'var(--accent-ink)' : 'var(--ink)',
                        borderColor: selected ? 'var(--accent)' : 'var(--border-strong)',
                      }}
                    >
                      <span>{opt.label[lang]}</span>
                      {selected && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div>
            <div
              className="hc-border rounded-xl border p-5 sm:p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent)',
                color: 'var(--accent-soft-ink)',
              }}
            >
              <div>
                <h3 className="text-2xl font-bold mb-1">{t.quizResultTitle}</h3>
                <p className="text-base">{t.quizResultSubtitle}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={buildResultsWhatsApp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-4 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  <Share2 className="w-4 h-4 shrink-0" />
                  <span>{t.quizShareResults}</span>
                </a>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="hc-border min-h-[46px] px-4 py-2.5 rounded-lg border text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                  style={{
                    backgroundColor: 'var(--surface)',
                    color: 'var(--ink)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  <RotateCcw className="w-4 h-4 shrink-0" />
                  <span>{t.quizRestart}</span>
                </button>
              </div>
            </div>

            {answers.state === 'OTHER' && (
              <p className="text-base mb-5" style={{ color: 'var(--ink-muted)' }}>
                {t.quizNoStateMsg}
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {recommendations.map(({ portal, reason }) => {
                const speakKey = `quiz-${portal.id}`;
                return (
                  <PortalCard
                    key={speakKey}
                    portal={portal}
                    lang={lang}
                    t={t}
                    reason={reason[lang]}
                    checkedCount={(checkedMap[portal.id] || []).length}
                    isSpeaking={speakingId === speakKey}
                    isBookmarked={bookmarkedIds.includes(portal.id)}
                    onToggleBookmark={onToggleBookmark ? () => onToggleBookmark(portal.id) : undefined}
                    onToggleSpeak={() =>
                      onToggleSpeak(
                        speakKey,
                        `${portal.name[lang]}. ${reason[lang]} ${portal.summary[lang]}`
                      )
                    }
                    onOpenChecklist={() => onOpenChecklist(portal)}
                    onPrint={onPrint ? () => onPrint(portal) : undefined}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
