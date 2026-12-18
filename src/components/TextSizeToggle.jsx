import { useEffect, useState } from 'react';

const KEY = 'vv_fs';
const SIZES = [
  { id: 's', px: 16, label: 'அ' },
  { id: 'm', px: 17, label: 'அ+' },
  { id: 'l', px: 19, label: 'அ++' },
];

function apply(id) {
  const s = SIZES.find((x) => x.id === id) || SIZES[1];
  document.documentElement.style.fontSize = `${s.px}px`;
}

// Apply the saved size as soon as this module loads.
try {
  apply(localStorage.getItem(KEY) || 'm');
} catch {
  // ignore
}

export default function TextSizeToggle({ className = '' }) {
  const [size, setSize] = useState(() => {
    try {
      return localStorage.getItem(KEY) || 'm';
    } catch {
      return 'm';
    }
  });

  useEffect(() => {
    apply(size);
    try {
      localStorage.setItem(KEY, size);
    } catch {
      // ignore
    }
  }, [size]);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="text-sm font-semibold text-[#DCEFE0]">எழுத்து அளவு / Text size</span>
      <div role="group" aria-label="Text size" className="inline-flex p-0.5 gap-0.5 rounded-lg border border-white/30">
        {SIZES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSize(s.id)}
            aria-pressed={size === s.id}
            className={`min-h-[36px] min-w-[40px] px-2 rounded-md font-bold cursor-pointer ${
              size === s.id ? 'bg-white text-[#14532D]' : 'text-white/85 hover:bg-white/15'
            }`}
            style={{ fontSize: `${14 + i * 3}px` }}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
