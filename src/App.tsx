import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Mic,
  MicOff,
  X,
  Volume2,
  Square,
  Download,
  Sun,
  Moon,
  Contrast,
  Minus,
  Plus,
  ExternalLink,
  Share2,
  Phone,
  RotateCcw,
  AlignJustify,
  Printer,
  Copy,
  Check,
} from 'lucide-react';
import {
  PORTALS,
  STATE_OPTIONS,
  UI_STRINGS,
  type DisabilityType,
  type Lang,
  type PortalCategory,
  type PortalItem,
  type ThemeMode,
} from './data/content';
import {
  speakText,
  stopSpeaking,
  startVoiceRecognition,
  type SpeechRecognitionLike,
} from './utils/speech';
import { PortalCard, buildPlainTextSummary, buildWhatsAppUrl } from './components/PortalCard';
import { ChecklistModal } from './components/ChecklistModal';
import { EligibilityQuiz } from './components/EligibilityQuiz';
import { DocumentTools } from './components/DocumentTools';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';

const FONT_STEPS = [14, 16, 18, 20];
const STORAGE_KEYS = {
  lang: 'chaitanya_lang',
  theme: 'chaitanya_theme',
  fontStep: 'chaitanya_font_step',
  comfortSpacing: 'chaitanya_comfort_spacing',
  state: 'chaitanya_state',
  checklist: 'chaitanya_checklist_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => readStorage<Lang>(STORAGE_KEYS.lang, 'en'));
  const [theme, setTheme] = useState<ThemeMode>(() =>
    readStorage<ThemeMode>(STORAGE_KEYS.theme, 'light')
  );
  const [fontStep, setFontStep] = useState<number>(() => {
    const v = readStorage<number>(STORAGE_KEYS.fontStep, 1);
    return Math.min(FONT_STEPS.length - 1, Math.max(0, v));
  });
  const [comfortSpacing, setComfortSpacing] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.comfortSpacing, false)
  );
  const [selectedState, setSelectedState] = useState<string>(() =>
    readStorage<string>(STORAGE_KEYS.state, '')
  );
  const [checkedMap, setCheckedMap] = useState<Record<string, number[]>>(() =>
    readStorage<Record<string, number[]>>(STORAGE_KEYS.checklist, {})
  );

  const [category, setCategory] = useState<PortalCategory>('all');
  const [disabilityType, setDisabilityType] = useState<DisabilityType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [activeModalPortal, setActiveModalPortal] = useState<PortalItem | null>(null);
  const [printPortal, setPrintPortal] = useState<PortalItem | null>(null);
  const [inlineChecklistId, setInlineChecklistId] = useState<string>('udid');
  const [inlineCopied, setInlineCopied] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const t = UI_STRINGS[lang];

  // Apply theme class to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'high-contrast');
    if (theme === 'dark') root.classList.add('dark');
    if (theme === 'high-contrast') root.classList.add('high-contrast');
    try {
      localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
    } catch {
      /* ignore */
    }
  }, [theme]);

  // Apply root font size, comfort spacing & lang attribute
  useEffect(() => {
    document.documentElement.style.fontSize = `${FONT_STEPS[fontStep]}px`;
    try {
      localStorage.setItem(STORAGE_KEYS.fontStep, JSON.stringify(fontStep));
    } catch {
      /* ignore */
    }
  }, [fontStep]);

  useEffect(() => {
    document.documentElement.classList.toggle('comfort-spacing', comfortSpacing);
    try {
      localStorage.setItem(STORAGE_KEYS.comfortSpacing, JSON.stringify(comfortSpacing));
    } catch {
      /* ignore */
    }
  }, [comfortSpacing]);

  useEffect(() => {
    document.documentElement.lang = lang;
    stopSpeaking();
    setSpeakingId(null);
    try {
      localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {
      /* ignore */
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.state, JSON.stringify(selectedState));
    } catch {
      /* ignore */
    }
  }, [selectedState]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.checklist, JSON.stringify(checkedMap));
    } catch {
      /* ignore */
    }
  }, [checkedMap]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      recognitionRef.current?.stop();
    };
  }, []);

  const handleToggleSpeak = (id: string, text: string) => {
    if (speakingId === id) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }
    setSpeakingId(id);
    speakText(text, lang, () => setSpeakingId(null));
  };

  const handleVoiceSearch = () => {
    setVoiceMessage(null);
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const rec = startVoiceRecognition(
      lang,
      (transcript) => {
        setSearchQuery(transcript);
        setCategory('all');
        const portalsSection = document.getElementById('portals');
        portalsSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
      () => {
        setVoiceMessage(t.voiceError);
        setIsListening(false);
      },
      () => {
        setIsListening(false);
      }
    );

    if (!rec) {
      setVoiceMessage(t.voiceUnsupported);
      return;
    }
    recognitionRef.current = rec;
    setIsListening(true);
  };

  const handleToggleChecklistItem = (portalId: string, index: number) => {
    setCheckedMap((prev) => {
      const current = prev[portalId] || [];
      const next = current.includes(index)
        ? current.filter((i) => i !== index)
        : [...current, index].sort((a, b) => a - b);
      return { ...prev, [portalId]: next };
    });
  };

  const handleResetChecklist = (portalId: string) => {
    setCheckedMap((prev) => ({ ...prev, [portalId]: [] }));
  };

  const handleGoToTools = () => {
    setActiveModalPortal(null);
    setTimeout(() => {
      document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handlePrintPortal = (portal: PortalItem) => {
    setPrintPortal(portal);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const handleCopyInlineChecklist = async (portal: PortalItem) => {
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
      setInlineCopied(true);
      setTimeout(() => setInlineCopied(false), 2500);
    } catch {
      /* ignore */
    }
  };

  const handleDownloadOffline = () => {
    const link = document.createElement('a');
    link.href = '/chaitanya-offline.html';
    link.download = 'chaitanya-disability-portal.html';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setDownloadNotice(t.offlineDownloadedMsg);
    setTimeout(() => setDownloadNotice(null), 6000);
  };

  const statesOnly = useMemo(() => STATE_OPTIONS.filter((s) => !s.isUT), []);
  const utsOnly = useMemo(() => STATE_OPTIONS.filter((s) => s.isUT), []);

  const filteredPortals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matchesDisability = (p: PortalItem) => {
      if (disabilityType === 'all') return true;
      const types = p.disabilityTypes;
      if (!types || types.includes('all')) return true;
      return types.includes(disabilityType);
    };

    if (category === 'state') {
      if (!selectedState && !q) return [];
      return PORTALS.filter((p) => {
        if (p.scope !== 'state') return false;
        if (selectedState && p.stateCode !== selectedState) {
          if (!q) return false;
        }
        if (!matchesDisability(p)) return false;
        if (!q) return true;
        const haystack = [
          p.name.en,
          p.name.mr,
          p.name.hi,
          p.department.en,
          p.department.mr,
          p.department.hi,
          p.summary.en,
          p.summary.mr,
          p.summary.hi,
          p.domainLabel,
          p.stateName?.en ?? '',
          p.stateName?.mr ?? '',
          p.stateName?.hi ?? '',
          ...p.keywords,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    return PORTALS.filter((p) => {
      // State portal list only opens when user selects "State Portals" tab (or searches a specific state by name)
      if (p.scope === 'state') {
        if (!q) return false;
        const stateMatch =
          p.stateName?.en.toLowerCase().includes(q) ||
          p.stateName?.mr.toLowerCase().includes(q) ||
          p.stateName?.hi.toLowerCase().includes(q) ||
          p.domainLabel.toLowerCase().includes(q);
        if (!stateMatch) return false;
      }

      if (category !== 'all' && p.category !== category) return false;
      if (!matchesDisability(p)) return false;

      if (!q) return true;
      const haystack = [
        p.name.en,
        p.name.mr,
        p.name.hi,
        p.department.en,
        p.department.mr,
        p.department.hi,
        p.summary.en,
        p.summary.mr,
        p.summary.hi,
        p.domainLabel,
        p.stateName?.en ?? '',
        p.stateName?.mr ?? '',
        p.stateName?.hi ?? '',
        ...p.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery, category, selectedState, disabilityType]);

  const inlinePortal = PORTALS.find((p) => p.id === inlineChecklistId) ?? PORTALS[0];
  const inlineChecked = checkedMap[inlinePortal.id] || [];
  const inlineDocs = inlinePortal.documents[lang];
  const inlinePct = inlineDocs.length ? Math.round((inlineChecked.length / inlineDocs.length) * 100) : 0;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--canvas)', color: 'var(--ink)' }}
    >
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>

      {/* TOP NAVIGATION — Clean 3-Zone Contract */}
      <header
        className="border-b sticky top-0 z-40"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="text-xl font-bold tracking-tight whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--ink)' }}
          >
            {t.brand}
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-semibold"
            style={{ color: 'var(--ink-muted)' }}
          >
            <a
              href="#portals"
              className="hover:underline whitespace-nowrap shrink-0"
              style={{ color: 'var(--ink)' }}
            >
              {t.navPortals}
            </a>
            <a
              href="#quiz"
              className="hover:underline whitespace-nowrap shrink-0"
              style={{ color: 'var(--ink)' }}
            >
              {t.navQuiz}
            </a>
            <a
              href="#tools"
              className="hover:underline whitespace-nowrap shrink-0"
              style={{ color: 'var(--ink)' }}
            >
              {t.navTools}
            </a>
            <a
              href="#checklist"
              className="hover:underline whitespace-nowrap shrink-0"
              style={{ color: 'var(--ink)' }}
            >
              {t.navChecklist}
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadOffline}
              className="min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{t.saveOffline}</span>
            </button>
          </div>
        </div>
      </header>

      <OfflineIndicator t={t} />

      {/* ACCESSIBILITY & LANGUAGE TOOLBAR (Workspace utility bar below header) */}
      <div
        className="no-print border-b"
        style={{
          backgroundColor: 'var(--surface-subtle)',
          borderColor: 'var(--border)',
        }}
        role="region"
        aria-label="Accessibility and language controls"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Language Switcher */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold sr-only sm:not-sr-only" style={{ color: 'var(--ink-muted)' }}>
              {t.langLabel}:
            </span>
            <div
              className="hc-border inline-flex p-1 rounded-lg border"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              role="group"
              aria-label={t.langLabel}
            >
              {([
                { code: 'en', label: 'English' },
                { code: 'mr', label: 'मराठी' },
                { code: 'hi', label: 'हिन्दी' },
              ] as const).map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  aria-pressed={lang === item.code}
                  className="min-h-[38px] px-3 py-1 rounded-md text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: lang === item.code ? 'var(--accent)' : 'transparent',
                    color: lang === item.code ? 'var(--accent-ink)' : 'var(--ink)',
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Display / Theme Mode + Font Size + Global Listen */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Theme Modes: Light / Dark / High Contrast */}
            <div
              className="hc-border inline-flex p-1 rounded-lg border"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              role="group"
              aria-label={t.themeLabel}
            >
              <button
                type="button"
                onClick={() => setTheme('light')}
                aria-pressed={theme === 'light'}
                className="min-h-[38px] px-2.5 py-1 rounded-md text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: theme === 'light' ? 'var(--accent)' : 'transparent',
                  color: theme === 'light' ? 'var(--accent-ink)' : 'var(--ink)',
                }}
              >
                <Sun className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">{t.themeLight}</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                aria-pressed={theme === 'dark'}
                className="min-h-[38px] px-2.5 py-1 rounded-md text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: theme === 'dark' ? 'var(--accent)' : 'transparent',
                  color: theme === 'dark' ? 'var(--accent-ink)' : 'var(--ink)',
                }}
              >
                <Moon className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">{t.themeDark}</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('high-contrast')}
                aria-pressed={theme === 'high-contrast'}
                className="min-h-[38px] px-2.5 py-1 rounded-md text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: theme === 'high-contrast' ? 'var(--accent)' : 'transparent',
                  color: theme === 'high-contrast' ? 'var(--accent-ink)' : 'var(--ink)',
                }}
              >
                <Contrast className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">{t.themeContrast}</span>
              </button>
            </div>

            {/* Text Size Controls */}
            <div
              className="hc-border inline-flex items-center p-1 rounded-lg border gap-0.5"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              role="group"
              aria-label={t.textSizeLabel}
            >
              <button
                type="button"
                onClick={() => setFontStep((s) => Math.max(0, s - 1))}
                disabled={fontStep === 0}
                aria-label="Decrease text size"
                className="min-h-[38px] min-w-[38px] rounded-md inline-flex items-center justify-center font-bold cursor-pointer disabled:opacity-40"
                style={{ color: 'var(--ink)' }}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span
                className="px-2 text-xs font-bold tabular-nums whitespace-nowrap"
                style={{ color: 'var(--ink-muted)' }}
              >
                {Math.round((FONT_STEPS[fontStep] / 16) * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setFontStep((s) => Math.min(FONT_STEPS.length - 1, s + 1))}
                disabled={fontStep === FONT_STEPS.length - 1}
                aria-label="Increase text size"
                className="min-h-[38px] min-w-[38px] rounded-md inline-flex items-center justify-center font-bold cursor-pointer disabled:opacity-40"
                style={{ color: 'var(--ink)' }}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Comfort Spacing Toggle */}
            <button
              type="button"
              onClick={() => setComfortSpacing((v) => !v)}
              aria-pressed={comfortSpacing}
              className="hc-border min-h-[46px] px-3.5 py-2 rounded-lg border text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: comfortSpacing ? 'var(--accent)' : 'var(--surface)',
                color: comfortSpacing ? 'var(--accent-ink)' : 'var(--ink)',
                borderColor: comfortSpacing ? 'var(--accent)' : 'var(--border)',
              }}
            >
              <AlignJustify className="w-4 h-4 shrink-0" />
              <span>{comfortSpacing ? t.comfortSpacingOn : t.comfortSpacingLabel}</span>
            </button>

            {/* PWA Install Button (renders only when installable or on iOS Safari) */}
            <PWAInstallButton t={t} variant="toolbar" />

            {/* Global Read-Aloud Toggle */}
            <button
              type="button"
              onClick={() =>
                handleToggleSpeak(
                  'page-summary',
                  `${t.heroTitle} ${t.heroSubtitle}`
                )
              }
              aria-pressed={speakingId === 'page-summary'}
              className="hc-border min-h-[46px] px-3.5 py-2 rounded-lg border text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: speakingId === 'page-summary' ? 'var(--accent)' : 'var(--surface)',
                color: speakingId === 'page-summary' ? 'var(--accent-ink)' : 'var(--ink)',
                borderColor: speakingId === 'page-summary' ? 'var(--accent)' : 'var(--border)',
              }}
            >
              {speakingId === 'page-summary' ? (
                <Square className="w-4 h-4 shrink-0" />
              ) : (
                <Volume2 className="w-4 h-4 shrink-0" />
              )}
              <span>{speakingId === 'page-summary' ? t.stopReading : t.listenPage}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Inline download confirmation toast */}
      {downloadNotice && (
        <div
          role="status"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 w-full"
        >
          <div
            className="hc-border rounded-lg border px-4 py-3 text-sm font-semibold flex items-center justify-between gap-3"
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent-soft-ink)',
              borderColor: 'var(--accent)',
            }}
          >
            <span>{downloadNotice}</span>
            <button
              type="button"
              onClick={() => setDownloadNotice(null)}
              aria-label="Dismiss notification"
              className="cursor-pointer p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <main id="main-content" className="flex-1">
        {/* HERO SECTION */}
        <section id="top" className="py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <h1
                className="font-bold tracking-tight leading-[1.12] mb-5"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)', color: 'var(--ink)' }}
              >
                {t.heroTitle}
              </h1>
              <p
                className="text-lg leading-relaxed mb-8 max-w-xl"
                style={{ color: 'var(--ink-muted)' }}
              >
                {t.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#portals"
                  className="min-h-[52px] px-6 py-3 rounded-lg text-base font-bold inline-flex items-center justify-center whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  {t.heroCtaPrimary}
                </a>
                <a
                  href="#quiz"
                  className="hc-border min-h-[52px] px-6 py-3 rounded-lg border text-base font-semibold inline-flex items-center justify-center whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--surface)',
                    color: 'var(--ink)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  {t.heroCtaSecondary}
                </a>
              </div>
            </div>

            <figure className="lg:col-span-6">
              <div
                className="hc-border rounded-2xl border overflow-hidden"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <img
                  src="/assets/aistudio/Gemini_Generated_Image__1__b0f02c1e.png"
                  alt="Infographic showing how Chaitanya simplifies access to Indian central disability portals such as depwd.gov.in, swavlambancard.gov.in, thenationaltrust.in, and niepid.nic.in into one easy website."
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
              </div>
              <figcaption
                className="text-sm mt-3 leading-relaxed"
                style={{ color: 'var(--ink-muted)' }}
              >
                {t.heroImgCaption}
              </figcaption>
            </figure>
          </div>
        </section>

        {/* PORTAL HUB + VOICE SEARCH */}
        <section
          id="portals"
          aria-labelledby="portals-heading"
          className="py-14 border-t"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="max-w-2xl">
                <h2 id="portals-heading" className="text-3xl font-bold tracking-tight mb-2">
                  {t.portalHubTitle}
                </h2>
                <p className="text-lg" style={{ color: 'var(--ink-muted)' }}>
                  {t.portalHubDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleToggleSpeak('hub-intro', `${t.portalHubTitle}. ${t.portalHubDesc}`)
                }
                className="hc-border min-h-[46px] px-4 py-2.5 rounded-lg border text-sm font-semibold inline-flex items-center gap-2 self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: speakingId === 'hub-intro' ? 'var(--accent)' : 'var(--surface)',
                  color: speakingId === 'hub-intro' ? 'var(--accent-ink)' : 'var(--ink)',
                  borderColor: speakingId === 'hub-intro' ? 'var(--accent)' : 'var(--border)',
                }}
              >
                {speakingId === 'hub-intro' ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                <span>{speakingId === 'hub-intro' ? t.stopAloud : t.readAloud}</span>
              </button>
            </div>

            {/* Search & Voice Search Bar */}
            <div
              className="hc-border rounded-2xl border p-5 sm:p-6 mb-8"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
              }}
            >
              <label htmlFor="portal-search" className="block text-sm font-semibold mb-2">
                {t.searchLabel}
              </label>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search
                    className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: 'var(--ink-muted)' }}
                  />
                  <input
                    id="portal-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="hc-border w-full min-h-[54px] pl-12 pr-11 py-3 rounded-lg border text-base"
                    style={{
                      backgroundColor: 'var(--canvas)',
                      color: 'var(--ink)',
                      borderColor: 'var(--border-strong)',
                    }}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={t.clearSearch}
                      className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-md cursor-pointer"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleVoiceSearch}
                  aria-pressed={isListening}
                  className="min-h-[54px] px-5 py-3 rounded-lg text-base font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: isListening ? 'var(--danger-ink)' : 'var(--accent)',
                    color: '#ffffff',
                  }}
                >
                  {isListening ? <MicOff className="w-5 h-5 shrink-0" /> : <Mic className="w-5 h-5 shrink-0" />}
                  <span>{isListening ? t.voiceListening : t.voiceSearchBtn}</span>
                </button>
              </div>

              {voiceMessage && (
                <p
                  role="status"
                  className="mt-3 text-sm font-medium"
                  style={{ color: 'var(--danger-ink)' }}
                >
                  {voiceMessage}
                </p>
              )}

              {/* Quick topic buttons */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium mr-1" style={{ color: 'var(--ink-muted)' }}>
                  {t.quickTopicsLabel}
                </span>
                {t.quickTopics.map((topic) => (
                  <button
                    key={topic.query}
                    type="button"
                    onClick={() => {
                      setSearchQuery(topic.query);
                      setCategory('all');
                    }}
                    className="hc-border min-h-[38px] px-3 py-1.5 rounded-lg border text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    style={{
                      backgroundColor: 'var(--surface-subtle)',
                      color: 'var(--ink)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter Tabs + Disability Type Filter (State dropdown only opens when user selects State Portals) */}
            <div className="flex flex-col gap-4 mb-8">
              <div
                className="flex flex-wrap gap-1.5 p-1 rounded-xl"
                style={{ backgroundColor: 'var(--surface-subtle)' }}
                role="tablist"
                aria-label="Portal categories"
              >
                {(['all', 'id', 'financial', 'education', 'services', 'rehab', 'state'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={category === cat}
                    onClick={() => setCategory(cat)}
                    className="min-h-[42px] px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    style={{
                      backgroundColor: category === cat ? 'var(--accent)' : 'transparent',
                      color: category === cat ? 'var(--accent-ink)' : 'var(--ink)',
                    }}
                  >
                    {t.categories[cat]}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <label
                    htmlFor="disability-type-filter"
                    className="text-sm font-semibold whitespace-nowrap"
                    style={{ color: 'var(--ink)' }}
                  >
                    {t.disabilityFilterLabel}
                  </label>
                  <select
                    id="disability-type-filter"
                    value={disabilityType}
                    onChange={(e) => setDisabilityType(e.target.value as DisabilityType)}
                    className="hc-border min-h-[46px] px-3.5 py-2 rounded-lg border text-sm font-semibold min-w-[220px]"
                    style={{
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink)',
                      borderColor: 'var(--border-strong)',
                    }}
                  >
                    {(Object.keys(t.disabilityTypes) as DisabilityType[]).map((dt) => (
                      <option key={dt} value={dt}>
                        {t.disabilityTypes[dt]}
                      </option>
                    ))}
                  </select>
                </div>

              {category === 'state' && (
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <label
                    htmlFor="state-selector"
                    className="text-sm font-semibold whitespace-nowrap"
                    style={{ color: 'var(--ink)' }}
                  >
                    {t.stateSelectorLabel}
                  </label>
                  <select
                    id="state-selector"
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="hc-border min-h-[46px] px-3.5 py-2 rounded-lg border text-sm font-semibold min-w-[240px]"
                    style={{
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink)',
                      borderColor: 'var(--border-strong)',
                    }}
                  >
                    <option value="">{t.stateSelectPlaceholder}</option>
                    <optgroup label={t.statesGroupLabel}>
                      {statesOnly.map((s) => (
                        <option key={s.code} value={s.code}>
                          {s.name[lang]}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={t.utsGroupLabel}>
                      {utsOnly.map((s) => (
                        <option key={s.code} value={s.code}>
                          {s.name[lang]}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  {selectedState && (
                    <button
                      type="button"
                      onClick={() => setSelectedState('')}
                      className="hc-border min-h-[46px] px-3.5 py-2 rounded-lg border text-sm font-semibold whitespace-nowrap cursor-pointer"
                      style={{
                        backgroundColor: 'var(--surface-subtle)',
                        color: 'var(--ink)',
                        borderColor: 'var(--border)',
                      }}
                    >
                      {t.backToStates}
                    </button>
                  )}
                </div>
              )}
              </div>
            </div>

            {/* State / UT Directory Picker (opens ONLY when State Portals tab is active & none selected yet) */}
            {category === 'state' && !selectedState && !searchQuery.trim() ? (
              <div
                className="hc-border rounded-2xl border p-6 sm:p-8"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <h3 className="text-2xl font-bold mb-1.5">{t.stateChooseHeading}</h3>
                <p className="text-base mb-6" style={{ color: 'var(--ink-muted)' }}>
                  {t.stateChooseHint}
                </p>

                <h4 className="text-sm font-bold mb-3" style={{ color: 'var(--ink-muted)' }}>
                  {t.statesGroupLabel}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 mb-8">
                  {statesOnly.map((s) => (
                    <button
                      key={s.code}
                      type="button"
                      onClick={() => setSelectedState(s.code)}
                      className="hc-border min-h-[48px] px-4 py-2.5 rounded-lg border text-left text-sm font-semibold cursor-pointer transition-colors"
                      style={{
                        backgroundColor: 'var(--canvas)',
                        color: 'var(--ink)',
                        borderColor: 'var(--border-strong)',
                      }}
                    >
                      {s.name[lang]}
                    </button>
                  ))}
                </div>

                <h4 className="text-sm font-bold mb-3" style={{ color: 'var(--ink-muted)' }}>
                  {t.utsGroupLabel}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
                  {utsOnly.map((s) => (
                    <button
                      key={s.code}
                      type="button"
                      onClick={() => setSelectedState(s.code)}
                      className="hc-border min-h-[48px] px-4 py-2.5 rounded-lg border text-left text-sm font-semibold cursor-pointer transition-colors"
                      style={{
                        backgroundColor: 'var(--canvas)',
                        color: 'var(--ink)',
                        borderColor: 'var(--border-strong)',
                      }}
                    >
                      {s.name[lang]}
                    </button>
                  ))}
                </div>
              </div>
            ) : filteredPortals.length === 0 ? (
              <div
                className="hc-border rounded-2xl border p-10 text-center"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <h3 className="text-xl font-bold mb-2">{t.noResultsTitle}</h3>
                <p className="text-base mb-5" style={{ color: 'var(--ink-muted)' }}>
                  {t.noResultsDesc}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCategory('all');
                    setDisabilityType('all');
                  }}
                  className="min-h-[48px] px-5 py-2.5 rounded-lg text-base font-semibold cursor-pointer"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  {t.resetFilters}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {filteredPortals.map((portal) => (
                  <PortalCard
                    key={portal.id}
                    portal={portal}
                    lang={lang}
                    t={t}
                    checkedCount={(checkedMap[portal.id] || []).length}
                    isSpeaking={speakingId === portal.id}
                    onToggleSpeak={() =>
                      handleToggleSpeak(
                        portal.id,
                        `${portal.name[lang]}. ${portal.department[lang]}. ${portal.summary[lang]} ${t.whatsappHelplineLabel}: ${portal.helpline}.`
                      )
                    }
                    onOpenChecklist={() => setActiveModalPortal(portal)}
                    onPrint={() => handlePrintPortal(portal)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ELIGIBILITY QUIZ */}
        <EligibilityQuiz
          lang={lang}
          t={t}
          checkedMap={checkedMap}
          speakingId={speakingId}
          onToggleSpeak={handleToggleSpeak}
          onOpenChecklist={(portal) => setActiveModalPortal(portal)}
          onPrint={handlePrintPortal}
          onSelectState={(code) => setSelectedState(code)}
        />

        {/* OFFLINE DOCUMENT TOOLS */}
        <DocumentTools
          lang={lang}
          t={t}
          speakingId={speakingId}
          onToggleSpeak={handleToggleSpeak}
        />

        {/* INLINE SAVED DOCUMENT CHECKLIST */}
        <section
          id="checklist"
          aria-labelledby="checklist-section-heading"
          className="py-14 border-t"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <h2 id="checklist-section-heading" className="text-3xl font-bold tracking-tight mb-2">
                {t.checklistSectionTitle}
              </h2>
              <p className="text-lg" style={{ color: 'var(--ink-muted)' }}>
                {t.checklistSectionDesc}
              </p>
            </div>

            <div
              className="hc-border rounded-2xl border p-6 sm:p-8"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div className="flex-1 max-w-md">
                  <label htmlFor="inline-checklist-select" className="block text-sm font-semibold mb-1.5">
                    {t.checklistSelectPortal}
                  </label>
                  <select
                    id="inline-checklist-select"
                    value={inlineChecklistId}
                    onChange={(e) => setInlineChecklistId(e.target.value)}
                    className="hc-border w-full min-h-[48px] px-3.5 py-2 rounded-lg border text-base font-semibold"
                    style={{
                      backgroundColor: 'var(--canvas)',
                      color: 'var(--ink)',
                      borderColor: 'var(--border-strong)',
                    }}
                  >
                    {PORTALS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name[lang]} ({p.domainLabel})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-sm font-bold tabular-nums mr-2" style={{ color: 'var(--ink)' }}>
                    {inlineChecked.length} / {inlineDocs.length} {t.checklistReadyCount} ({inlinePct}%)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleToggleSpeak(
                        'inline-checklist',
                        `${inlinePortal.name[lang]}. ${t.checklistModalTitle}. ${inlineDocs.join('. ')}`
                      )
                    }
                    className="hc-border min-h-[42px] px-3.5 py-2 rounded-lg border text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    style={{
                      backgroundColor: speakingId === 'inline-checklist' ? 'var(--accent)' : 'var(--surface-subtle)',
                      color: speakingId === 'inline-checklist' ? 'var(--accent-ink)' : 'var(--ink)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    {speakingId === 'inline-checklist' ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    <span>{speakingId === 'inline-checklist' ? t.stopAloud : t.readAloud}</span>
                  </button>
                  {inlineChecked.length > 0 && (
                    <button
                      type="button"
                      onClick={() => handleResetChecklist(inlinePortal.id)}
                      className="hc-border min-h-[42px] px-3 py-2 rounded-lg border text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                {inlineDocs.map((doc, idx) => {
                  const checked = inlineChecked.includes(idx);
                  const id = `inline-doc-${inlinePortal.id}-${idx}`;
                  return (
                    <label
                      key={id}
                      htmlFor={id}
                      className="hc-border flex items-start gap-3 p-4 rounded-xl border cursor-pointer min-h-[56px]"
                      style={{
                        backgroundColor: checked ? 'var(--accent-soft)' : 'var(--canvas)',
                        borderColor: checked ? 'var(--accent)' : 'var(--border)',
                      }}
                    >
                      <input
                        id={id}
                        type="checkbox"
                        checked={checked}
                        onChange={() => handleToggleChecklistItem(inlinePortal.id, idx)}
                        className="w-5 h-5 mt-0.5 shrink-0 cursor-pointer accent-emerald-700"
                      />
                      <span
                        className="text-base leading-snug"
                        style={{
                          color: checked ? 'var(--accent-soft-ink)' : 'var(--ink)',
                          textDecoration: checked ? 'line-through' : 'none',
                        }}
                      >
                        {doc}
                      </span>
                    </label>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={inlinePortal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-5 py-2.5 rounded-lg text-sm font-bold inline-flex items-center gap-2"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  <span>{t.checklistProceedBtn}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href={`tel:${inlinePortal.helplineTel}`}
                  className="hc-border min-h-[48px] px-4 py-2.5 rounded-lg border text-sm font-semibold inline-flex items-center gap-2"
                  style={{
                    backgroundColor: 'var(--surface-subtle)',
                    color: 'var(--ink)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{t.callHelplineBtn}: {inlinePortal.helpline}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(inlinePortal, lang, t)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hc-border min-h-[48px] px-4 py-2.5 rounded-lg border text-sm font-semibold inline-flex items-center gap-2"
                  style={{
                    backgroundColor: 'var(--surface)',
                    color: 'var(--accent)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  <Share2 className="w-4 h-4 shrink-0" />
                  <span>{t.whatsappShareBtn}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyInlineChecklist(inlinePortal)}
                  className="hc-border min-h-[48px] px-4 py-2.5 rounded-lg border text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                  style={{
                    backgroundColor: inlineCopied ? 'var(--accent-soft)' : 'var(--canvas)',
                    color: inlineCopied ? 'var(--accent-soft-ink)' : 'var(--ink)',
                    borderColor: inlineCopied ? 'var(--accent)' : 'var(--border)',
                  }}
                >
                  {inlineCopied ? <Check className="w-4 h-4 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
                  <span>{inlineCopied ? t.copiedBtn : t.copyDetailsBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePrintPortal(inlinePortal)}
                  className="hc-border min-h-[48px] px-4 py-2.5 rounded-lg border text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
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
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        className="border-t py-10"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-base font-bold mb-1" style={{ fontFamily: 'var(--font-display)' }}>
              {t.brand}
            </p>
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--ink-muted)' }}>
              {t.footerNote}
            </p>
            <p className="text-xs font-medium tabular-nums" style={{ color: 'var(--ink-muted)' }}>
              {t.footerExtraHelplines}
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            <p className="text-sm font-bold">{t.footerOfflineTitle}</p>
            <p className="text-xs max-w-xs sm:text-right" style={{ color: 'var(--ink-muted)' }}>
              {t.footerOfflineDesc}
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-1">
              <PWAInstallButton t={t} variant="footer" />
              <button
                type="button"
                onClick={handleDownloadOffline}
                className="min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>{t.saveOffline}</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* INTERACTIVE DOCUMENT CHECKLIST POPUP (shown before visiting external portal) */}
      <ChecklistModal
        portal={activeModalPortal}
        lang={lang}
        t={t}
        checkedIndices={activeModalPortal ? checkedMap[activeModalPortal.id] || [] : []}
        isSpeaking={activeModalPortal ? speakingId === `modal-${activeModalPortal.id}` : false}
        onToggleItem={handleToggleChecklistItem}
        onResetItems={handleResetChecklist}
        onToggleSpeak={() => {
          if (!activeModalPortal) return;
          handleToggleSpeak(
            `modal-${activeModalPortal.id}`,
            `${activeModalPortal.name[lang]}. ${t.checklistModalTitle}. ${activeModalPortal.documents[lang].join('. ')}`
          );
        }}
        onGoToTools={handleGoToTools}
        onPrint={handlePrintPortal}
        onClose={() => setActiveModalPortal(null)}
      />

      {/* DEDICATED PRINT-ONLY CYBERCAFÉ / HELPER SUMMARY SHEET */}
      <div className="print-sheet-only" aria-hidden="true">
        {(() => {
          const p = printPortal ?? inlinePortal;
          const checked = checkedMap[p.id] || [];
          return (
            <div style={{ fontFamily: 'Public Sans, Noto Sans Devanagari, sans-serif', color: '#000' }}>
              <div style={{ borderBottom: '2px solid #000', paddingBottom: '12px', marginBottom: '18px' }}>
                <h1 style={{ fontSize: '20pt', fontWeight: 700, margin: '0 0 4px 0' }}>
                  {t.printSheetHeading}
                </h1>
                <p style={{ fontSize: '10.5pt', margin: 0 }}>{t.printSheetSub}</p>
              </div>

              <div style={{ marginBottom: '18px' }}>
                <h2 style={{ fontSize: '16pt', fontWeight: 700, margin: '0 0 4px 0' }}>
                  {p.name[lang]}
                </h2>
                <p style={{ fontSize: '11pt', margin: '0 0 10px 0' }}>{p.department[lang]}</p>
                <p style={{ fontSize: '11pt', margin: '0 0 6px 0' }}>{p.summary[lang]}</p>
              </div>

              <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px', fontSize: '11pt' }}>
                <tbody>
                  <tr>
                    <td style={{ border: '1px solid #000', padding: '8px', fontWeight: 700, width: '32%' }}>
                      {t.whatsappLinkLabel}
                    </td>
                    <td style={{ border: '1px solid #000', padding: '8px' }}>{p.url}</td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #000', padding: '8px', fontWeight: 700 }}>
                      {t.whatsappHelplineLabel}
                    </td>
                    <td style={{ border: '1px solid #000', padding: '8px' }}>
                      {p.helpline} ({p.helplineNote[lang]})
                    </td>
                  </tr>
                  {p.whatsappBot && (
                    <tr>
                      <td style={{ border: '1px solid #000', padding: '8px', fontWeight: 700 }}>
                        {t.whatsappBotLabel}
                      </td>
                      <td style={{ border: '1px solid #000', padding: '8px' }}>{p.whatsappBot}</td>
                    </tr>
                  )}
                  {p.email && (
                    <tr>
                      <td style={{ border: '1px solid #000', padding: '8px', fontWeight: 700 }}>
                        {t.emailLabel}
                      </td>
                      <td style={{ border: '1px solid #000', padding: '8px' }}>{p.email}</td>
                    </tr>
                  )}
                  {p.lastVerified && (
                    <tr>
                      <td style={{ border: '1px solid #000', padding: '8px', fontWeight: 700 }}>
                        {t.lastVerifiedLabel}
                      </td>
                      <td style={{ border: '1px solid #000', padding: '8px' }}>{p.lastVerified}</td>
                    </tr>
                  )}
                </tbody>
              </table>

              <h3 style={{ fontSize: '13pt', fontWeight: 700, marginBottom: '10px' }}>
                {t.printSheetChecklist}
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px 0' }}>
                {p.documents[lang].map((doc, idx) => (
                  <li
                    key={idx}
                    style={{
                      padding: '8px 0',
                      borderBottom: '1px solid #ccc',
                      fontSize: '11.5pt',
                    }}
                  >
                    <span style={{ fontWeight: 700, marginRight: '10px' }}>
                      {checked.includes(idx) ? '[ ✓ ]' : '[   ]'}
                    </span>
                    {doc}
                  </li>
                ))}
              </ul>

              <p style={{ fontSize: '9.5pt', borderTop: '1px solid #000', paddingTop: '10px', margin: 0 }}>
                {t.printSheetFooter}
              </p>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
