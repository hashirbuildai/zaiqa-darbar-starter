import { MessageCircle } from 'lucide-react';
import { getGeneralWhatsAppUrl } from '../data/restaurant';

export function FloatingWhatsApp() {
  return (
    <a
      href={getGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order or chat with Zaiqa Darbar on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 min-h-[52px] min-w-[52px] px-4 py-3 rounded-full bg-[#1F8A4C] hover:bg-[#1A7540] text-[#FAF6EE] shadow-lg shadow-black/40 border border-white/10 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3A03B]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
      <span className="text-sm font-medium whitespace-nowrap hidden sm:inline">
        WhatsApp Order
      </span>
    </a>
  );
}
