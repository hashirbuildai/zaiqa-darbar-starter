import {
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  AppView,
  MENU_ITEMS,
  RESTAURANT,
  getGeneralWhatsAppUrl,
} from '../data/restaurant';
import { DishCard } from './DishCard';
import { DishImage } from './DishImage';

interface HomeViewProps {
  onNavigate: (view: AppView) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  const featuredDishes = MENU_ITEMS.filter((item) => item.featured);

  return (
    <div className="animate-view-enter">
      {/* Hero Section */}
      <section className="relative min-h-[78svh] md:min-h-[82svh] flex items-end overflow-hidden bg-[#12110F]">
        <div className="absolute inset-0">
          <DishImage
            src={RESTAURANT.heroImage}
            alt="Royal Pakistani feast served at Zaiqa Darbar Restaurant Lahore"
            loading="eager"
            fallbackLabel={RESTAURANT.fullName}
            className="h-full w-full"
            imgClassName="scale-[1.01]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#12110F] via-[#12110F]/65 to-[#12110F]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#12110F]/85 via-[#12110F]/35 to-transparent"
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-14 md:pb-20">
          <div className="max-w-2xl space-y-5">
            <p className="animate-fade-up text-xs sm:text-sm font-medium text-[#F0B95C] tracking-wide">
              Gulberg III, Lahore
              <span className="mx-2 text-[#9A9285]" aria-hidden="true">
                ·
              </span>
              Traditional Pakistani Kitchen
            </p>

            <h1 className="animate-fade-up-delay-1 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FAF6EE] leading-[1.08] tracking-tight">
              Timeless Lahori flavours, forged over live charcoal and iron.
            </h1>

            <p className="animate-fade-up-delay-2 text-base sm:text-lg text-[#CFC7B8] leading-relaxed max-w-xl">
              From hand-cut mutton karahi and smoky seekh kababs to saffron dum
              biryani, every plate at Zaiqa Darbar is prepared fresh to order for
              dine-in, takeaway, and direct WhatsApp ordering.
            </p>

            <div className="animate-fade-up-delay-2 pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="min-h-[48px] px-7 py-3 rounded-lg bg-[#E3A03B] hover:bg-[#F0B95C] text-[#12110F] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-[background-color,transform] duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0B95C]"
              >
                <span>View Complete Menu</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-7 py-3 rounded-lg bg-[#1A1815]/85 hover:bg-[#23201B] text-[#FAF6EE] border border-[#F5F0E6]/20 hover:border-[#E3A03B]/50 text-sm font-medium inline-flex items-center justify-center gap-2 backdrop-blur-sm transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3A03B]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#F0B95C]" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Key Details Strip */}
      <section
        aria-label="Restaurant quick information"
        className="border-y border-[#2A2621] bg-[#161411]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8 text-sm">
          <div className="flex items-center gap-3 text-[#CFC7B8]">
            <MapPin className="h-4 w-4 text-[#E3A03B] shrink-0" aria-hidden="true" />
            <span>{RESTAURANT.address}</span>
          </div>
          <div className="flex items-center gap-3 text-[#CFC7B8] tabular-nums">
            <Clock className="h-4 w-4 text-[#E3A03B] shrink-0" aria-hidden="true" />
            <span>{RESTAURANT.hours}</span>
          </div>
          <div className="flex items-center gap-3 text-[#CFC7B8] tabular-nums">
            <Phone className="h-4 w-4 text-[#E3A03B] shrink-0" aria-hidden="true" />
            <a
              href={`tel:${RESTAURANT.phoneDisplay.replace(/\s+/g, '')}`}
              className="hover:text-[#F0B95C] transition-colors"
            >
              {RESTAURANT.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* About Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-stretch">
          <div className="relative min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-[#2A2621] bg-[#1A1815]">
            <DishImage
              src={RESTAURANT.aboutImage}
              alt="Signature Lahori karahi simmering with fresh ginger and spices"
              fallbackLabel="Our Culinary Craft"
              className="h-full w-full lg:h-full"
            />
          </div>

          <div className="flex flex-col justify-center space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#E3A03B] tracking-wide">
                Our Story
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.14] text-[#FAF6EE]">
                A table built on patience, spice, and Lahori hospitality.
              </h2>
            </div>

            <div className="space-y-4 text-[15px] leading-relaxed text-[#B5AC9D] max-w-prose">
              <p>
                Nestled along Main Boulevard in Gulberg III, Zaiqa Darbar honours
                the slow-cooked culinary traditions of old Lahore. Our whole spices
                are dry-roasted and stone-ground each morning before the charcoal
                pits are lit at noon.
              </p>
              <p>
                Whether you are gathering the family around a bubbling mutton
                karahi or ordering warm roghni naan and seekh kababs straight to
                your doorstep, we serve every guest with the warmth of a royal
                darbar.
              </p>
            </div>

            <div className="pt-4 border-t border-[#2A2621] grid grid-cols-3 gap-4 sm:gap-6">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#F0B95C] tabular-nums">
                  6
                </p>
                <p className="mt-1 text-xs text-[#9A9285]">Menu categories</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#F0B95C] tabular-nums">
                  {MENU_ITEMS.length}
                </p>
                <p className="mt-1 text-xs text-[#9A9285]">Freshly made dishes</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#F0B95C] tabular-nums">
                  12h
                </p>
                <p className="mt-1 text-xs text-[#9A9285]">Open daily</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="bg-[#161411] border-y border-[#2A2621] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium text-[#E3A03B] tracking-wide">
                House Favourites
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF6EE] leading-tight">
                Featured Dishes
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="self-start sm:self-auto min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#F0B95C] hover:text-[#FAF6EE] transition-colors cursor-pointer whitespace-nowrap group"
            >
              <span>Browse all {MENU_ITEMS.length} dishes</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredDishes.map((dish, idx) => (
              <DishCard key={dish.id} item={dish} priority={idx < 3} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="min-h-[48px] px-8 py-3 rounded-lg bg-[#E3A03B] hover:bg-[#F0B95C] text-[#12110F] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-[background-color,transform] duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0B95C]"
            >
              <span>Open Complete Menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Visit, Hours, Map & Contact */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-stretch">
          <div className="flex flex-col justify-between space-y-8 rounded-xl bg-[#1A1815] border border-[#2A2621] p-6 sm:p-8 lg:p-10">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#E3A03B] tracking-wide">
                Visit & Contact
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF6EE] leading-tight">
                Find us on Main Boulevard
              </h2>
              <p className="text-sm sm:text-[15px] text-[#B5AC9D] leading-relaxed">
                Dine in with family, pick up hot from the tandoor, or send your
                order straight to our kitchen via WhatsApp.
              </p>
            </div>

            <dl className="space-y-5 border-t border-[#2A2621] pt-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="h-5 w-5 text-[#E3A03B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#9A9285]">Address</dt>
                  <dd className="mt-0.5 text-[15px] text-[#F5F0E6]">
                    {RESTAURANT.address}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="h-5 w-5 text-[#E3A03B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#9A9285]">Opening Hours</dt>
                  <dd className="mt-0.5 text-[15px] text-[#F5F0E6] tabular-nums">
                    {RESTAURANT.hours}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="h-5 w-5 text-[#E3A03B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#9A9285]">
                    Phone & WhatsApp
                  </dt>
                  <dd className="mt-0.5 text-[15px] text-[#F5F0E6] tabular-nums">
                    <a
                      href={`tel:${RESTAURANT.phoneDisplay.replace(/\s+/g, '')}`}
                      className="hover:text-[#F0B95C] transition-colors"
                    >
                      {RESTAURANT.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[48px] px-5 py-3 rounded-lg bg-[#E3A03B] hover:bg-[#F0B95C] text-[#12110F] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-[background-color,transform] duration-200 active:scale-[0.98] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={RESTAURANT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[48px] px-5 py-3 rounded-lg bg-[#23201B] hover:bg-[#2C2822] text-[#F5F0E6] border border-[#3A342D] text-sm font-medium inline-flex items-center justify-center gap-2 transition-[background-color,transform] duration-200 active:scale-[0.98] whitespace-nowrap"
              >
                <span>Open in Maps</span>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#E3A03B]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="relative min-h-[320px] lg:min-h-full rounded-xl overflow-hidden border border-[#2A2621] bg-[#1A1815]">
            <iframe
              title="Zaiqa Darbar Restaurant Location — 12-B Main Boulevard, Gulberg III, Lahore"
              src={RESTAURANT.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[340px] border-0 grayscale-[0.25] contrast-[1.05] opacity-90"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
