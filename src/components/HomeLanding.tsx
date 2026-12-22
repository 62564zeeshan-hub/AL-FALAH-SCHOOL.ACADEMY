import { ArrowRight, Clock, GraduationCap, MapPin, School } from 'lucide-react';
import {
  InstitutionSettings,
  Notice,
  PortalView,
  PrincipalProfile,
} from '../types';
import { CAMPUS_IMAGES } from '../data/initialData';
import { BrandLogo } from './BrandLogo';
import { PrincipalCard } from './PrincipalCard';
import { SafeImage } from './SafeImage';

interface HomeLandingProps {
  settings: InstitutionSettings;
  principal: PrincipalProfile;
  notices: Notice[];
  onEnterPortal: (view: PortalView) => void;
  onOpenAdmissions: (defaultPortal?: 'School' | 'Academy') => void;
}

export function HomeLanding({
  settings,
  principal,
  notices,
  onEnterPortal,
  onOpenAdmissions,
}: HomeLandingProps) {
  const urgentNotice = notices.find(
    (n) => n.category === 'Urgent Notice' || n.category === 'Holiday'
  );

  return (
    <main className="flex-1 bg-white">
      {/* Subtle urgent / holiday notice strip when present */}
      {urgentNotice && (
        <div className="bg-[#F6EFD6]/70 border-b border-[#D4AF37]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
            <p className="text-[#0F2942] leading-snug">
              <span className="font-semibold text-[#0F2942]">
                {urgentNotice.category}
              </span>
              <span className="mx-2 text-[#0F2942]/40" aria-hidden="true">
                ·
              </span>
              <span>{urgentNotice.title}</span>
              <span className="hidden md:inline text-slate-600 ml-2">
                — {urgentNotice.dateTime}
              </span>
            </p>
            <button
              type="button"
              onClick={() =>
                onEnterPortal(
                  urgentNotice.target === 'academy' ? 'academy' : 'school'
                )
              }
              className="text-xs font-semibold text-[#0D7A5F] hover:text-[#095E49] whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
            >
              Read Notice →
            </button>
          </div>
        </div>
      )}

      {/* Hero Welcome */}
      <section className="bg-[#F7F9FB] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 sm:pt-16 sm:pb-14 text-center">
          <div className="flex justify-center mb-5">
            <BrandLogo
              customLogoUrl={settings.customLogoUrl}
              alt={`${settings.name} emblem`}
              size="lg"
            />
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0F2942] max-w-3xl mx-auto leading-[1.15] [text-wrap:balance]">
            {settings.name}
          </h1>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-sm sm:text-base text-slate-600">
            <MapPin className="h-4 w-4 text-[#0D7A5F] shrink-0" />
            <span>{settings.address}</span>
          </p>
          <div className="mt-6 h-px w-20 mx-auto bg-[#D4AF37]" aria-hidden="true" />
          <p className="mt-5 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Select your dedicated academic portal below to view current timings, official announcements, fee structures, galleries, and online admission inquiries.
          </p>
        </div>
      </section>

      {/* Dual Portal Selection Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* School System Card */}
          <article className="group flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg hover:border-[#0F2942]/30 transition-all duration-200">
            <div className="relative h-60 sm:h-64 overflow-hidden bg-slate-100">
              <SafeImage
                src={CAMPUS_IMAGES.schoolHero}
                alt="AL-FALAH School System sunlit classroom"
                fallbackLabel="AL-FALAH School System"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091A2B]/80 via-[#091A2B]/25 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-white">
                  <div className="h-9 w-9 rounded-lg bg-[#0F2942]/90 border border-[#D4AF37]/60 flex items-center justify-center">
                    <School className="h-5 w-5 text-[#D4AF37]" />
                  </div>
                  <span className="text-xs font-medium tracking-wide text-slate-100">
                    Playgroup to Matric (10th)
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col flex-1 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-medium text-[#0F2942]/80">
                <Clock className="h-3.5 w-3.5 text-[#0D7A5F] shrink-0" />
                <span>{settings.schoolTimings}</span>
              </div>

              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#0F2942] tracking-tight">
                AL-FALAH School System
              </h2>

              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed flex-1">
                Morning schooling with strong academic foundations, character building, science activities, and dedicated Lahore Board preparation from Playgroup through Grade 10.
              </p>

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onEnterPortal('school')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F2942] hover:bg-[#193C5F] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Enter School Portal</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAdmissions('School')}
                  className="text-sm font-medium text-[#0F2942] hover:text-[#0D7A5F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Admission Inquiry
                </button>
              </div>
            </div>
          </article>

          {/* Academy System Card */}
          <article className="group flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg hover:border-[#0D7A5F]/40 transition-all duration-200">
            <div className="relative h-60 sm:h-64 overflow-hidden bg-slate-100">
              <SafeImage
                src={CAMPUS_IMAGES.academyHero}
                alt="AL-FALAH Academy System study hall and library"
                fallbackLabel="AL-FALAH Academy System"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091A2B]/80 via-[#091A2B]/25 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-white">
                  <div className="h-9 w-9 rounded-lg bg-[#0D7A5F]/95 border border-[#D4AF37]/60 flex items-center justify-center">
                    <GraduationCap className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-xs font-medium tracking-wide text-slate-100">
                    9th, 10th, FSc, ICS &amp; Entry Test
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col flex-1 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-medium text-[#0D7A5F]">
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span>{settings.academyTimings}</span>
              </div>

              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#0F2942] tracking-tight">
                AL-FALAH Academy System
              </h2>

              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed flex-1">
                Focused evening coaching, structured test sessions, recommended books &amp; solved notes, and MDCAT/ECAT entry test preparation led by experienced faculty.
              </p>

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onEnterPortal('academy')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0D7A5F] hover:bg-[#095E49] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Enter Academy Portal</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAdmissions('Academy')}
                  className="text-sm font-medium text-[#0D7A5F] hover:text-[#0F2942] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Admission Inquiry
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Principal's Desk / Profile Card */}
      <PrincipalCard principal={principal} institutionName={settings.name} />

      {/* Quiet Institutional Summary Strip */}
      <section className="border-t border-slate-200 bg-[#F7F9FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            <div className="pt-4 md:pt-0 md:pr-8 first:pt-0">
              <p className="text-xs font-semibold text-[#0D7A5F]">School Admissions</p>
              <p className="mt-1.5 font-display text-lg font-semibold text-[#0F2942]">
                Playgroup through Matric
              </p>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                Structured morning classes with English medium curriculum and regular assessments.
              </p>
            </div>
            <div className="pt-6 md:pt-0 md:px-8">
              <p className="text-xs font-semibold text-[#0D7A5F]">Academy Coaching</p>
              <p className="mt-1.5 font-display text-lg font-semibold text-[#0F2942]">
                Board &amp; Entry Test Prep
              </p>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                Evening shifts, grand test series, past paper drills, and curated study material.
              </p>
            </div>
            <div className="pt-6 md:pt-0 md:pl-8 flex flex-col justify-between items-start gap-3">
              <div>
                <p className="text-xs font-semibold text-[#0D7A5F]">Direct Inquiry</p>
                <p className="mt-1.5 font-display text-lg font-semibold text-[#0F2942]">
                  Apply Online via WhatsApp
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Submit student details and connect directly with the Principal&apos;s office.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenAdmissions('School')}
                className="text-sm font-semibold text-[#0F2942] hover:text-[#0D7A5F] transition-colors cursor-pointer"
              >
                Open Admission Inquiry Form →
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
