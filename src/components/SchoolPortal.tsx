import { ArrowLeft, ArrowRight, Clock, MessageCircle, School, ZoomIn } from 'lucide-react';
import { AppData } from '../types';
import { CAMPUS_IMAGES } from '../data/initialData';
import { FacultyGrid } from './FacultyGrid';
import { NoticeFeed } from './NoticeFeed';
import { LightboxItem } from './LightboxModal';
import { SafeImage } from './SafeImage';

interface SchoolPortalProps {
  data: AppData;
  onBackHome: () => void;
  onSwitchToAcademy: () => void;
  onOpenAdmissions: (defaultPortal: 'School' | 'Academy') => void;
  onOpenLightbox: (item: LightboxItem) => void;
}

export function SchoolPortal({
  data,
  onBackHome,
  onSwitchToAcademy,
  onOpenAdmissions,
  onOpenLightbox,
}: SchoolPortalProps) {
  const schoolNotices = data.notices.filter(
    (n) => n.target === 'school' || n.target === 'both'
  );
  const schoolGallery = data.gallery.filter((g) => g.category === 'School Events');
  const schoolTeachers = data.teachers.filter(
    (t) => t.target === 'school' || t.target === 'both'
  );

  return (
    <main className="flex-1 bg-white">
      {/* Portal Hero & Timings Banner */}
      <section className="relative bg-[#0F2942] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <SafeImage
            src={CAMPUS_IMAGES.schoolHero}
            alt="AL-FALAH School System"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2942] via-[#0F2942]/92 to-[#0F2942]/70" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-sm text-slate-200 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </button>
            <button
              type="button"
              onClick={onSwitchToAcademy}
              className="inline-flex items-center gap-1.5 text-sm text-[#D4AF37] hover:text-white transition-colors cursor-pointer"
            >
              Switch to Academy Portal
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#D4AF37]">
              <School className="h-4 w-4" />
              <span>Dedicated Morning Wing · Playgroup to Matric</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.15] [text-wrap:balance]">
              AL-FALAH School System
            </h1>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
              Academic announcements, morning timings, fee schedule, and campus activity highlights for parents and students.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-white">
                <Clock className="h-4 w-4 text-[#D4AF37] shrink-0" />
                <span>
                  <strong className="font-semibold">School Timings:</strong>{' '}
                  {data.settings.schoolTimings}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onOpenAdmissions('School')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0D7A5F] hover:bg-[#095E49] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                Apply / Admission Inquiry
              </button>
              <a
                href="#school-fees"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium transition-colors"
              >
                School Fee Structure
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
              Latest Updates &amp; Announcements
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Official notices, weather advisories, exams, and event flyers for the School System.
            </p>
          </div>
          <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
            {schoolNotices.length} {schoolNotices.length === 1 ? 'Notice' : 'Notices'}
          </span>
        </div>

        <NoticeFeed
          notices={schoolNotices}
          accent="navy"
          onOpenLightbox={onOpenLightbox}
        />
      </section>

      {/* School Fee Structure & Classes */}
      <section
        id="school-fees"
        className="bg-[#F7F9FB] border-y border-slate-200 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
                School Fee Structure &amp; Classes
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Separate fee schedule strictly for Morning School classes (Playgroup to Matric).
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenAdmissions('School')}
              className="text-sm font-semibold text-[#0D7A5F] hover:text-[#095E49] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Inquire About Sibling / Merit Discounts →
            </button>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0F2942] text-white text-xs font-semibold">
                    <th className="py-3.5 px-5 whitespace-nowrap">Class / Wing</th>
                    <th className="py-3.5 px-5 whitespace-nowrap">Monthly Tuition Fee</th>
                    <th className="py-3.5 px-5 whitespace-nowrap">Admission Fee</th>
                    <th className="py-3.5 px-5">Notes &amp; Curriculum</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {data.schoolFees.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-8 px-5 text-center text-slate-500">
                        Fee schedule will be updated shortly by the Principal&apos;s office.
                      </td>
                    </tr>
                  ) : (
                    data.schoolFees.map((row) => (
                      <tr
                        key={row.id}
                        className="hover:bg-slate-50/80 transition-colors"
                      >
                        <td className="py-4 px-5 font-semibold text-[#0F2942] whitespace-nowrap">
                          {row.className}
                        </td>
                        <td className="py-4 px-5 font-semibold text-[#0D7A5F] tabular-nums whitespace-nowrap">
                          {row.monthlyFee}
                        </td>
                        <td className="py-4 px-5 text-slate-700 tabular-nums whitespace-nowrap">
                          {row.admissionFee}
                        </td>
                        <td className="py-4 px-5 text-slate-600 leading-relaxed min-w-[220px]">
                          {row.notes}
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
              onClick={onSwitchToAcademy}
              className="text-xs font-medium text-[#0D7A5F] hover:text-[#095E49] cursor-pointer"
            >
              Looking for Academy coaching fees? View separate Academy Fee Structure →
            </button>
          </div>
        </div>
      </section>

      {/* School Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-8 pb-4 border-b border-slate-200">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
            School Events &amp; Campus Gallery
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Snapshots from our classrooms, annual exhibitions, and student learning activities. Click any photo to expand.
          </p>
        </div>

        {schoolGallery.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-[#F7F9FB] py-12 text-center text-slate-500 text-sm">
            No school gallery photos uploaded yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {schoolGallery.map((photo) => (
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
                  <p className="text-xs text-slate-500">
                    {photo.category} · {photo.dateAdded}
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

      {/* School Faculty & Teachers Directory */}
      <div className="bg-[#F7F9FB] border-t border-slate-200">
        <FacultyGrid
          teachers={schoolTeachers}
          accent="navy"
          heading="School Faculty &amp; Teachers"
          subheading="Dedicated morning-wing educators guiding students from Playgroup through Matric."
          emptyMessage="School faculty profiles will be added soon by the Principal's office."
        />
      </div>

      {/* Bottom Admission Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="rounded-xl bg-[#0F2942] text-white px-6 py-8 sm:px-10 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold">
              Ready to enroll in AL-FALAH School System?
            </h3>
            <p className="text-sm text-slate-200 mt-1.5 max-w-xl">
              Submit your child&apos;s inquiry online and send the details directly to the Principal&apos;s WhatsApp for prompt admission guidance.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenAdmissions('School')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0D7A5F] hover:bg-[#095E49] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <MessageCircle className="h-4 w-4" />
            Apply / Admission Inquiry
          </button>
        </div>
      </section>
    </main>
  );
}
