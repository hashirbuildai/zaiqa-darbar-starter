import { useMemo, useState } from 'react';
import { MessageCircle, Search, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  getGeneralWhatsAppUrl,
} from '../data/restaurant';
import { DishCard } from './DishCard';

type FilterCategory = 'All' | MenuCategory;

export function MenuView() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!trimmedQuery) return true;
      return (
        item.name.toLowerCase().includes(trimmedQuery) ||
        item.description.toLowerCase().includes(trimmedQuery) ||
        item.category.toLowerCase().includes(trimmedQuery)
      );
    });
  }, [selectedCategory, trimmedQuery]);

  const showGrouped = selectedCategory === 'All' && trimmedQuery === '';

  const categories: FilterCategory[] = ['All', ...MENU_CATEGORIES];

  return (
    <div className="animate-view-enter min-h-[80svh]">
      {/* Page Header */}
      <section className="border-b border-[#2A2621] bg-[#161411]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 md:pt-16 md:pb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium text-[#E3A03B] tracking-wide">
                Zaiqa Darbar · Lahore
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#FAF6EE] leading-tight">
                Complete Menu
              </h1>
              <p className="text-sm sm:text-[15px] text-[#B5AC9D] leading-relaxed">
                Explore all {MENU_ITEMS.length} dishes across {MENU_CATEGORIES.length}{' '}
                categories. Tap Order on WhatsApp on any dish to send a prefilled
                order straight to our kitchen.
              </p>
            </div>

            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start md:self-auto min-h-[44px] px-5 py-2.5 rounded-lg bg-[#231F19] hover:bg-[#E3A03B] text-[#F0B95C] hover:text-[#12110F] border border-[#E3A03B]/35 hover:border-[#E3A03B] text-sm font-medium inline-flex items-center gap-2 transition-[background-color,color,border-color] duration-200 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Custom Group Order</span>
            </a>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section
        aria-label="Menu search and category filters"
        className="border-b border-[#2A2621] bg-[#12110F]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter menu by category"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0"
            >
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3A03B] ${
                      isActive
                        ? 'bg-[#E3A03B] text-[#12110F] font-semibold'
                        : 'bg-[#1A1815] text-[#CFC7B8] hover:text-[#FAF6EE] hover:bg-[#23201B] border border-[#2A2621]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="pointer-events-none h-4 w-4 text-[#9A9285] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes..."
                aria-label="Search menu dishes"
                className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-lg bg-[#1A1815] border border-[#2A2621] focus:border-[#E3A03B] text-sm text-[#F5F0E6] placeholder:text-[#9A9285] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] flex items-center justify-center rounded-md text-[#9A9285] hover:text-[#F5F0E6] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#9A9285] tabular-nums">
            <p>
              Showing {filteredItems.length}{' '}
              {filteredItems.length === 1 ? 'dish' : 'dishes'}
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
              {trimmedQuery ? ` matching “${searchQuery.trim()}”` : ''}
            </p>
            {(selectedCategory !== 'All' || trimmedQuery !== '') && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="text-[#F0B95C] hover:text-[#FAF6EE] transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {filteredItems.length === 0 ? (
          <div className="rounded-xl bg-[#1A1815] border border-[#2A2621] py-16 px-6 text-center space-y-4">
            <h2 className="font-serif text-3xl text-[#FAF6EE]">
              No matching dishes found
            </h2>
            <p className="text-sm text-[#9A9285] max-w-md mx-auto">
              Try searching for a different ingredient or browse all categories to
              discover our full Lahori menu.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="min-h-[44px] px-6 py-2.5 rounded-lg bg-[#E3A03B] hover:bg-[#F0B95C] text-[#12110F] text-sm font-semibold cursor-pointer transition-colors"
            >
              Show All Dishes
            </button>
          </div>
        ) : showGrouped ? (
          <div className="space-y-16">
            {MENU_CATEGORIES.map((category, groupIndex) => {
              const itemsInCategory = MENU_ITEMS.filter(
                (item) => item.category === category
              );
              return (
                <div key={category} className="space-y-6">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#2A2621] pb-3">
                    <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF6EE]">
                      {category}
                    </h2>
                    <span className="text-xs text-[#9A9285] tabular-nums whitespace-nowrap">
                      {itemsInCategory.length} dishes
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {itemsInCategory.map((item, idx) => (
                      <DishCard
                        key={item.id}
                        item={item}
                        priority={groupIndex === 0 && idx < 3}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <DishCard key={item.id} item={item} priority={idx < 3} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
