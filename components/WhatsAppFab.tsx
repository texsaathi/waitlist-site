import Icon from './Icon';

export default function WhatsAppFab() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const href = number ? `https://wa.me/${number}?text=${encodeURIComponent('Hi Texsaathi, I have a question.')}` : '#hero-form';
  return (
    <a
      href={href}
      {...(number ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-electric-teal text-on-electric-teal px-5 py-3 shadow-2xl font-label text-label-md hover:brightness-95 transition-transform duration-state-change active:scale-95"
    >
      <Icon name="chat" className="text-xl" />
      <span>WhatsApp</span>
    </a>
  );
}
