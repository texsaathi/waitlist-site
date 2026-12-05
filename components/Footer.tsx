export default function Footer() {
  return (
    <footer className="bg-midnight-indigo text-slate-mist pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-headline text-title-lg">
            <span className="text-soft-white">Tex</span>
            <span className="text-saffron-gold">saathi</span>
          </span>
          <span className="font-body text-body-sm text-slate-mist">· texsaathi.com · texsaathi.in</span>
        </div>
        <div className="flex flex-wrap items-center gap-6 font-body text-body-sm">
          <a href="#faq" className="hover:text-soft-white">Privacy Policy</a>
          <a href="#faq" className="hover:text-soft-white">Terms</a>
          <a href="mailto:hello@texsaathi.com" className="text-electric-teal hover:text-champagne-gold">hello@texsaathi.com</a>
        </div>
      </div>
    </footer>
  );
}
