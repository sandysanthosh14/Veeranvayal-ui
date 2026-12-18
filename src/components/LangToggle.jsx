import { useLang } from '../i18n/LangContext';

export default function LangToggle({ dark = false, className = '' }) {
  const { lang, setLang } = useLang();
  const base = 'min-h-[36px] px-3 text-sm font-semibold rounded-md transition-colors cursor-pointer';
  const on = dark ? 'bg-white text-[#14532D]' : 'bg-[#14532D] text-white';
  const off = dark ? 'text-white/85 hover:bg-white/15' : 'text-[#14532D] hover:bg-[#DCEFE0]';
  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex p-0.5 gap-0.5 rounded-lg border ${dark ? 'border-white/30' : 'border-[#14532D]/25 bg-white'} ${className}`}
    >
      <button type="button" onClick={() => setLang('ta')} className={`${base} ${lang === 'ta' ? on : off}`}>
        தமிழ்
      </button>
      <button type="button" onClick={() => setLang('en')} className={`${base} ${lang === 'en' ? on : off}`}>
        English
      </button>
    </div>
  );
}
