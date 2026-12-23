import { MessageCircle } from 'lucide-react';
import { AppView, RESTAURANT, getGeneralWhatsAppUrl } from '../data/restaurant';

interface NavbarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
}

export function Navbar({ activeView, onNavigate }: NavbarProps) {
  return (
    <>
      <div
        role="status"
        aria-label="Demo plan information"
        className="fixed top-0 inset-x-0 z-50 h-7 bg-[#1E1912] border-b border-[#E3A03B]/25 flex items-center justify-center px-3"
      >
        <p className="text-[11px] font-medium text-[#F0B95C] tracking-wide whitespace-nowrap truncate tabular-nums">
          {RESTAURANT.demoBadge}
        </p>
      </div>

      <header className="sticky top-7 z-40 h-14 md:h-16 bg-[#12110F]/90 backdrop-blur-md border-b border-[#2A2621]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sm:gap-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#F5F0E6] hover:text-[#F0B95C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3A03B]"
          >
            {RESTAURANT.name}
          </button>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-4 sm:gap-7"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-current={activeView === 'home' ? 'page' : undefined}
              className={`relative py-2 min-h-[44px] flex items-center text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3A03B] ${
                activeView === 'home'
                  ? 'text-[#F0B95C]'
                  : 'text-[#B5AC9D] hover:text-[#F5F0E6]'
              }`}
            >
              Home
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-1.5 h-[1.5px] bg-[#E3A03B] transition-transform duration-200 origin-left ${
                  activeView === 'home' ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('menu')}
              aria-current={activeView === 'menu' ? 'page' : undefined}
              className={`relative py-2 min-h-[44px] flex items-center text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3A03B] ${
                activeView === 'menu'
                  ? 'text-[#F0B95C]'
                  : 'text-[#B5AC9D] hover:text-[#F5F0E6]'
              }`}
            >
              Complete Menu
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-1.5 h-[1.5px] bg-[#E3A03B] transition-transform duration-200 origin-left ${
                  activeView === 'menu' ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          </nav>

          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#E3A03B] hover:bg-[#F0B95C] text-[#12110F] text-xs font-semibold transition-[background-color,transform] duration-200 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0B95C]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            Order on WhatsApp
          </a>
        </div>
      </header>
    </>
  );
}
