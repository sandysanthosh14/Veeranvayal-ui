import { createContext, useContext, useEffect, useState } from 'react';
import { getLang, storeLang } from './index';

const LangContext = createContext({ lang: 'ta', setLang: () => {} });

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(getLang());

  const setLang = (l) => {
    storeLang(l);
    setLangState(l);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'ta' ? 'வீரன் வயல் – நம்ம ஊர் நம்ம பெருமை' : 'Veeran Vayal – Our Village, Our Pride';
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
