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
  Menu,
  Bookmark,
  SlidersHorizontal,
  ArrowRight,
  Compass,
  ListChecks,
  FileImage,
  BookOpen,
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
import { StepByStepGuides } from './components/StepByStepGuides';
import { ApplicationTracker } from './components/ApplicationTracker';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';

type AppView = 'home' | 'portals' | 'quiz' | 'tools' | 'guides';
type GuidesTab = 'guides' | 'tracker' | 'checklist';

const FONT_STEPS = [14, 16, 18, 20];
const STORAGE_KEYS = {
  lang: 'chaitanya_lang',
  theme: 'chaitanya_theme',
  fontStep: 'chaitanya_font_step',
  comfortSpacing: 'chaitanya_comfort_spacing',
  state: 'chaitanya_state',
  checklist: 'chaitanya_checklist_v1',
  bookmarks: 'chaitanya_bookmarks_v1',
};

const QUICK_PORTAL_IDS = ['udid', 'depwd', 'national-trust', 'railways'];

const VIEW_COPY: Record<
  Lang,
  {
    navHome: string;
    settingsBtn: string;
    settingsTitle: string;
    cardPortalsTitle: string;
    cardPortalsDesc: string;
    cardQuizTitle: string;
    cardQuizDesc: string;
    cardToolsTitle: string;
    cardToolsDesc: string;
    cardGuidesTitle: string;
    cardGuidesDesc: string;
    popularTitle: string;
    popularSeeAll: string;
    howItHelpsTitle: string;
    openSavedLink: string;
    backHome: string;
    guidesHeading: string;
    guidesSub: string;
  }
