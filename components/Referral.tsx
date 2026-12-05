import Icon from './Icon';

const steps = [
  { n: 1, color: 'text-saffron-gold', title: 'Join in 20 seconds', text: 'Name, WhatsApp & product chips.' },
  { n: 2, color: 'text-electric-teal', title: 'Share on WhatsApp', text: 'Send your personal link to 3 contacts.' },
  { n: 3, color: 'text-champagne-gold', title: 'Unlock Founding Perks', text: 'Free verified badge & priority listing.' },
];

export default function Referral() {
  return (
    <section id="referral" className="bg-ivory-cloth text-ink py-16 lg:py-20 border-b border-outline-light">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-4">
          <span className="inline-flex items-center rounded-full bg-magenta-silk text-on-magenta-silk px-3.5 py-1 font-label text-label-sm uppercase">
            REFERRAL REWARDS
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink text-balance">
            Invite 3 Businesses for Priority Access
          </h2>
          <p className="font-body text-body-md text-slate-muted max-w-prose text-pretty">
            Right after you join above, you receive a personal WhatsApp invite link. Every mill, trader, or buyer who joins with your link
            moves your business up the launch queue and unlocks Founding Member perks.
          </p>
          <div className="pt-2">
            <a
              href="#hero-form"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-saffron-gold text-on-saffron-gold px-6 py-3 font-label text-label-lg transition-transform duration-state-change ease-state-change hover:brightness-95 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-teal"
            >
              <span>Get My Invite Link</span>
              <Icon name="arrow_upward" className="text-lg" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 gap-4">
          {steps.map((s) => (
            <div key={s.n} className="rounded-lg bg-surface-card border border-outline-light p-5 flex items-center gap-4 shadow-sm">
              <span className={`w-10 h-10 rounded-full bg-midnight-indigo ${s.color} font-headline text-title-md flex items-center justify-center shrink-0`}>
                {s.n}
              </span>
              <div>
                <h3 className="font-headline text-title-md text-ink">{s.title}</h3>
                <p className="font-body text-body-sm text-slate-muted text-balance">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
