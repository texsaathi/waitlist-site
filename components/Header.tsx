'use client';

import { useApp } from './AppProvider';
import { I18N, LANGS, type Lang } from '@/lib/i18n';

export default function Header() {
  const { lang, setLang } = useApp();
  return (
    <header className="sticky top-0 z-40 bg-midnight-indigo border-b border-outline">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-teal rounded-md"
        >
          <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <circle cx="14" cy="18" r="9" stroke="#2DD4BF" strokeWidth="2.2" />
            <circle cx="22" cy="18" r="9" stroke="#F5A524" strokeWidth="2.2" />
          </svg>
          <span className="font-headline text-headline-md tracking-tight">
            <span className="text-soft-white">Tex</span>
            <span className="text-saffron-gold">saathi</span>
          </span>
        </a>

        {/* Desktop language switcher */}
        <div
          className="hidden md:flex items-center gap-1 rounded-full bg-royal-indigo border border-outline p-1"
          role="group"
          aria-label="Language selector"
        >
          {LANGS.map((l) => {
            const active = l.code === lang;
            return (
              <button
                key={l.code}
                type="button"
                aria-pressed={active}
                onClick={() => setLang(l.code)}
                className={`rounded-full px-3 py-1 font-label text-label-sm ${
                  active ? 'bg-saffron-gold text-on-saffron-gold' : 'text-soft-white hover:text-champagne-gold'
                }`}
              >
                {l.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile language picker (most ad traffic is on phones) */}
          <select
            aria-label="Language"
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            className="md:hidden rounded-full bg-royal-indigo border border-outline text-soft-white font-label text-label-sm py-1.5 pl-3 pr-8"
          >
            {LANGS.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
          <a
            href="#hero-form"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-saffron-gold text-on-saffron-gold px-6 py-3 font-label text-label-lg transition-transform duration-state-change ease-state-change hover:brightness-95 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-teal"
          >
            <span>{I18N[lang].cta}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
