import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { Notice, NoticeCategory } from '../types';
import { LightboxItem } from './LightboxModal';
import { SafeImage } from './SafeImage';

interface NoticeFeedProps {
  notices: Notice[];
  accent: 'navy' | 'emerald';
  onOpenLightbox: (item: LightboxItem) => void;
}

const FILTER_OPTIONS: Array<'All' | NoticeCategory> = [
  'All',
  'Urgent Notice',
  'Holiday',
  'Event',
  'Exam',
  'General',
  'Poster/Design',
];

function categoryColorClass(category: NoticeCategory): string {
  switch (category) {
    case 'Urgent Notice':
      return 'text-red-700 font-semibold';
    case 'Holiday':
      return 'text-amber-800 font-semibold';
    case 'Exam':
      return 'text-[#0F2942] font-semibold';
    case 'Event':
      return 'text-[#0D7A5F] font-semibold';
    case 'Poster/Design':
      return 'text-indigo-700 font-semibold';
    default:
      return 'text-slate-700 font-medium';
  }
}

export function NoticeFeed({ notices, accent, onOpenLightbox }: NoticeFeedProps) {
  const [selectedFilter, setSelectedFilter] = useState<'All' | NoticeCategory>('All');

  const filtered =
    selectedFilter === 'All'
      ? notices
      : notices.filter((n) => n.category === selectedFilter);

  const activeBtnClass =
    accent === 'navy'
      ? 'bg-[#0F2942] text-white'
      : 'bg-[#0D7A5F] text-white';

  return (
    <div className="space-y-6">
      {/* Interactive Filter Segmented Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {FILTER_OPTIONS.map((option) => {
          const isActive = selectedFilter === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => setSelectedFilter(option)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? activeBtnClass
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-[#0F2942]'
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-[#F7F9FB] px-6 py-12 text-center">
          <p className="font-display text-lg text-[#0F2942]">
            No announcements in this category
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Switch to &ldquo;All&rdquo; to view all posted notices and updates.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {filtered.map((notice) => {
            const isUrgent =
              notice.category === 'Urgent Notice' || notice.category === 'Holiday';
            return (
              <article
                key={notice.id}
                className={`flex flex-col rounded-xl border overflow-hidden transition-shadow hover:shadow-md ${
                  isUrgent
                    ? 'bg-[#FDFBF4] border-[#D4AF37]/70'
                    : 'bg-white border-slate-200'
                }`}
              >
                {notice.imageUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        src: notice.imageUrl!,
                        title: notice.title,
                        subtitle: `${notice.category} · ${notice.dateTime}`,
                      })
                    }
                    className="relative group block w-full h-52 bg-slate-100 overflow-hidden cursor-pointer text-left"
                    aria-label={`View full image for ${notice.title}`}
                  >
                    <SafeImage
                      src={notice.imageUrl}
                      alt={notice.title}
                      fallbackLabel={notice.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-[#091A2B]/0 group-hover:bg-[#091A2B]/30 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 text-[#0F2942] text-xs font-semibold shadow-sm">
                        <ZoomIn className="h-3.5 w-3.5" />
                        View Full Image
                      </span>
                    </div>
                  </button>
                )}

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    <span className={categoryColorClass(notice.category)}>
                      {notice.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{notice.dateTime}</span>
                    {notice.target === 'both' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>School &amp; Academy</span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold text-[#0F2942] leading-snug">
                    {notice.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1 whitespace-pre-line">
                    {notice.message}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
