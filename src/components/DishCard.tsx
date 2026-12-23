import { MessageCircle } from 'lucide-react';
import { MenuItem, formatRs, getDishWhatsAppUrl } from '../data/restaurant';
import { DishImage } from './DishImage';

interface DishCardProps {
  item: MenuItem;
  priority?: boolean;
}

export function DishCard({ item, priority = false }: DishCardProps) {
  const metadataParts = [item.category, item.servingNote, item.spiceLevel].filter(
    Boolean
  ) as string[];

  return (
    <article className="group flex flex-col h-full rounded-xl bg-[#1A1815] border border-[#2A2621] overflow-hidden transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#3A342D] hover:bg-[#1E1B17]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#211E1A]">
        <DishImage
          src={item.image}
          alt={item.imageAlt}
          loading={priority ? 'eager' : 'lazy'}
          fallbackLabel={item.name}
          className="h-full w-full"
          imgClassName="group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-col flex-1 p-5 gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#9A9285]">
            {metadataParts.map((part, index) => (
              <span key={part} className="inline-flex items-center gap-2">
                {index > 0 && <span aria-hidden="true">·</span>}
                <span>{part}</span>
              </span>
            ))}
          </div>

          <div className="flex items-start justify-between gap-3">
            <h3 className="font-serif text-[22px] font-semibold leading-snug text-[#F5F0E6]">
              {item.name}
            </h3>
            <span className="font-sans text-[15px] font-semibold text-[#F0B95C] tabular-nums whitespace-nowrap shrink-0 pt-1">
              {formatRs(item.price)}
            </span>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[#B5AC9D] flex-1">
          {item.description}
        </p>

        <div className="pt-3 mt-auto border-t border-[#2A2621]">
          <a
            href={getDishWhatsAppUrl(item)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${item.name} for ${formatRs(item.price)} on WhatsApp`}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-[#231F19] hover:bg-[#E3A03B] text-[#F0B95C] hover:text-[#12110F] border border-[#E3A03B]/35 hover:border-[#E3A03B] inline-flex items-center justify-center gap-2 text-sm font-medium transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3A03B]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
