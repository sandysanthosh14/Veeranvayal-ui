// Tiny language helper. UI strings are written as "தமிழ் / English"
// (or "தமிழ் || English" for long text). Only the chosen language is shown.
const KEY = 'vv_lang';
const TAMIL = /[஀-௿]/;
const STOP = '():•\n';

let current = 'ta';
try {
  const saved = localStorage.getItem(KEY);
  if (saved === 'ta' || saved === 'en') current = saved;
} catch {
  // ignore
}

export const getLang = () => current;
export function storeLang(lang) {
  current = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // ignore
  }
}

function pick(str, lang) {
  if (str.includes(' || ')) {
    const i = str.indexOf(' || ');
    return lang === 'ta' ? str.slice(0, i) : str.slice(i + 4);
  }
  if (str.includes(' • ')) {
    const parts = str.split(' • ');
    const hasTa = parts.some((x) => TAMIL.test(x));
    const hasEn = parts.some((x) => !TAMIL.test(x));
    if (hasTa && hasEn) {
      const keep = parts.filter((x) => (lang === 'ta') === TAMIL.test(x));
      return keep.map((x) => pick(x, lang)).join(' • ');
    }
  }
  if (!str.includes(' / ')) return str;

  const re = / \/ (?![஀-௿])/g;
  let res = '';
  let pos = 0;
  let m;
  while ((m = re.exec(str))) {
    const sl = m.index;
    let ls = sl;
    while (ls > pos && !STOP.includes(str[ls - 1])) ls--;
    const left = str.slice(ls, sl);
    if (!TAMIL.test(left)) continue;
    let end = sl + 3;
    while (end < str.length) {
      const ch = str[end];
      if (ch === ':') {
        end++;
        break;
      }
      if (STOP.includes(ch) || TAMIL.test(ch)) break;
      end++;
    }
    const en = str.slice(sl + 3, end);
    const tail = en.match(/[:\s]*$/)[0];
    res += str.slice(pos, ls) + (lang === 'ta' ? left + tail : en);
    pos = end;
    re.lastIndex = end;
  }
  return res + str.slice(pos);
}

export function t(str) {
  return typeof str === 'string' ? pick(str, current) : str;
}
