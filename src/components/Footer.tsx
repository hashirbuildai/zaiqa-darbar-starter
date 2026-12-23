import { MapPin, Clock, Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { AppView, RESTAURANT, getGeneralWhatsAppUrl } from '../data/restaurant';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0E0D0B] border-t border-[#2A2621] pb-24 sm:pb-12 pt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-[#2A2621]">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-serif text-3xl font-semibold text-[#F5F0E6] hover:text-[#F0B95C] transition-colors cursor-pointer text-left"
            >
              {RESTAURANT.fullName}
            </button>
            <p className="mt-3 text-sm text-[#9A9285] leading-relaxed max-w-xs">
              Heirloom Lahori recipes prepared over seasoned iron karahis and live charcoal in the heart of Gulberg III.
            </p>
          </div>

          <div className="space-y-3 text-sm text-[#B5AC9D]">
            <h3 className="font-sans text-xs font-semibold text-[#E3A03B] tracking-wide mb-4">
              Visit & Hours
            </h3>
            <p className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-[#E3A03B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{RESTAURANT.address}</span>
            </p>
            <p className="flex items-start gap-2.5 tabular-nums">
              <Clock className="h-4 w-4 text-[#E3A03B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{RESTAURANT.hours}</span>
            </p>
            <p className="flex items-center gap-2.5 tabular-nums">
              <Phone className="h-4 w-4 text-[#E3A03B] shrink-0" aria-hidden="true" />
              <a
                href={`tel:${RESTAURANT.phoneDisplay.replace(/\s+/g, '')}`}
                className="hover:text-[#F5F0E6] transition-colors"
              >
                {RESTAURANT.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="flex flex-col items-start gap-3">
            <h3 className="font-sans text-xs font-semibold text-[#E3A03B] tracking-wide mb-1">
              Quick Navigation
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-sm text-[#B5AC9D] hover:text-[#F5F0E6] transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="text-sm text-[#B5AC9D] hover:text-[#F5F0E6] transition-colors cursor-pointer"
            >
              Complete Menu
            </button>
            <a
              href={RESTAURANT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-[#B5AC9D] hover:text-[#F5F0E6] transition-colors"
            >
              Google Maps Directions
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#F0B95C] hover:text-[#FAF6EE] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Order via WhatsApp
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#9A9285]">
          <p>© {new Date().getFullYear()} {RESTAURANT.fullName}, {RESTAURANT.city}.</p>
          <p className="tabular-nums">{RESTAURANT.demoBadge}</p>
        </div>
      </div>
    </footer>
  );
}
