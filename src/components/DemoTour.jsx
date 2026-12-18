import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
    if (f.text) {
      els = els.filter((e) => f.text.some((t) => norm(e.textContent).includes(t)));
      // Keep the smallest (innermost) matches, not the whole page around them
      els = els.filter((e) => !els.some((o) => o !== e && e.contains(o)));
    }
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

// Close a form / menu that the tour opened.
function closeOpened(opened) {
  if (!opened?.close) return;
  const el = findTarget(opened.close);
  if (el) el.click();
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
  const [expanded, setExpanded] = useState(false);
  const [cardTop, setCardTop] = useState(false);
  const [cardH, setCardH] = useState(260);
  const cardRef = useRef(null);
  const targetRef = useRef(null);
  const advanceTimer = useRef(null);
  const openedRef = useRef(null);
  const speakId = useRef(0);

  const steps = useMemo(
    () => TOUR_STEPS.map((s, i) => ({ ...s, audio: i })).filter((s) => isAdmin || !s.admin),
    [isAdmin]
  );
  const step = steps[index];
  const indexRef = useRef(0);
  indexRef.current = index;
  const copy = step ? step[lang] || step.ta : null;

  const audioRef = useRef(null);
  const stopSpeech = () => {
    speakId.current += 1;
    window.speechSynthesis?.cancel();
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
    }
  };

  const close = useCallback(() => {
    stopSpeech();
    closeOpened(openedRef.current);
    openedRef.current = null;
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
    // Leaving a form / menu group: close it first
    const group = step.group || null;
    let wait = 250;
    if (openedRef.current && openedRef.current.group !== group) {
      closeOpened(openedRef.current);
      openedRef.current = null;
      wait = 450;
    }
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
      let el = findTarget(step.find);
      // Not visible yet? Open its form / menu (e.g. press "Add Income")
      if (!el && step.open && !openedRef.current) {
        const opener = findTarget(step.open);
        if (opener) {
          opener.click();
          openedRef.current = { group, close: step.close };
          setTimeout(look, 450);
          return;
        }
      }
      if (el) {
        targetRef.current = el;
        // Bring the item near the top so the card (below) never hides it
        let fixed = false;
        for (let n = el; n && n !== document.body; n = n.parentElement) {
          const pos = getComputedStyle(n).position;
          if (pos === 'fixed' || pos === 'sticky') {
            fixed = true;
            break;
          }
        }
        // Card goes at the bottom, except when the item itself sits low on a
        // fixed bar (bottom menu, form Save button) – then the card goes on top.
        const r0 = el.getBoundingClientRect();
        setCardTop(fixed && r0.top + r0.height / 2 > window.innerHeight * 0.55);
        if (fixed) {
          // Inside a form or menu: scroll that box so the item is on top
          el.scrollIntoView({ block: 'start', behavior: 'smooth' });
        } else {
          const top = el.getBoundingClientRect().top + window.scrollY - (window.innerWidth < 1024 ? 120 : 100);
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
        setTimeout(() => !cancelled && setRect(el.getBoundingClientRect()), 700);
        // Menus slide in: measure again once the animation is over
        setTimeout(() => !cancelled && setRect(el.getBoundingClientRect()), 1200);
      } else if (tries++ < 15) {
        setTimeout(look, 200);
      } else {
        // Not on this screen (e.g. empty list) – show the card in the middle
        setRect(null);
      }
    };
    const t = setTimeout(look, wait);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [open, index, pathname, step, navigate]);

  // Extra space at the page bottom while the tour runs, so even the last
  // button on a page can scroll up above the card
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.paddingBottom = '60vh';
    return () => {
      document.body.style.paddingBottom = '';
    };
  }, [open]);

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

    if (!voiceOn) {
      // Without voice: give enough time to read, ~70ms per letter
      if (playing) autoNext(Math.max(6000, copy.text.length * 70));
      return () => clearTimeout(advanceTimer.current);
    }

    // 1) Recorded female voice (Tamil: Pallavi, English: Neerja) – plays at once
    const src = `${import.meta.env.BASE_URL}tour/${lang}/${step.audio}.mp3`;
    const audio = audioRef.current || new Audio();
    audioRef.current = audio;
    audio.src = src;
    audio.onended = () => {
      if (speakId.current === id) autoNext(700);
    };
    audio.onerror = () => {
      if (speakId.current === id) browserSpeak();
    };
    setNoVoice(false);
    audio.play().catch(() => {
      // Autoplay blocked or file missing: fall back to the browser voice
      if (speakId.current === id) browserSpeak();
    });

    // Load the next step's audio in advance so it starts without delay
    const nextStep = steps[index + 1];
    if (nextStep) {
      const pre = new Audio();
      pre.preload = 'auto';
      pre.src = `${import.meta.env.BASE_URL}tour/${lang}/${nextStep.audio}.mp3`;
    }

    let delay;
    function browserSpeak() {
      if (!synth) {
        autoNext(Math.max(6000, copy.text.length * 70));
        return;
      }
    const voice = pickVoice(lang);
    setNoVoice(!voice);
    const parts = splitSentences(`${copy.title}. ${copy.text}`);
    delay = setTimeout(() => {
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
    }, 100);
    }
    return () => {
      clearTimeout(delay);
      clearTimeout(advanceTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index, voiceOn, lang, playing]);

  useEffect(() => setExpanded(false), [index]);

  useEffect(() => {
    if (!open || !cardRef.current || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(() => setCardH(cardRef.current?.offsetHeight || 260));
    ro.observe(cardRef.current);
    return () => ro.disconnect();
  }, [open]);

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
  const targetLow = rect ? cardTop : false;
  const cardStyle = {};
  let trimBottom = mobile && !targetLow;
  let trimTop = mobile && targetLow;
  if (!rect) {
    cardStyle.top = '50%';
    cardStyle.transform = 'translateY(-50%)';
  } else if (mobile) {
    if (targetLow) cardStyle.top = 8;
    else cardStyle.bottom = 8;
  } else {
    // Desktop: below the item, else above it, else beside it
    const W = 456;
    const gap = 16;
    const alignLeft = Math.min(Math.max(16, rect.left), vw - W);
    if (rect.bottom + gap + cardH <= vh - 8) {
      cardStyle.top = rect.bottom + gap;
      cardStyle.left = alignLeft;
    } else if (rect.top - gap - cardH >= 8) {
      cardStyle.top = rect.top - gap - cardH;
      cardStyle.left = alignLeft;
    } else if (rect.right + gap + W <= vw || rect.left - gap - W >= 0) {
      cardStyle.top = Math.min(Math.max(8, rect.top), vh - cardH - 8);
      cardStyle.left = rect.right + gap + W <= vw ? rect.right + gap : rect.left - gap - W;
    } else {
      // No room anywhere: card at the bottom, highlight only the visible top part
      cardStyle.bottom = 8;
      cardStyle.left = alignLeft;
      trimBottom = true;
    }
  }

  // Highlight box, trimmed so the card never sits on top of it
  let box = null;
  if (rect) {
    let top = rect.top - pad;
    let bottom = rect.bottom + pad;
    if (trimTop) top = Math.max(top, cardH + 16);
    if (trimBottom) bottom = Math.min(bottom, vh - cardH - 16);
    if (bottom - top < 24) bottom = top + 24;
    box = { top, left: rect.left - pad, width: rect.width + pad * 2, height: bottom - top };
  }

  const last = index === steps.length - 1;
  const progress = ((index + 1) / steps.length) * 100;
  const L = (ta, en) => (lang === 'ta' ? ta : en);

  return (
    <div className="no-print fixed inset-0 z-[70]" data-tour-card role="dialog" aria-modal="true" aria-label={copy.title}>
      {/* Dark backdrop with a hole around the item */}
      {box ? (
        <div
          className="fixed rounded-xl border-[3px] border-[#E9B949] pointer-events-none transition-all duration-300"
          style={{ ...box, boxShadow: '0 0 0 9999px rgba(15, 23, 42, 0.55)' }}
        />
      ) : (
        <div className="fixed inset-0 bg-slate-900/60" />
      )}

      {/* Step card */}
      <div
        ref={cardRef}
        className="fixed left-2 right-2 sm:left-3 sm:right-3 lg:right-auto lg:w-[440px] bg-white rounded-2xl shadow-2xl p-3 sm:p-5 space-y-2 sm:space-y-3 border-2 border-[#E9B949]"
        style={cardStyle}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="text-xs font-bold tracking-wide text-gray-500 pt-1">
            {L(`படி ${index + 1} • மொத்தம் ${steps.length}`, `Step ${index + 1} of ${steps.length}`)}
          </div>
          <button
            type="button"
            onClick={close}
            aria-label={L('மூடு', 'Close')}
            className="w-8 h-8 -mt-1 -mr-1 rounded-lg text-gray-500 hover:bg-gray-100 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <h2 className="text-base sm:text-xl font-bold text-[#14532D] leading-snug -mt-1">{copy.title}</h2>
        <div>
          <p
            className={`text-sm sm:text-base text-gray-700 leading-relaxed ${
              expanded ? 'max-h-[30vh] overflow-y-auto pr-1' : 'line-clamp-3 lg:line-clamp-none'
            }`}
          >
            {copy.text}
          </p>
          {!expanded && (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="lg:hidden text-sm font-bold text-[#14532D] underline cursor-pointer"
            >
              {L('மேலும் படிக்க', 'Read more')}
            </button>
          )}
        </div>

        {voiceOn && noVoice && index === 0 && (
          <p className="text-xs text-amber-700 bg-amber-50 rounded-lg px-2 py-1 leading-snug">
            {L(
              'இந்த உலாவியில் தமிழ் குரல் இல்லை – Android Chrome அல்லது Edge-ல் பேசும்.',
              'No voice found in this browser. Open in Edge or Android Chrome for a female voice.'
            )}
          </p>
        )}

        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-[#14532D] transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={back}
            disabled={index === 0}
            className="min-h-[40px] sm:min-h-[46px] rounded-xl border-2 border-[#14532D]/40 text-[#14532D] font-bold disabled:opacity-40 cursor-pointer disabled:cursor-default text-sm"
          >
            {L('பின்', 'Back')}
          </button>
          <button
            type="button"
            onClick={togglePlay}
            className="min-h-[40px] sm:min-h-[46px] rounded-xl border-2 border-[#14532D] text-[#14532D] font-bold flex items-center justify-center gap-1 cursor-pointer text-sm"
          >
            {playing ? <Pause className="hidden sm:block w-4 h-4 shrink-0" /> : <Play className="hidden sm:block w-4 h-4 shrink-0" />}
            {playing ? L('நிறுத்து', 'Pause') : L('தொடர்', 'Play')}
          </button>
          <button
            type="button"
            onClick={toggleVoice}
            className="min-h-[40px] sm:min-h-[46px] rounded-xl border-2 border-[#14532D] text-[#14532D] font-bold flex items-center justify-center gap-1 cursor-pointer text-sm"
          >
            {voiceOn ? <Volume2 className="hidden sm:block w-4 h-4 shrink-0" /> : <VolumeX className="hidden sm:block w-4 h-4 shrink-0 text-red-600" />}
            {voiceOn ? L('குரல்', 'Voice') : L('அமைதி', 'Muted')}
          </button>
          <button
            type="button"
            onClick={next}
            className="min-h-[40px] sm:min-h-[46px] rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold cursor-pointer text-sm"
          >
            {last ? L('முடி', 'Finish') : L('அடுத்து', 'Next')}
          </button>
        </div>
      </div>
    </div>
  );
}