> = {
  en: {
    navHome: 'Home',
    settingsBtn: 'Display',
    settingsTitle: 'Display & Reading Settings',
    cardPortalsTitle: 'Browse Portals',
    cardPortalsDesc: 'Central schemes and all 36 States & UTs in one simple list.',
    cardQuizTitle: 'Help Me Choose',
    cardQuizDesc: 'Answer 6 easy questions to see which schemes fit you.',
    cardToolsTitle: 'Photo & PDF Tools',
    cardToolsDesc: 'Resize passport photo (20–50 KB) or shrink PDFs offline.',
    cardGuidesTitle: 'Guides & My Notes',
    cardGuidesDesc: 'Step-by-step instructions, saved checklist & tracker.',
    popularTitle: 'Most Used Services',
    popularSeeAll: 'View all portals',
    howItHelpsTitle: 'How Chaitanya Makes It Simple',
    openSavedLink: 'Saved portals',
    backHome: 'Back to Home',
    guidesHeading: 'Guides & My Notes',
    guidesSub: 'Simple help to apply, track your applications, and keep your documents ready.',
  },
  mr: {
    navHome: 'मुख्यपृष्ठ',
    settingsBtn: 'सेटिंग्ज',
    settingsTitle: 'दिसणे आणि वाचन सेटिंग्ज',
    cardPortalsTitle: 'पोर्टल पहा',
    cardPortalsDesc: 'केंद्र सरकारच्या योजना आणि सर्व ३६ राज्ये एकाच सोप्या यादीत.',
    cardQuizTitle: 'मला योग्य योजना सुचवा',
    cardQuizDesc: '६ सोप्या प्रश्नांची उत्तरे द्या आणि योग्य योजना शोधा.',
    cardToolsTitle: 'फोटो व PDF साधने',
    cardToolsDesc: 'पासपोर्ट फोटो (२०–५० KB) किंवा PDF ऑफलाइन तयार करा.',
    cardGuidesTitle: 'मार्गदर्शन व माझ्या नोंदी',
    cardGuidesDesc: 'सोप्या पायऱ्या, जतन केलेली यादी आणि अर्जाची नोंद.',
    popularTitle: 'सर्वाधिक वापरल्या जाणाऱ्या सेवा',
    popularSeeAll: 'सर्व पोर्टल पहा',
    howItHelpsTitle: 'चैतन्य कसे मदत करते',
    openSavedLink: 'जतन केलेली पोर्टल',
    backHome: 'मुख्यपृष्ठावर जा',
    guidesHeading: 'मार्गदर्शन व माझ्या नोंदी',
    guidesSub: 'अर्ज करण्यासाठी सोप्या पायऱ्या, अर्जाची नोंद आणि कागदपत्रांची यादी.',
  },
  hi: {
    navHome: 'होम',
    settingsBtn: 'सेटिंग्स',
    settingsTitle: 'डिस्प्ले और पढ़ने की सेटिंग्स',
    cardPortalsTitle: 'पोर्टल देखें',
    cardPortalsDesc: 'केंद्रीय योजनाएँ और सभी ३६ राज्य व केंद्र शासित प्रदेश एक जगह।',
    cardQuizTitle: 'मेरे लिए योजना खोजें',
    cardQuizDesc: '६ आसान सवालों के जवाब दें और सही योजना जानें।',
    cardToolsTitle: 'फोटो व PDF टूल',
    cardToolsDesc: 'पासपोर्ट फोटो (२०–५० KB) या PDF ऑफलाइन तैयार करें।',
    cardGuidesTitle: 'गाइड व मेरे नोट्स',
    cardGuidesDesc: 'आसान चरण, दस्तावेज़ चेकलिस्ट और आवेदन ट्रैकर।',
    popularTitle: 'सबसे ज़्यादा उपयोग की जाने वाली सेवाएँ',
    popularSeeAll: 'सभी पोर्टल देखें',
    howItHelpsTitle: 'चैतन्य इसे कैसे आसान बनाता है',
    openSavedLink: 'सहेजे गए पोर्टल',
    backHome: 'होम पर वापस जाएँ',
    guidesHeading: 'गाइड व मेरे नोट्स',
    guidesSub: 'आवेदन के आसान चरण, अपने आवेदन की जानकारी और दस्तावेज़ सूची।',
  },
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
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.bookmarks, [])
  );

  const [activeView, setActiveView] = useState<AppView>('home');
  const [guidesTab, setGuidesTab] = useState<GuidesTab>('guides');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [category, setCategory] = useState<PortalCategory>('all');
  const [disabilityType, setDisabilityType] = useState<DisabilityType>('all');
  const [savedOnly, setSavedOnly] = useState(false);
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
  const settingsRef = useRef<HTMLDivElement | null>(null);
  const t = UI_STRINGS[lang];
  const vc = VIEW_COPY[lang];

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
    try {
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarkedIds));
    } catch {
      /* ignore */
    }
  }, [bookmarkedIds]);

  // Close settings popover on Escape or outside click
  useEffect(() => {
    if (!settingsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSettingsOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) {
        setSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClick);
    };
  }, [settingsOpen]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      recognitionRef.current?.stop();
    };
  }, []);

  const navigateTo = (view: AppView, opts?: { tab?: GuidesTab; saved?: boolean; cat?: PortalCategory }) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    setSettingsOpen(false);
    if (opts?.tab) setGuidesTab(opts.tab);
    if (typeof opts?.saved === 'boolean') setSavedOnly(opts.saved);
    if (opts?.cat) setCategory(opts.cat);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
        setSavedOnly(false);
        setCategory('all');
        navigateTo('portals');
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

  const handleToggleBookmark = (portalId: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(portalId) ? prev.filter((id) => id !== portalId) : [...prev, portalId]
    );
  };

  const handleGoToTools = () => {
    setActiveModalPortal(null);
    navigateTo('tools');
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
    setSettingsOpen(false);
    setDownloadNotice(t.offlineDownloadedMsg);
    setTimeout(() => setDownloadNotice(null), 6000);
  };

  const statesOnly = useMemo(() => STATE_OPTIONS.filter((s) => !s.isUT), []);
  const utsOnly = useMemo(() => STATE_OPTIONS.filter((s) => s.isUT), []);
  const quickPortals = useMemo(
    () => QUICK_PORTAL_IDS.map((id) => PORTALS.find((p) => p.id === id)).filter(Boolean) as PortalItem[],
    []
  );

  const filteredPortals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matchesDisability = (p: PortalItem) => {
      if (disabilityType === 'all') return true;
      const types = p.disabilityTypes;
      if (!types || types.includes('all')) return true;
      return types.includes(disabilityType);
    };

    if (savedOnly) {
      return PORTALS.filter((p) => {
        if (!bookmarkedIds.includes(p.id)) return false;
        if (!matchesDisability(p)) return false;
        if (!q) return true;
        const haystack = [
          p.name.en,
          p.name.mr,
          p.name.hi,
          p.department.en,
          p.summary.en,
          p.domainLabel,
          p.stateName?.en ?? '',
          ...p.keywords,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
    }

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
  }, [searchQuery, category, selectedState, disabilityType, savedOnly, bookmarkedIds]);

  const inlinePortal = PORTALS.find((p) => p.id === inlineChecklistId) ?? PORTALS[0];
  const inlineChecked = checkedMap[inlinePortal.id] || [];
  const inlineDocs = inlinePortal.documents[lang];
  const inlinePct = inlineDocs.length ? Math.round((inlineChecked.length / inlineDocs.length) * 100) : 0;

  const navItems: { id: AppView; label: string }[] = [
    { id: 'home', label: vc.navHome },
    { id: 'portals', label: t.navPortals },
    { id: 'quiz', label: t.navQuiz },
    { id: 'tools', label: t.navTools },
    { id: 'guides', label: vc.cardGuidesTitle },
  ];

  const handleHomeSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedOnly(false);
    setCategory('all');
    navigateTo('portals');
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--canvas)', color: 'var(--ink)' }}
    >
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>

      {/* CLEAN 3-ZONE HEADER — Calm, spacious, zero toolbar overload */}
      <header
        className="border-b sticky top-0 z-40"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-xl font-bold tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--ink)' }}
          >
            {t.brand}
          </button>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-semibold"
          >
            {navItems.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className="py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  style={{
                    color: active ? 'var(--accent)' : 'var(--ink-muted)',
                    borderBottom: active ? '2px solid var(--accent)' : '2px solid transparent',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary Display & Accessibility popover button (+ mobile menu icon) */}
          <div className="flex items-center gap-2 shrink-0" ref={settingsRef}>
            <div className="relative">
              <button
                type="button"
                onClick={() => setSettingsOpen((v) => !v)}
                aria-expanded={settingsOpen}
                aria-controls="display-settings-panel"
                className="hc-border min-h-[42px] px-3.5 py-2 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                style={{
                  backgroundColor: settingsOpen ? 'var(--accent)' : 'var(--surface-subtle)',
                  color: settingsOpen ? 'var(--accent-ink)' : 'var(--ink)',
                  borderColor: settingsOpen ? 'var(--accent)' : 'var(--border)',
                }}
              >
                <SlidersHorizontal className="w-4 h-4 shrink-0" />
                <span>{vc.settingsBtn}</span>
              </button>

              {settingsOpen && (
                <div
                  id="display-settings-panel"
                  role="dialog"
                  aria-label={vc.settingsTitle}
                  className="hc-border absolute right-0 mt-2 w-[300px] sm:w-[320px] rounded-2xl border p-5 z-50"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border-strong)',
                    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h2 className="text-base font-bold">{vc.settingsTitle}</h2>
                    <button
                      type="button"
                      onClick={() => setSettingsOpen(false)}
                      aria-label="Close settings"
                      className="min-h-[36px] min-w-[36px] rounded-lg inline-flex items-center justify-center cursor-pointer"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Language */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold mb-2" style={{ color: 'var(--ink-muted)' }}>
                      {t.langLabel}
                    </p>
                    <div
                      className="grid grid-cols-3 gap-1 p-1 rounded-xl"
                      style={{ backgroundColor: 'var(--surface-subtle)' }}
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
                          className="min-h-[38px] rounded-lg text-sm font-semibold cursor-pointer"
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

                  {/* Theme */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold mb-2" style={{ color: 'var(--ink-muted)' }}>
                      {t.themeLabel}
                    </p>
                    <div
                      className="grid grid-cols-3 gap-1 p-1 rounded-xl"
                      style={{ backgroundColor: 'var(--surface-subtle)' }}
                    >
                      <button
                        type="button"
                        onClick={() => setTheme('light')}
                        aria-pressed={theme === 'light'}
                        className="min-h-[38px] rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                        style={{
                          backgroundColor: theme === 'light' ? 'var(--accent)' : 'transparent',
                          color: theme === 'light' ? 'var(--accent-ink)' : 'var(--ink)',
                        }}
                      >
                        <Sun className="w-3.5 h-3.5" />
                        <span>{t.themeLight}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setTheme('dark')}
                        aria-pressed={theme === 'dark'}
                        className="min-h-[38px] rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                        style={{
                          backgroundColor: theme === 'dark' ? 'var(--accent)' : 'transparent',
                          color: theme === 'dark' ? 'var(--accent-ink)' : 'var(--ink)',
                        }}
                      >
                        <Moon className="w-3.5 h-3.5" />
                        <span>{t.themeDark}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setTheme('high-contrast')}
                        aria-pressed={theme === 'high-contrast'}
                        className="min-h-[38px] rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                        style={{
                          backgroundColor: theme === 'high-contrast' ? 'var(--accent)' : 'transparent',
                          color: theme === 'high-contrast' ? 'var(--accent-ink)' : 'var(--ink)',
                        }}
                      >
                        <Contrast className="w-3.5 h-3.5" />
                        <span>{t.themeContrast}</span>
                      </button>
                    </div>
                  </div>

                  {/* Text size */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold mb-2" style={{ color: 'var(--ink-muted)' }}>
                      {t.textSizeLabel}
                    </p>
                    <div
                      className="flex items-center justify-between p-1 rounded-xl"
                      style={{ backgroundColor: 'var(--surface-subtle)' }}
                    >
                      <button
                        type="button"
                        onClick={() => setFontStep((s) => Math.max(0, s - 1))}
                        disabled={fontStep === 0}
                        aria-label="Decrease text size"
                        className="min-h-[40px] min-w-[44px] rounded-lg inline-flex items-center justify-center cursor-pointer disabled:opacity-40"
                        style={{ color: 'var(--ink)' }}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-sm font-bold tabular-nums">
                        {Math.round((FONT_STEPS[fontStep] / 16) * 100)}%
                      </span>
                      <button
                        type="button"
                        onClick={() => setFontStep((s) => Math.min(FONT_STEPS.length - 1, s + 1))}
                        disabled={fontStep === FONT_STEPS.length - 1}
                        aria-label="Increase text size"
                        className="min-h-[40px] min-w-[44px] rounded-lg inline-flex items-center justify-center cursor-pointer disabled:opacity-40"
                        style={{ color: 'var(--ink)' }}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Comfort Spacing + Read Page + Download Offline */}
                  <div className="flex flex-col gap-2 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
                    <button
                      type="button"
                      onClick={() => setComfortSpacing((v) => !v)}
                      aria-pressed={comfortSpacing}
                      className="hc-border w-full min-h-[44px] px-3.5 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                      style={{
                        backgroundColor: comfortSpacing ? 'var(--accent)' : 'var(--canvas)',
                        color: comfortSpacing ? 'var(--accent-ink)' : 'var(--ink)',
                        borderColor: comfortSpacing ? 'var(--accent)' : 'var(--border)',
                      }}
                    >
                      <AlignJustify className="w-4 h-4" />
                      <span>{comfortSpacing ? t.comfortSpacingOn : t.comfortSpacingLabel}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleToggleSpeak('page-summary', `${t.heroTitle} ${t.heroSubtitle}`)
                      }
                      aria-pressed={speakingId === 'page-summary'}
                      className="hc-border w-full min-h-[44px] px-3.5 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                      style={{
                        backgroundColor: speakingId === 'page-summary' ? 'var(--accent)' : 'var(--canvas)',
                        color: speakingId === 'page-summary' ? 'var(--accent-ink)' : 'var(--ink)',
                        borderColor: speakingId === 'page-summary' ? 'var(--accent)' : 'var(--border)',
                      }}
                    >
                      {speakingId === 'page-summary' ? (
                        <Square className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                      <span>{speakingId === 'page-summary' ? t.stopReading : t.listenPage}</span>
                    </button>

                    <PWAInstallButton t={t} variant="toolbar" />

                    <button
                      type="button"
                      onClick={handleDownloadOffline}
                      className="w-full min-h-[44px] px-3.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-ink)',
                      }}
                    >
                      <Download className="w-4 h-4" />
                      <span>{t.saveOffline}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Toggle navigation menu"
              className="hc-border md:hidden min-h-[42px] min-w-[42px] rounded-xl border inline-flex items-center justify-center cursor-pointer"
              style={{
                backgroundColor: 'var(--surface-subtle)',
                color: 'var(--ink)',
                borderColor: 'var(--border)',
              }}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Simple Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="md:hidden border-t px-4 py-3 grid grid-cols-2 gap-2"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
          >
            {navItems.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className="hc-border min-h-[48px] px-3.5 py-2.5 rounded-xl border text-sm font-semibold text-left cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'var(--canvas)',
                    color: active ? 'var(--accent-ink)' : 'var(--ink)',
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      <OfflineIndicator t={t} />

      {/* Inline download confirmation toast */}
      {downloadNotice && (
        <div role="status" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 w-full">
          <div
            className="hc-border rounded-xl border px-4 py-3 text-sm font-semibold flex items-center justify-between gap-3"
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
        {/* ==================== HOME VIEW (Calm, Simple, 4 Big Choices) ==================== */}
        {activeView === 'home' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            {/* Quick 1-tap Language Row + Read Aloud (so Marathi & Hindi users switch immediately) */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
              <div
                className="hc-border inline-flex p-1 rounded-xl border"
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
                    className="min-h-[38px] px-3.5 py-1 rounded-lg text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors"
                    style={{
                      backgroundColor: lang === item.code ? 'var(--accent)' : 'transparent',
                      color: lang === item.code ? 'var(--accent-ink)' : 'var(--ink)',
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  handleToggleSpeak('page-summary', `${t.heroTitle}. ${t.heroSubtitle}`)
                }
                aria-pressed={speakingId === 'page-summary'}
                className="hc-border min-h-[42px] px-4 py-2 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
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

            {/* Warm Simple Hero Headline + Single Big Search / Voice Bar */}
            <div className="max-w-3xl mb-10">
              <h1
                className="font-bold tracking-tight leading-[1.15] mb-3"
                style={{ fontSize: 'clamp(2rem, 4.2vw, 3.1rem)', color: 'var(--ink)' }}
              >
                {t.heroTitle}
              </h1>
              <p
                className="text-lg leading-relaxed mb-7"
                style={{ color: 'var(--ink-muted)' }}
              >
                {t.heroSubtitle}
              </p>

              <form onSubmit={handleHomeSearchSubmit} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search
                    className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: 'var(--ink-muted)' }}
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    aria-label={t.searchLabel}
                    className="hc-border w-full min-h-[56px] pl-12 pr-4 py-3 rounded-2xl border text-base"
                    style={{
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink)',
                      borderColor: 'var(--border-strong)',
                    }}
                  />
                </div>
                <button
                  type="button"
                  onClick={handleVoiceSearch}
                  aria-pressed={isListening}
                  className="min-h-[56px] px-5 py-3 rounded-2xl text-base font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: isListening ? 'var(--danger-ink)' : 'var(--accent)',
                    color: '#ffffff',
                  }}
                >
                  {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  <span>{isListening ? t.voiceListening : t.voiceSearchBtn}</span>
                </button>
              </form>

              {voiceMessage && (
                <p role="status" className="mt-2.5 text-sm font-medium" style={{ color: 'var(--danger-ink)' }}>
                  {voiceMessage}
                </p>
              )}
            </div>

            {/* 4 Big Friendly Choices (2x2 Grid — super clear, minimal text!) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
              <button
                type="button"
                onClick={() => navigateTo('portals', { saved: false })}
                className="hc-border text-left rounded-2xl border p-6 sm:p-7 cursor-pointer transition-colors flex flex-col gap-3 group"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl inline-flex items-center justify-center"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-soft-ink)' }}
                >
                  <Compass className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-bold" style={{ color: 'var(--ink)' }}>
                    {vc.cardPortalsTitle}
                  </h2>
                  <ArrowRight className="w-5 h-5 shrink-0" style={{ color: 'var(--accent)' }} />
                </div>
                <p className="text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {vc.cardPortalsDesc}
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('quiz')}
                className="hc-border text-left rounded-2xl border p-6 sm:p-7 cursor-pointer transition-colors flex flex-col gap-3 group"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl inline-flex items-center justify-center"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-soft-ink)' }}
                >
                  <ListChecks className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-bold" style={{ color: 'var(--ink)' }}>
                    {vc.cardQuizTitle}
                  </h2>
                  <ArrowRight className="w-5 h-5 shrink-0" style={{ color: 'var(--accent)' }} />
                </div>
                <p className="text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {vc.cardQuizDesc}
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('tools')}
                className="hc-border text-left rounded-2xl border p-6 sm:p-7 cursor-pointer transition-colors flex flex-col gap-3 group"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl inline-flex items-center justify-center"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-soft-ink)' }}
                >
                  <FileImage className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-bold" style={{ color: 'var(--ink)' }}>
                    {vc.cardToolsTitle}
                  </h2>
                  <ArrowRight className="w-5 h-5 shrink-0" style={{ color: 'var(--accent)' }} />
                </div>
                <p className="text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {vc.cardToolsDesc}
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('guides', { tab: 'guides' })}
                className="hc-border text-left rounded-2xl border p-6 sm:p-7 cursor-pointer transition-colors flex flex-col gap-3 group"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl inline-flex items-center justify-center"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-soft-ink)' }}
                >
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-bold" style={{ color: 'var(--ink)' }}>
                    {vc.cardGuidesTitle}
                  </h2>
                  <ArrowRight className="w-5 h-5 shrink-0" style={{ color: 'var(--accent)' }} />
                </div>
                <p className="text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {vc.cardGuidesDesc}
                </p>
              </button>
            </div>

            {/* Most Used Services — 4 quiet 1-click rows */}
            <section aria-labelledby="popular-heading" className="mb-14">
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
                <h2 id="popular-heading" className="text-2xl font-bold tracking-tight">
                  {vc.popularTitle}
                </h2>
                <div className="flex items-center gap-4 text-sm font-semibold">
                  {bookmarkedIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => navigateTo('portals', { saved: true })}
                      className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                      style={{ color: 'var(--accent)' }}
                    >
                      <Bookmark className="w-4 h-4" fill="currentColor" />
                      <span>
                        {vc.openSavedLink} ({bookmarkedIds.length})
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => navigateTo('portals', { saved: false, cat: 'all' })}
                    className="inline-flex items-center gap-1 hover:underline cursor-pointer"
                    style={{ color: 'var(--link)' }}
                  >
                    <span>{vc.popularSeeAll}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                className="hc-border rounded-2xl border divide-y overflow-hidden"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
              >
                {quickPortals.map((portal) => (
                  <button
                    key={portal.id}
                    type="button"
                    onClick={() => setActiveModalPortal(portal)}
                    className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer transition-colors hover:bg-[var(--surface-subtle)]"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div className="min-w-0">
                      <p className="text-base font-bold truncate" style={{ color: 'var(--ink)' }}>
                        {portal.name[lang]}
                      </p>
                      <p className="text-sm truncate mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                        {portal.domainLabel} · {t.callHelplineBtn}: {portal.helpline}
                      </p>
                    </div>
                    <span
                      className="text-sm font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                      style={{ color: 'var(--accent)' }}
                    >
                      <span>{t.openPortalBtn}</span>
                      <ExternalLink className="w-4 h-4" />
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Calm Overview Graphic */}
            <section aria-labelledby="how-heading">
              <h2 id="how-heading" className="text-2xl font-bold tracking-tight mb-4">
                {vc.howItHelpsTitle}
              </h2>
              <figure>
                <div
                  className="hc-border rounded-2xl border overflow-hidden"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                >
                  <img
                    src="/assets/aistudio/Gemini_Generated_Image__1__b0f02c1e.png"
                    alt="Infographic showing how Chaitanya simplifies access to Indian central disability portals such as depwd.gov.in, swavlambancard.gov.in, thenationaltrust.in, and niepid.nic.in into one easy website."
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block"
                  />
                </div>
                <figcaption className="text-sm mt-3 leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {t.heroImgCaption}
                </figcaption>
              </figure>
            </section>
          </div>
        )}

        {/* ==================== PORTALS VIEW ==================== */}
        {activeView === 'portals' && (
          <section
            id="portals"
            aria-labelledby="portals-heading"
            className="py-8 sm:py-10"
          >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div className="max-w-2xl">
                  <h1 id="portals-heading" className="text-3xl font-bold tracking-tight mb-1.5">
                    {t.portalHubTitle}
                  </h1>
                  <p className="text-base sm:text-lg" style={{ color: 'var(--ink-muted)' }}>
                    {t.portalHubDesc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleToggleSpeak('hub-intro', `${t.portalHubTitle}. ${t.portalHubDesc}`)
                  }
                  className="hc-border min-h-[44px] px-4 py-2 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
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

              {/* Clean Search + Mic Bar */}
              <div className="mb-6">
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
                      aria-label={t.searchLabel}
                      className="hc-border w-full min-h-[52px] pl-12 pr-11 py-3 rounded-2xl border text-base"
                      style={{
                        backgroundColor: 'var(--surface)',
                        color: 'var(--ink)',
                        borderColor: 'var(--border-strong)',
                      }}
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label={t.clearSearch}
                        className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg cursor-pointer"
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
                    className="min-h-[52px] px-5 py-3 rounded-2xl text-base font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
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
                  <p role="status" className="mt-2.5 text-sm font-medium" style={{ color: 'var(--danger-ink)' }}>
                    {voiceMessage}
                  </p>
                )}

                {/* Quiet Quick Topics */}
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                  <span style={{ color: 'var(--ink-muted)' }}>{t.quickTopicsLabel}</span>
                  {t.quickTopics.map((topic) => (
                    <button
                      key={topic.query}
                      type="button"
                      onClick={() => {
                        setSearchQuery(topic.query);
                        setSavedOnly(false);
                        setCategory('all');
                      }}
                      className="font-semibold underline underline-offset-2 whitespace-nowrap cursor-pointer"
                      style={{ color: 'var(--link)' }}
                    >
                      {topic.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clean Category Tabs + Single Filter Row */}
              <div className="flex flex-col gap-3 mb-7">
                <div
                  className="flex flex-wrap gap-1.5 p-1 rounded-2xl"
                  style={{ backgroundColor: 'var(--surface-subtle)' }}
                  role="tablist"
                  aria-label="Portal categories"
                >
                  {(['all', 'id', 'financial', 'education', 'services', 'rehab', 'state'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={!savedOnly && category === cat}
                      onClick={() => {
                        setSavedOnly(false);
                        setCategory(cat);
                      }}
                      className="min-h-[42px] px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                      style={{
                        backgroundColor: !savedOnly && category === cat ? 'var(--accent)' : 'transparent',
                        color: !savedOnly && category === cat ? 'var(--accent-ink)' : 'var(--ink)',
                      }}
                    >
                      {t.categories[cat]}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <select
                      id="disability-type-filter"
                      aria-label={t.disabilityFilterLabel}
                      value={disabilityType}
                      onChange={(e) => setDisabilityType(e.target.value as DisabilityType)}
                      className="hc-border min-h-[44px] px-3.5 py-2 rounded-xl border text-sm font-semibold min-w-[200px]"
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

                    <button
                      type="button"
                      onClick={() => setSavedOnly((v) => !v)}
                      aria-pressed={savedOnly}
                      className="hc-border min-h-[44px] px-4 py-2 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                      style={{
                        backgroundColor: savedOnly ? 'var(--accent)' : 'var(--surface)',
                        color: savedOnly ? 'var(--accent-ink)' : 'var(--ink)',
                        borderColor: savedOnly ? 'var(--accent)' : 'var(--border-strong)',
                      }}
                    >
                      <Bookmark className="w-4 h-4 shrink-0" fill={savedOnly ? 'currentColor' : 'none'} />
                      <span>
                        {t.savedFilterBtn} ({bookmarkedIds.length})
                      </span>
                    </button>

                    {!savedOnly && category === 'state' && (
                      <>
                        <select
                          id="state-selector"
                          aria-label={t.stateSelectorLabel}
                          value={selectedState}
                          onChange={(e) => setSelectedState(e.target.value)}
                          className="hc-border min-h-[44px] px-3.5 py-2 rounded-xl border text-sm font-semibold min-w-[210px]"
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
                            className="hc-border min-h-[44px] px-3.5 py-2 rounded-xl border text-sm font-semibold whitespace-nowrap cursor-pointer"
                            style={{
                              backgroundColor: 'var(--surface-subtle)',
                              color: 'var(--ink)',
                              borderColor: 'var(--border)',
                            }}
                          >
                            {t.backToStates}
                          </button>
                        )}
                      </>
                    )}
                  </div>

                  {/* Live region announcing result count to screen readers */}
                  <p
                    aria-live="polite"
                    aria-atomic="true"
                    className="text-sm font-medium tabular-nums"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {!(category === 'state' && !savedOnly && !selectedState && !searchQuery.trim())
                      ? `${filteredPortals.length} ${t.resultsCountLabel}`
                      : ''}
                  </p>
                </div>
              </div>

              {/* State / UT Directory Picker (opens ONLY when State Portals tab is active & none selected yet) */}
              {!savedOnly && category === 'state' && !selectedState && !searchQuery.trim() ? (
                <div
                  className="hc-border rounded-2xl border p-6 sm:p-8"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <h2 className="text-2xl font-bold mb-1.5">{t.stateChooseHeading}</h2>
                  <p className="text-base mb-6" style={{ color: 'var(--ink-muted)' }}>
                    {t.stateChooseHint}
                  </p>

                  <h3 className="text-sm font-bold mb-3" style={{ color: 'var(--ink-muted)' }}>
                    {t.statesGroupLabel}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 mb-8">
                    {statesOnly.map((s) => (
                      <button
                        key={s.code}
                        type="button"
                        onClick={() => setSelectedState(s.code)}
                        className="hc-border min-h-[48px] px-4 py-2.5 rounded-xl border text-left text-sm font-semibold cursor-pointer transition-colors hover:bg-[var(--surface-subtle)]"
                        style={{
                          backgroundColor: 'var(--canvas)',
                          color: 'var(--ink)',
                          borderColor: 'var(--border)',
                        }}
                      >
                        {s.name[lang]}
                      </button>
                    ))}
                  </div>

                  <h3 className="text-sm font-bold mb-3" style={{ color: 'var(--ink-muted)' }}>
                    {t.utsGroupLabel}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
                    {utsOnly.map((s) => (
                      <button
                        key={s.code}
                        type="button"
                        onClick={() => setSelectedState(s.code)}
                        className="hc-border min-h-[48px] px-4 py-2.5 rounded-xl border text-left text-sm font-semibold cursor-pointer transition-colors hover:bg-[var(--surface-subtle)]"
                        style={{
                          backgroundColor: 'var(--canvas)',
                          color: 'var(--ink)',
                          borderColor: 'var(--border)',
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
                  <h2 className="text-xl font-bold mb-2">
                    {savedOnly ? t.savedEmptyTitle : t.noResultsTitle}
                  </h2>
                  <p className="text-base mb-5" style={{ color: 'var(--ink-muted)' }}>
                    {savedOnly ? t.savedEmptyDesc : t.noResultsDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setCategory('all');
                      setDisabilityType('all');
                      setSavedOnly(false);
                    }}
                    className="min-h-[48px] px-5 py-2.5 rounded-xl text-base font-semibold cursor-pointer"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    {t.resetFilters}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
                  {filteredPortals.map((portal) => (
                    <PortalCard
                      key={portal.id}
                      portal={portal}
                      lang={lang}
                      t={t}
                      checkedCount={(checkedMap[portal.id] || []).length}
                      isSpeaking={speakingId === portal.id}
                      isBookmarked={bookmarkedIds.includes(portal.id)}
                      onToggleBookmark={() => handleToggleBookmark(portal.id)}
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
        )}

        {/* ==================== SCHEME FINDER (QUIZ) VIEW ==================== */}
        {activeView === 'quiz' && (
          <EligibilityQuiz
            lang={lang}
            t={t}
            checkedMap={checkedMap}
            bookmarkedIds={bookmarkedIds}
            speakingId={speakingId}
            onToggleSpeak={handleToggleSpeak}
            onToggleBookmark={handleToggleBookmark}
            onOpenChecklist={(portal) => setActiveModalPortal(portal)}
            onPrint={handlePrintPortal}
            onSelectState={(code) => setSelectedState(code)}
          />
        )}

        {/* ==================== DOCUMENT TOOLS VIEW ==================== */}
        {activeView === 'tools' && (
          <DocumentTools
            lang={lang}
            t={t}
            speakingId={speakingId}
            onToggleSpeak={handleToggleSpeak}
          />
        )}

        {/* ==================== GUIDES & MY NOTES VIEW ==================== */}
        {activeView === 'guides' && (
          <div className="py-8 sm:py-10">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight mb-1.5">{vc.guidesHeading}</h1>
                <p className="text-base sm:text-lg" style={{ color: 'var(--ink-muted)' }}>
                  {vc.guidesSub}
                </p>
              </div>

              {/* Clean 3-tab switcher — one calm section at a time */}
              <div
                role="tablist"
                aria-label={vc.guidesHeading}
                className="hc-border grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl border mb-6"
                style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
              >
                {([
                  { id: 'guides', label: t.navGuides },
                  { id: 'tracker', label: t.navTracker },
                  { id: 'checklist', label: t.navChecklist },
                ] as const).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={guidesTab === tab.id}
                    onClick={() => setGuidesTab(tab.id)}
                    className="min-h-[46px] px-3 py-2 rounded-xl text-sm font-semibold truncate cursor-pointer transition-colors"
                    style={{
                      backgroundColor: guidesTab === tab.id ? 'var(--surface)' : 'transparent',
                      color: guidesTab === tab.id ? 'var(--ink)' : 'var(--ink-muted)',
                      boxShadow: guidesTab === tab.id ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {guidesTab === 'guides' && (
              <StepByStepGuides
                lang={lang}
                t={t}
                speakingId={speakingId}
                onToggleSpeak={handleToggleSpeak}
                onOpenChecklist={(portal) => setActiveModalPortal(portal)}
              />
            )}

            {guidesTab === 'tracker' && (
              <ApplicationTracker
                lang={lang}
                t={t}
                speakingId={speakingId}
                onToggleSpeak={handleToggleSpeak}
              />
            )}

            {guidesTab === 'checklist' && (
              <section id="checklist" aria-labelledby="checklist-section-heading" className="py-4 sm:py-6">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="max-w-2xl mb-6">
                    <h2 id="checklist-section-heading" className="text-2xl font-bold tracking-tight mb-1.5">
                      {t.checklistSectionTitle}
                    </h2>
                    <p className="text-base" style={{ color: 'var(--ink-muted)' }}>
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
                          className="hc-border w-full min-h-[48px] px-3.5 py-2 rounded-xl border text-base font-semibold"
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
                        <span className="text-sm font-bold tabular-nums mr-1" style={{ color: 'var(--ink)' }}>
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
                          className="hc-border min-h-[42px] px-3.5 py-2 rounded-xl border text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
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
                            className="hc-border min-h-[42px] px-3 py-2 rounded-xl border text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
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
                        className="min-h-[48px] px-5 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2"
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
                        className="hc-border min-h-[48px] px-4 py-2.5 rounded-xl border text-sm font-semibold inline-flex items-center gap-2"
                        style={{
                          backgroundColor: 'var(--surface-subtle)',
                          color: 'var(--ink)',
                          borderColor: 'var(--border)',
                        }}
                      >
                        <Phone className="w-4 h-4 shrink-0" />
                        <span>{inlinePortal.helpline}</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl(inlinePortal, lang, t)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hc-border min-h-[48px] px-4 py-2.5 rounded-xl border text-sm font-semibold inline-flex items-center gap-2"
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
                        className="hc-border min-h-[48px] px-4 py-2.5 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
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
                        className="hc-border min-h-[48px] px-4 py-2.5 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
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
            )}
          </div>
        )}
      </main>

      {/* QUIET, SIMPLE FOOTER */}
      <footer
        className="border-t py-8 mt-8"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-base font-bold mb-1" style={{ fontFamily: 'var(--font-display)' }}>
              {t.brand}
            </p>
            <p className="text-sm leading-relaxed mb-2" style={{ color: 'var(--ink-muted)' }}>
              {t.footerNote}
            </p>
            <p className="text-xs font-medium tabular-nums" style={{ color: 'var(--ink-muted)' }}>
              {t.footerExtraHelplines}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <PWAInstallButton t={t} variant="footer" />
            <button
              type="button"
              onClick={handleDownloadOffline}
              className="hc-border min-h-[44px] px-4 py-2 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              style={{
                backgroundColor: 'var(--surface-subtle)',
                color: 'var(--ink)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{t.saveOffline}</span>
            </button>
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
