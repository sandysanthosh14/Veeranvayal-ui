import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { X, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useLang } from '../i18n/LangContext';
import { useAuth } from '../context/AuthContext';
import { TOUR_STEPS } from './tourSteps';

// Start the tour from anywhere: window.dispatchEvent(new Event('vv-tour'))
export const startTour = () => window.dispatchEvent(new Event('vv-tour'));

const VOICE_KEY = 'vv_tour_voice';
const DEFAULT_SEL = 'button, a, h1, h2, h3, select, input, summary';

const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();

function isOnScreen(el) {
  if (!el || !el.getClientRects().length) return false;
  const r = el.getBoundingClientRect();
  if (r.width === 0 || r.height === 0) return false;
  // Ignore things pushed off-screen sideways (e.g. the closed mobile drawer)
  return r.right > 0 && r.left < window.innerWidth;
}

function findTarget(finders) {
  for (const f of finders) {
    let els = [...document.querySelectorAll(f.sel || DEFAULT_SEL)];
    if (f.text) els = els.filter((e) => f.text.some((t) => norm(e.textContent).includes(t)));
    els = els.filter(isOnScreen);
    let el = els[f.nth || 0];
    if (!el) continue;
    if (f.closest) el = el.closest(f.closest) || el;
    return el;
  }
  return null;
}

// ---- Voice (browser speech) ----
// Prefers a female Tamil voice (e.g. Microsoft Pallavi in Edge, Google Tamil on Android).
function pickVoice(lang) {
  const synth = window.speechSynthesis;
  if (!synth) return null;
  const want = lang === 'ta' ? 'ta' : 'en';
  const voices = synth.getVoices().filter((v) => v.lang.toLowerCase().startsWith(want));
  const female = /pallavi|female|woman|shruti|kalpana|heera|neerja|zira|aria|jenny|samantha|google/i;
  const male = /valluvar|male|ravi|prabhat|david|mark|guy/i;
  const india = (v) => /in$/i.test(v.lang);
  return (
    voices.find((v) => female.test(v.name) && !male.test(v.name) && india(v)) ||
    voices.find((v) => female.test(v.name) && !male.test(v.name)) ||
    voices.find((v) => !male.test(v.name)) ||
    voices[0] ||
    null
  );
}

// Long text is split into sentences: some browsers stop long speech midway.
function splitSentences(text) {
  return text.match(/[^.!?।]+[.!?।]?/g)?.map((s) => s.trim()).filter(Boolean) || [text];
}

