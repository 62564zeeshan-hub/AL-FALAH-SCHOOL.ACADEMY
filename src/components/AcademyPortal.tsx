import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  GraduationCap,
  MessageCircle,
  ZoomIn,
} from 'lucide-react';
import { AppData } from '../types';
import { CAMPUS_IMAGES } from '../data/initialData';
import { FacultyGrid } from './FacultyGrid';
import { NoticeFeed } from './NoticeFeed';
import { LightboxItem } from './LightboxModal';
import { SafeImage } from './SafeImage';

interface AcademyPortalProps {
  data: AppData;
  onBackHome: () => void;
  onSwitchToSchool: () => void;
  onOpenAdmissions: (defaultPortal: 'School' | 'Academy') => void;
  onOpenLightbox: (item: LightboxItem) => void;
}

type AcademyGalleryFilter = 'All' | 'Academy Books' | 'Academy Students';

export function AcademyPortal({
  data,
  onBackHome,
  onSwitchToSchool,
  onOpenAdmissions,
  onOpenLightbox,
}: AcademyPortalProps) {
  const [galleryFilter, setGalleryFilter] = useState<AcademyGalleryFilter>('All');

  const academyNotices = data.notices.filter(
    (n) => n.target === 'academy' || n.target === 'both'
  );

  const academyGalleryAll = data.gallery.filter(
    (g) => g.category === 'Academy Books' || g.category === 'Academy Students'
  );

  const academyTeachers = data.teachers.filter(
    (t) => t.target === 'academy' || t.target === 'both'
  );

  const academyGallery =
    galleryFilter === 'All'
      ? academyGalleryAll
      : academyGalleryAll.filter((g) => g.category === galleryFilter);

  return (
    <main className="flex-1 bg-white">
      {/* Portal Hero & Academy Timings Banner */}
      <section className="relative bg-[#093A30] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <SafeImage
            src={CAMPUS_IMAGES.academyHero}
            alt="AL-FALAH Academy System study hall"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#082E26] via-[#0A473A]/92 to-[#0F2942]/75" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-sm text-emerald-100 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </button>
            <button
              type="button"
              onClick={onSwitchToSchool}
              className="inline-flex items-center gap-1.5 text-sm text-[#D4AF37] hover:text-white transition-colors cursor-pointer"
            >
              Switch to School Portal
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#D4AF37]">
              <GraduationCap className="h-4 w-4" />
              <span>Evening Coaching · Matric, FSc, ICS &amp; Entry Tests</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.15] [text-wrap:balance]">
              AL-FALAH Academy System
            </h1>
            <p className="text-sm sm:text-base text-emerald-50/90 max-w-2xl leading-relaxed">
              Structured evening shifts, test session schedules, subject fee packages, recommended books, and student merit highlights.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-white">
                <Clock className="h-4 w-4 text-[#D4AF37] shrink-0" />
                <span>
                  <strong className="font-semibold">Academy Timings:</strong>{' '}
                  {data.settings.academyTimings}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onOpenAdmissions('Academy')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#c39f2c] text-[#0F2942] text-sm font-semibold transition-colors cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                Apply / Admission Inquiry
              </button>
              <a
                href="#academy-fees"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium transition-colors"
              >
                Academy Fee Structure
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Updates & Announcements Feed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
              Academy Updates &amp; Test Schedules
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Batch timings, exam announcements, weather advisories, and academy posters.
            </p>
          </div>
          <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
            {academyNotices.length} {academyNotices.length === 1 ? 'Notice' : 'Notices'}
          </span>
        </div>

        <NoticeFeed
          notices={academyNotices}
          accent="emerald"
          onOpenLightbox={onOpenLightbox}
        />
      </section>

      {/* Academy Fee Structure & Programs */}
      <section
        id="academy-fees"
        className="bg-[#F7F9FB] border-y border-slate-200 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
                Academy Fee Structure &amp; Programs
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Separate fee schedule strictly for Evening Academy coaching, test sessions &amp; entry test batches.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenAdmissions('Academy')}
              className="text-sm font-semibold text-[#0D7A5F] hover:text-[#095E49] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Reserve Your Seat →
            </button>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0D7A5F] text-white text-xs font-semibold">
                    <th className="py-3.5 px-5 whitespace-nowrap">Class / Program</th>
                    <th className="py-3.5 px-5 whitespace-nowrap">Subject / Monthly Fee</th>
                    <th className="py-3.5 px-5">Batch Details &amp; Schedule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {data.academyFees.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="py-8 px-5 text-center text-slate-500">
                        Academy batch details will be updated shortly.
                      </td>
                    </tr>
                  ) : (
                    data.academyFees.map((row) => (
                      <tr
                        key={row.id}
                        className="hover:bg-slate-50/80 transition-colors"
                      >
                        <td className="py-4 px-5 font-semibold text-[#0F2942] whitespace-nowrap">
                          {row.programName}
                        </td>
                        <td className="py-4 px-5 font-semibold text-[#0D7A5F] tabular-nums whitespace-nowrap">
                          {row.subjectFee}
                        </td>
                        <td className="py-4 px-5 text-slate-600 leading-relaxed min-w-[240px]">
                          {row.batchDetails}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={onSwitchToSchool}
              className="text-xs font-medium text-[#0F2942] hover:text-[#0D7A5F] cursor-pointer"
            >
              Looking for morning School fees? View separate School Fee Structure →
            </button>
          </div>
        </div>
      </section>

      {/* Books, Study Material & Top Performers Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
              Books, Study Material &amp; Top Students
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Recommended textbooks, academy notes, classrooms, and student distinction highlights.
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto">
            {(['All', 'Academy Books', 'Academy Students'] as AcademyGalleryFilter[]).map(
              (tab) => {
                const label =
                  tab === 'All'
                    ? 'All'
                    : tab === 'Academy Books'
                      ? 'Books & Notes'
                      : 'Students & Awards';
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setGalleryFilter(tab)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      galleryFilter === tab
                        ? 'bg-white text-[#0F2942] shadow-xs'
                        : 'text-slate-600 hover:text-[#0F2942]'
                    }`}
                  >
                    {label}
                  </button>
                );
              }
            )}
          </div>
        </div>

        {academyGallery.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-[#F7F9FB] py-12 text-center text-slate-500 text-sm">
            No items uploaded in this category yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {academyGallery.map((photo) => (
              <figure
                key={photo.id}
                className="group rounded-xl border border-slate-200 bg-white overflow-hidden hover:shadow-md transition-shadow"
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: photo.imageUrl,
                      title: photo.caption,
                      subtitle: `${photo.category} · ${photo.dateAdded}`,
                    })
                  }
                  className="relative block w-full h-56 bg-slate-100 overflow-hidden cursor-pointer"
                >
                  <SafeImage
                    src={photo.imageUrl}
                    alt={photo.caption}
                    fallbackLabel={photo.caption}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-[#091A2B]/0 group-hover:bg-[#091A2B]/30 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 text-[#0F2942] text-xs font-semibold">
                      <ZoomIn className="h-3.5 w-3.5" />
                      Expand
                    </span>
                  </div>
                </button>
                <figcaption className="p-4">
                  <p className="text-xs text-[#0D7A5F] font-medium">
                    {photo.category === 'Academy Books' ? 'Books & Material' : 'Students & Merit'}
                    <span className="text-slate-400 font-normal"> · {photo.dateAdded}</span>
                  </p>
                  <p className="text-sm text-[#0F2942] font-medium mt-1 leading-snug">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      {/* Academy Faculty & Teachers Directory */}
      <div className="bg-[#F7F9FB] border-t border-slate-200">
        <FacultyGrid
          teachers={academyTeachers}
          accent="emerald"
          heading="Academy Faculty &amp; Subject Specialists"
          subheading="Experienced evening coaching teachers for Matric, FSc, ICS, and Entry Test batches."
          emptyMessage="Academy faculty profiles will be added soon by the Principal's office."
        />
      </div>

      {/* Bottom Admission Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="rounded-xl bg-[#0D7A5F] text-white px-6 py-8 sm:px-10 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold">
              Join the next AL-FALAH Academy batch
            </h3>
            <p className="text-sm text-emerald-50 mt-1.5 max-w-xl">
              Send your desired class or entry test program directly to our WhatsApp office for fee vouchers and batch timings.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenAdmissions('Academy')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0F2942] hover:bg-[#193C5F] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <MessageCircle className="h-4 w-4" />
            Apply / Admission Inquiry
          </button>
        </div>
      </section>
    </main>
  );
}
