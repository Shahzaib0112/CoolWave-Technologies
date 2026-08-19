import { Phone, MessageCircle } from 'lucide-react';
import { companyInfo } from '@/data/content';

export function FloatingButtons() {
  const whatsappUrl = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(
    "Hi CoolWave! I need help with my AC or refrigerator."
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-500/30 transition-all hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]" />
        <MessageCircle className="relative h-7 w-7" strokeWidth={2} />
        <span className="absolute right-16 hidden whitespace-nowrap rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white shadow-lg group-hover:block">
          Chat with us
        </span>
      </a>

      <a
        href={companyInfo.phoneHref}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-sky-500 text-white shadow-lg shadow-sky-500/30 transition-all hover:scale-110"
        aria-label="Call now"
      >
        <Phone className="h-6 w-6" strokeWidth={2} />
        <span className="absolute right-16 hidden whitespace-nowrap rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white shadow-lg group-hover:block">
          Call now
        </span>
      </a>
    </div>
  );
}
