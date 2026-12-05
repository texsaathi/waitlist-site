const faqs = [
  { q: 'When is Texsaathi launching?', a: 'Early access rolls out in batches starting this quarter. Waitlist members get invited first by WhatsApp.' },
  { q: 'Is joining the waitlist free?', a: 'Yes, 100% free. Founding members also receive a free verified badge and zero launch commission.' },
  { q: 'Who can join Texsaathi?', a: 'Mills, fabric weavers, yarn spinners, wholesalers, garment brands, exporters, and dyeing/job-work units.' },
  { q: 'How does business verification work?', a: 'We verify GST details and active trade references during onboarding so you only deal with real businesses.' },
  { q: 'Is my WhatsApp number kept private?', a: 'Yes. Your waitlist details are never shown publicly and are only used for your launch invite.' },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-midnight-indigo py-16 lg:py-20 border-b border-outline">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="font-label text-label-sm text-electric-teal uppercase">FAQ &amp; ABOUT</span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-soft-white">Quick Answers</h2>
          <div className="rounded-lg bg-royal-indigo border border-outline p-6 flex flex-col gap-2 mt-2">
            <span className="font-label text-label-sm text-champagne-gold uppercase">FOUNDER NOTE</span>
            <p className="font-body text-body-md text-soft-white text-pretty">
              &ldquo;India&apos;s textile hubs still run on scattered phone calls and unverified chats. We&apos;re building Texsaathi so every
              genuine mill, trader, and buyer can discover and trade with confidence.&rdquo;
            </p>
          </div>
        </div>
        <div className="lg:col-span-7 flex flex-col gap-3">
          {faqs.map((f, i) => (
            <details key={f.q} className="rounded-lg bg-royal-indigo border border-outline p-5" open={i === 0}>
              <summary className="font-headline text-title-md text-soft-white cursor-pointer">{f.q}</summary>
              <p className="font-body text-body-md text-slate-mist pt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