export default function DemoTour() {
  const { lang } = useLang();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [voiceOn, setVoiceOn] = useState(() => localStorage.getItem(VOICE_KEY) !== 'off');
  const [rect, setRect] = useState(null);
  const [noVoice, setNoVoice] = useState(false);
  const targetRef = useRef(null);
  const advanceTimer = useRef(null);
  const speakId = useRef(0);

  const steps = TOUR_STEPS.filter((s) => isAdmin || !s.admin);
  const step = steps[index];
  const indexRef = useRef(0);
  indexRef.current = index;
  const copy = step ? step[lang] || step.ta : null;

  const stopSpeech = () => {
    speakId.current += 1;
    window.speechSynthesis?.cancel();
  };

  const close = useCallback(() => {
    stopSpeech();
    clearTimeout(advanceTimer.current);
    setOpen(false);
    setRect(null);
  }, []);

  // Start
  useEffect(() => {
    const onStart = () => {
      setIndex(0);
      setPlaying(true);
      setOpen(true);
    };
    window.addEventListener('vv-tour', onStart);
    return () => window.removeEventListener('vv-tour', onStart);
  }, []);

  // Load voices (Chrome loads them late)
  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) return undefined;
    synth.getVoices();
    const h = () => synth.getVoices();
    synth.addEventListener?.('voiceschanged', h);
    return () => synth.removeEventListener?.('voiceschanged', h);
  }, []);

  const next = useCallback(() => {
    clearTimeout(advanceTimer.current);
    stopSpeech();
    if (indexRef.current >= steps.length - 1) close();
    else setIndex(indexRef.current + 1);
  }, [steps.length, close]);

  const back = () => {
    clearTimeout(advanceTimer.current);
    stopSpeech();
    setIndex((i) => Math.max(0, i - 1));
  };

  // Go to the step's page and find its target
  useEffect(() => {
    if (!open || !step) return undefined;
    if (pathname !== step.route) {
      navigate(step.route);
      return undefined;
    }
    let tries = 0;
    let cancelled = false;
    targetRef.current = null;
    setRect(null);
    const look = () => {
      if (cancelled) return;
      const el = findTarget(step.find);
      if (el) {
        targetRef.current = el;
        el.scrollIntoView({ block: 'center', behavior: 'smooth' });
        setTimeout(() => !cancelled && setRect(el.getBoundingClientRect()), 450);
      } else if (tries++ < 15) {
        setTimeout(look, 200);
      } else {
        // Not on this screen (e.g. empty list) – show the card in the middle
        setRect(null);
      }
    };
    const t = setTimeout(look, 250);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [open, index, pathname, step, navigate]);

  // Keep the highlight on the target while scrolling / resizing
  useEffect(() => {
    if (!open) return undefined;
    const update = () => {
      if (targetRef.current && targetRef.current.isConnected) {
        setRect(targetRef.current.getBoundingClientRect());
      }
    };
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
    };
  }, [open]);

  // Speak the step, then move on automatically while playing
  useEffect(() => {
    if (!open || !copy) return undefined;
    clearTimeout(advanceTimer.current);
    stopSpeech();
    const id = speakId.current;
    const synth = window.speechSynthesis;
    const autoNext = (ms) => {
      if (playing) advanceTimer.current = setTimeout(next, ms);
    };

    if (!voiceOn || !synth) {
      // Without voice: give enough time to read, ~70ms per letter
      if (playing) autoNext(Math.max(6000, copy.text.length * 70));
      return () => clearTimeout(advanceTimer.current);
    }

    const voice = pickVoice(lang);
    setNoVoice(!voice);
    const parts = splitSentences(`${copy.title}. ${copy.text}`);
    const delay = setTimeout(() => {
      parts.forEach((part, i) => {
        const u = new SpeechSynthesisUtterance(part);
        u.lang = lang === 'ta' ? 'ta-IN' : 'en-IN';
        if (voice) u.voice = voice;
        u.rate = lang === 'ta' ? 0.9 : 0.95;
        u.pitch = 1.1;
        if (i === parts.length - 1) {
          u.onend = () => {
            if (speakId.current === id) autoNext(900);
          };
        }
        synth.speak(u);
      });
    }, 500);
    return () => {
      clearTimeout(delay);
      clearTimeout(advanceTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index, voiceOn, lang, playing]);

  // Stop speech when leaving the page
  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  // Keyboard: Esc closes, arrows move
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') back();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!open || !step) return null;

  const toggleVoice = () => {
    const v = !voiceOn;
    setVoiceOn(v);
    localStorage.setItem(VOICE_KEY, v ? 'on' : 'off');
    if (!v) stopSpeech();
  };

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      clearTimeout(advanceTimer.current);
      stopSpeech();
    } else {
      setPlaying(true);
    }
  };

  // Card position: away from the highlighted item
  const pad = 8;
  const vh = window.innerHeight;
  const vw = window.innerWidth;
  const mobile = vw < 1024;
  const targetLow = rect ? rect.top + rect.height / 2 > vh / 2 : false;
  const cardStyle = {};
  if (!rect) {
    cardStyle.top = '50%';
    cardStyle.transform = 'translateY(-50%)';
  } else if (targetLow) {
    cardStyle.top = mobile ? 12 : Math.max(12, Math.min(rect.top - 12, vh) - 330);
  } else {
    cardStyle.bottom = mobile ? 12 : Math.max(12, vh - rect.bottom - 12 - 330);
  }
  if (!mobile && rect) {
    cardStyle.left = Math.min(Math.max(16, rect.left), vw - 456);
  }

  const last = index === steps.length - 1;
  const progress = ((index + 1) / steps.length) * 100;
  const L = (ta, en) => (lang === 'ta' ? ta : en);

  return (
    <div className="no-print fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label={copy.title}>
      {/* Dark backdrop with a hole around the item */}
      {rect ? (
        <div
          className="fixed rounded-xl border-[3px] border-[#E9B949] pointer-events-none transition-all duration-300"
          style={{
            top: rect.top - pad,
            left: rect.left - pad,
            width: rect.width + pad * 2,
            height: rect.height + pad * 2,
            boxShadow: '0 0 0 9999px rgba(15, 23, 42, 0.62)',
          }}
        />
      ) : (
        <div className="fixed inset-0 bg-slate-900/60" />
      )}

      {/* Step card */}
      <div
        className="fixed left-3 right-3 lg:right-auto lg:w-[440px] bg-white rounded-2xl shadow-2xl p-5 space-y-3"
        style={cardStyle}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="text-xs font-bold tracking-wider text-gray-500 uppercase pt-1">
            {L(`படி ${index + 1} / ${steps.length}`, `Step ${index + 1} of ${steps.length}`)} ·{' '}
            {L('டெமோ', 'Demo')}
          </div>
          <button
            type="button"
            onClick={close}
            aria-label={L('மூடு', 'Close')}
            className="w-9 h-9 -mt-1 -mr-1 rounded-lg text-gray-500 hover:bg-gray-100 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <h2 className="text-xl font-bold text-[#14532D] leading-snug">{copy.title}</h2>
        <p className="text-base text-gray-700 leading-relaxed max-h-[38vh] overflow-y-auto">{copy.text}</p>

        {voiceOn && noVoice && (
          <p className="text-xs text-amber-700 bg-amber-50 rounded-lg px-2 py-1">
            {L(
              'இந்த உலாவியில் தமிழ் குரல் இல்லை. Edge அல்லது Android Chrome-ல் திறந்தால் பெண் குரலில் பேசும்.',
              'No voice found in this browser. Open in Edge or Android Chrome for a female voice.'
            )}
          </p>
        )}

        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-[#14532D] transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="grid grid-cols-4 gap-2 pt-1">
          <button
            type="button"
            onClick={back}
            disabled={index === 0}
            className="min-h-[46px] rounded-xl border-2 border-[#14532D]/40 text-[#14532D] font-bold disabled:opacity-40 cursor-pointer disabled:cursor-default text-sm"
          >
            {L('பின்', 'Back')}
          </button>
          <button
            type="button"
            onClick={togglePlay}
            className="min-h-[46px] rounded-xl border-2 border-[#14532D] text-[#14532D] font-bold flex items-center justify-center gap-1 cursor-pointer text-sm"
          >
            {playing ? <Pause className="w-4 h-4 shrink-0" /> : <Play className="w-4 h-4 shrink-0" />}
            {playing ? L('நிறுத்து', 'Pause') : L('தொடர்', 'Play')}
          </button>
          <button
            type="button"
            onClick={toggleVoice}
            className="min-h-[46px] rounded-xl border-2 border-[#14532D] text-[#14532D] font-bold flex items-center justify-center gap-1 cursor-pointer text-sm"
          >
            {voiceOn ? <Volume2 className="w-4 h-4 shrink-0" /> : <VolumeX className="w-4 h-4 shrink-0 text-red-600" />}
            {voiceOn ? L('குரல்', 'Voice') : L('அமைதி', 'Muted')}
          </button>
          <button
            type="button"
            onClick={next}
            className="min-h-[46px] rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold cursor-pointer text-sm"
          >
            {last ? L('முடி', 'Finish') : L('அடுத்து', 'Next')}
          </button>
        </div>
      </div>
    </div>
  );
}
