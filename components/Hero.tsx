'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Icon from './Icon';
import HeroVisual from './HeroVisual';
import { useApp } from './AppProvider';
import { I18N } from '@/lib/i18n';
import { DEALS } from '@/lib/deals';
import { submitSignup, type SignupResult } from '@/lib/submit';

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://texsaathi.com';
const inputCls =
  'w-full rounded-md border border-outline-light bg-ivory-cloth px-4 py-3 font-body text-body-md text-ink placeholder:text-slate-muted focus:border-ink focus:ring-2 focus:ring-electric-teal focus:outline-none';

export default function Hero() {
  const { lang, deals, toggleDeal } = useApp();
  const t = I18N[lang];

  const [name, setName] = useState('');
  const [wa, setWa] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SignupResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [source, setSource] = useState('direct');
  const [ref, setRef] = useState('');

  // Trade-fair / campaign tracking: ?src=tradefair, ?utm_source=..., ?ref=TEX123
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setSource(p.get('src') || p.get('utm_source') || 'direct');
    setRef(p.get('ref') || '');
  }, []);

  const refLink = result ? `${SITE}/?ref=${result.code}` : '';
  const shareText = `I just joined the Texsaathi B2B textile marketplace waitlist. Join with my link: ${refLink}`;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const digits = wa.replace(/\D/g, '');
    if (!name.trim() || digits.length < 10 || deals.length === 0) {
      setError(true);
      return;
    }
    setError(false);
    setLoading(true);
    const r = await submitSignup({ name: name.trim(), whatsapp: digits.slice(-10), deals, lang, source, ref });
    setResult(r);
    setLoading(false);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(refLink);
      setCopied(true);
    } catch {
      /* clipboard unavailable */
    }
  }

  function another() {
    setName('');
    setWa('');
    setResult(null);
    setCopied(false);
  }

  return (
    <section id="hero" className="relative overflow-hidden bg-midnight-indigo py-12 lg:py-20 border-b border-outline">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: headline + 3-field form */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span
              role="status"
              className="inline-flex items-center gap-1.5 rounded-full bg-magenta-silk text-on-magenta-silk px-3.5 py-1 font-label text-label-sm uppercase"
            >
              <Icon name="auto_awesome" className="text-sm" />
              <span>Early Access Open</span>
            </span>
            {source === 'tradefair' && (
              <span className="rounded-full bg-royal-indigo border border-electric-teal text-electric-teal px-3 py-1 font-label text-label-sm uppercase">
                Trade Fair Priority
              </span>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-soft-white text-balance">
              India&apos;s Connected <span className="text-champagne-gold">B2B Textile</span> Network
            </h1>
            <p className="font-body text-body-lg text-slate-mist max-w-prose text-pretty">{t.sub}</p>
          </div>

          <article
            id="hero-form"
            className="bg-surface-card text-ink rounded-xl border border-outline-light shadow-2xl p-6 sm:p-8 flex flex-col gap-5 scroll-mt-24"
          >
            {!result ? (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                {error && (
                  <div role="alert" className="rounded-md bg-error-container text-on-error-container px-4 py-3 font-body text-body-sm">
                    Please enter your name, a 10-digit WhatsApp number, and pick at least one category.
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-ink">{t.name}</span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Rajesh Patel"
                      required
                      className={inputCls}
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-ink">{t.wa}</span>
                    <input
                      value={wa}
                      onChange={(e) => setWa(e.target.value)}
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      placeholder="98765 43210"
                      required
                      className={inputCls}
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-2.5">
                  <span className="font-label text-label-md text-ink">
                    What do you deal in? <span className="text-slate-muted font-normal">(tap all that apply)</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {DEALS.map((d) => {
                      const on = deals.includes(d);
                      return (
                        <button
                          key={d}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggleDeal(d)}
                          className={`rounded-full border px-3.5 py-1.5 font-label text-label-md transition-colors duration-state-change ${
                            on
                              ? 'border-ink bg-ink text-soft-white'
                              : 'border-outline-light bg-ivory-cloth text-ink hover:border-ink'
                          }`}
                        >
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-saffron-gold text-on-saffron-gold px-6 py-3 font-label text-label-lg transition-transform duration-state-change ease-state-change hover:brightness-95 active:scale-95 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-teal"
                  >
                    <span>{loading ? '…' : t.submit}</span>
                    <Icon name="arrow_forward" className="text-lg" />
                  </button>
                  <span className="font-body text-body-sm text-slate-muted">Synced to Google Sheet · Zero spam</span>
                </div>
              </form>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-electric-teal text-on-electric-teal flex items-center justify-center">
                    <Icon name="check" className="text-xl" />
                  </div>
                  <div>
                    <h2 className="font-headline text-title-lg text-ink">You&apos;re on the priority list</h2>
                    <p className="font-body text-body-sm text-slate-muted tabular-nums">
                      {result.position ? `Queue #${result.position} · ` : ''}Invite 3 businesses to jump ahead
                    </p>
                  </div>
                </div>

                <div className="rounded-md bg-ivory-cloth border border-outline-light p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <code className="font-body text-body-sm text-ink break-all">{refLink}</code>
                  <button
                    type="button"
                    onClick={copy}
                    className="inline-flex items-center gap-1.5 rounded-md bg-ink text-soft-white px-4 py-2 font-label text-label-md shrink-0"
                  >
                    <Icon name="content_copy" className="text-base" />
                    <span>{copied ? 'Copied!' : 'Copy Link'}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-saffron-gold text-on-saffron-gold px-5 py-2.5 font-label text-label-md"
                  >
                    <Icon name="share" className="text-base" />
                    <span>Share on WhatsApp (+3 spots)</span>
                  </a>
                  <button type="button" onClick={another} className="font-label text-label-md text-slate-muted underline hover:text-ink">
                    Add another business
                  </button>
                </div>
              </div>
            )}
          </article>

          <div className="flex flex-wrap items-center gap-6 pt-1">
            <div className="flex items-center gap-2">
              <span role="status" aria-label="Waitlist active" className="inline-block w-2.5 h-2.5 rounded-full bg-electric-teal" />
              <span className="font-body text-body-sm text-soft-white tabular-nums">500+ businesses joined · Launching soon</span>
            </div>
            <span className="font-body text-body-sm text-slate-mist">Surat · Tiruppur · Ludhiana · Mumbai · Ichalkaranji</span>
          </div>
        </div>

        {/* Right: real-time 3D weave + interlocking rings */}
        <div className="lg:col-span-5">
          <div className="rounded-xl bg-royal-indigo border border-outline p-3 shadow-2xl">
            <div className="rounded-lg overflow-hidden bg-midnight-indigo">
              <HeroVisual className="h-80 lg:h-[26rem]" />
              <div className="p-5 bg-midnight-indigo border-t border-outline flex items-center justify-between gap-4">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-sm text-electric-teal uppercase">FOUNDING BATCH</span>
                  <span className="font-headline text-title-lg text-soft-white">Free Verified Badge</span>
                </div>
                <span className="rounded-full bg-royal-indigo border border-outline px-3.5 py-1.5 font-label text-label-md text-champagne-gold tabular-nums">
                  0% Launch Fee
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
