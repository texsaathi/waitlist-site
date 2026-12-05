import Icon from './Icon';
import RoleCard from './RoleCard';

const points = [
  { icon: 'verified_user', color: 'text-saffron-gold', title: 'Verified Profiles:', text: 'GST and mill-checked suppliers and buyers.' },
  { icon: 'bolt', color: 'text-electric-teal', title: 'One-Tap RFQ:', text: 'Request bulk or sample quotes with GSM and MOQ specs.' },
  { icon: 'chat', color: 'text-champagne-gold', title: 'Direct Trade Chat:', text: 'Negotiate directly with zero middleman markup.' },
];

export default function WhyJoin() {
  return (
    <section id="why-join" className="bg-royal-indigo py-16 lg:py-20 border-b border-outline">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="font-label text-label-sm text-electric-teal uppercase">WHY TEXSAATHI</span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-soft-white text-balance">
            Stop Chasing Quotes Across 20 WhatsApp Groups
          </h2>
          <ul className="flex flex-col gap-3 pt-2">
            {points.map((p) => (
              <li key={p.title} className="flex items-start gap-3 font-body text-body-md text-slate-mist">
                <Icon name={p.icon} className={`${p.color} text-xl shrink-0`} />
                <span>
                  <strong className="text-soft-white">{p.title}</strong> {p.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 perspective-stage">
          <RoleCard icon="precision_manufacturing" iconColor="text-saffron-gold" title="Manufacturers & Mills" desc="Showcase looms, capacities & swatches." deal="Fabrics" />
          <RoleCard icon="storefront" iconColor="text-electric-teal" title="Traders & Wholesalers" desc="Move ready stock & grey fabric faster." deal="Yarn & Fibre" />
          <RoleCard icon="checkroom" iconColor="text-champagne-gold" title="Garment Makers & Brands" desc="Source verified fabrics at transparent MOQs." deal="Garments" />
          <RoleCard icon="public" iconColor="text-electric-teal" title="Exporters" desc="Reliable compliant mills for export orders." deal="Home Textiles" />
          <RoleCard icon="palette" iconColor="text-saffron-gold" title="Dyeing, Printing & Job-Work Units" desc="Fill daily processing capacity with verified orders." deal="Dyeing / Job Work" className="sm:col-span-2" />
        </div>
      </div>
    </section>
  );
}
