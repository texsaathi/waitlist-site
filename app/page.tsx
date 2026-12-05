import AppProvider from '@/components/AppProvider';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import WhyJoin from '@/components/WhyJoin';
import Referral from '@/components/Referral';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import WhatsAppFab from '@/components/WhatsAppFab';

export default function Home() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <WhyJoin />
          <Referral />
          <Faq />
        </main>
        <Footer />
      </div>
      <WhatsAppFab />
    </AppProvider>
  );
}
