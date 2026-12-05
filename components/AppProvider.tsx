'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { Lang } from '@/lib/i18n';

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  deals: string[];
  toggleDeal: (d: string) => void;
  selectDeal: (d: string) => void;
};

const AppContext = createContext<Ctx | null>(null);

export function useApp() {
  const c = useContext(AppContext);
  if (!c) throw new Error('useApp must be used inside <AppProvider>');
  return c;
}

export default function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');
  const [deals, setDeals] = useState<string[]>(['Fabrics']);

  const toggleDeal = useCallback(
    (d: string) => setDeals((cur) => (cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d])),
    []
  );
  const selectDeal = useCallback((d: string) => setDeals((cur) => (cur.includes(d) ? cur : [...cur, d])), []);

  const value = useMemo(() => ({ lang, setLang, deals, toggleDeal, selectDeal }), [lang, deals, toggleDeal, selectDeal]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
