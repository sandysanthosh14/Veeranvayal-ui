import { t } from './index';

const PROPS = ['placeholder', 'title', 'alt', 'aria-label', 'label', 'subtitle', 'description', 'message', 'confirmLabel', 'cancelLabel', 'saveLabel', 'text'];
const isText = (v) => typeof v === 'string' || typeof v === 'number';

function fixChildren(c) {
  if (typeof c === 'string') {
    const n = t(c);
    return n === c ? c : n;
  }
  if (!Array.isArray(c) || !c.some((x) => typeof x === 'string')) return c;
  const out = [];
  let buf = null;
  let changed = false;
  const flush = () => {
    if (buf !== null) {
      const n = t(buf);
      if (n !== buf) changed = true;
      out.push(n);
      buf = null;
    }
  };
  for (const x of c) {
    if (isText(x)) {
      let v = x;
      if (typeof x === 'string' && x.includes(' || ')) {
        v = t(x);
        changed = true;
      }
      buf = (buf ?? '') + v;
    }
    else {
      flush();
      out.push(x);
    }
  }
  flush();
  return changed ? out : c;
}

export function fixProps(props) {
  if (!props) return props;
  let out = props;
  const c = fixChildren(props.children);
  if (c !== props.children) out = { ...out, children: c };
  for (const k of PROPS) {
    const v = props[k];
    if (typeof v === 'string') {
      const n = t(v);
      if (n !== v) {
        if (out === props) out = { ...props };
        out[k] = n;
      }
    }
  }
  return out;
}
