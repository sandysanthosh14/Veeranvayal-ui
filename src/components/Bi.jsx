import { useLang } from '../i18n/LangContext';
import { t } from '../i18n';

// Shows only the selected language of a "தமிழ் / English" string.
export default function Bi({ text, className = '' }) {
  useLang();
  if (!text) return null;
  return <span className={className}>{t(text)}</span>;
}
