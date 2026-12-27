import type { Lang } from '../data/content';

const LANG_BCP47: Record<Lang, string> = {
  en: 'en-IN',
  mr: 'mr-IN',
  hi: 'hi-IN',
};

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(
  text: string,
  lang: Lang,
  onEnd?: () => void
): boolean {
  if (!isSpeechSynthesisSupported()) {
    onEnd?.();
    return false;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const targetLang = LANG_BCP47[lang];
  utterance.lang = targetLang;
  utterance.rate = lang === 'en' ? 0.95 : 0.9;
  utterance.pitch = 1;

  const voices = window.speechSynthesis.getVoices();
  const exactMatch = voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase());
  const prefixMatch = voices.find((v) => v.lang.toLowerCase().startsWith(lang));
  if (exactMatch) {
    utterance.voice = exactMatch;
  } else if (prefixMatch) {
    utterance.voice = prefixMatch;
  }

  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();
  window.speechSynthesis.speak(utterance);
  return true;
}

export interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((ev: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void) | null;
  onerror: ((ev: { error: string }) => void) | null;
  onend: (() => void) | null;
}

export function getSpeechRecognitionCtor(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

export function startVoiceRecognition(
  lang: Lang,
  onTranscript: (text: string) => void,
  onError: () => void,
  onEnd: () => void
): SpeechRecognitionLike | null {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) return null;

  const rec = new Ctor();
  rec.lang = LANG_BCP47[lang];
  rec.interimResults = false;
  rec.maxAlternatives = 1;

  rec.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript?.trim();
    if (transcript) {
      onTranscript(transcript);
    }
  };
  rec.onerror = () => onError();
  rec.onend = () => onEnd();

  try {
    rec.start();
    return rec;
  } catch {
    onError();
    return null;
  }
}
