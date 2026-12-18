const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

import { getLang } from '../i18n';

const MONTHS_TA = ['ஜன', 'பிப்', 'மார்', 'ஏப்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆக', 'செப்', 'அக்', 'நவ', 'டிச'];

export function formatMoney(amount) {
  const num = Math.round(Number(amount) || 0);
  if (num < 0) {
    return `−₹${inrFormatter.format(Math.abs(num))}`;
  }
  return `₹${inrFormatter.format(num)}`;
}

export function formatSignedMoney(amount, type) {
  const num = Math.abs(Math.round(Number(amount) || 0));
  if (type === 'income') {
    return `+ ₹${inrFormatter.format(num)}`;
  }
  return `− ₹${inrFormatter.format(num)}`;
}

export function formatDate(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const [y, m, d] = parts;
  const monthIdx = Number(m) - 1;
  const dayNum = Number(d);
  if (monthIdx < 0 || monthIdx > 11 || !dayNum) return dateStr;
  return `${dayNum} ${(getLang() === 'ta' ? MONTHS_TA : MONTHS_SHORT)[monthIdx]} ${y}`;
}

export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysISO(baseDate, days) {
  const d = new Date(baseDate.getTime());
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
