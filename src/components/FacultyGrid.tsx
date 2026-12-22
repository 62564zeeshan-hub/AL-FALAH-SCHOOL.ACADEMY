import { useEffect, useState } from 'react';
import { Teacher } from '../types';

interface FacultyAvatarProps {
  name: string;
  photoUrl?: string;
  accent: 'navy' | 'emerald';
}

function getInitials(name: string): string {
  const parts = name
    .split(/\s+/)
    .filter((w) => !/^(prof|dr|mr|ms|mrs|sir|miss)\.?$/i.test(w));
  const target = parts.length > 0 ? parts : name.split(/\s+/);
  return target
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

export function FacultyAvatar({ name, photoUrl, accent }: FacultyAvatarProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [photoUrl]);

  const bgClass =
    accent === 'navy'
      ? 'bg-[#0F2942] text-[#D4AF37]'
      : 'bg-[#0D7A5F] text-white';

  const ringClass =
    accent === 'navy' ? 'border-[#0F2942]/15' : 'border-[#0D7A5F]/20';

  if (photoUrl && !failed) {
    return (
      <div
        className={`h-24 w-24 rounded-full overflow-hidden border-2 ${ringClass} bg-slate-100 shrink-0`}
      >
        <img
          src={photoUrl}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      className={`h-24 w-24 rounded-full border-2 ${ringClass} ${bgClass} flex items-center justify-center shrink-0 font-display text-2xl font-bold`}
      aria-hidden="true"
    >
      {getInitials(name) || 'AF'}
    </div>
  );
}

interface FacultyGridProps {
  teachers: Teacher[];
  accent: 'navy' | 'emerald';
  heading: string;
  subheading: string;
  emptyMessage: string;
}

export function FacultyGrid({
  teachers,
  accent,
  heading,
  subheading,
  emptyMessage,
}: FacultyGridProps) {
  const subjectTextClass =
    accent === 'navy' ? 'text-[#0D7A5F]' : 'text-[#0D7A5F]';

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
            {heading}
          </h2>
          <p className="text-sm text-slate-600 mt-1">{subheading}</p>
        </div>
        <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
          {teachers.length} {teachers.length === 1 ? 'Teacher' : 'Teachers'}
        </span>
      </div>

      {teachers.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-[#F7F9FB] px-6 py-12 text-center text-sm text-slate-500">
          {emptyMessage}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teachers.map((teacher) => (
            <article
              key={teacher.id}
              className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow"
            >
              <FacultyAvatar
                name={teacher.name}
                photoUrl={teacher.photoUrl}
                accent={accent}
              />

              <h3 className="mt-4 font-display text-xl font-semibold text-[#0F2942]">
                {teacher.name}
              </h3>

              <p className={`mt-1 text-sm font-medium ${subjectTextClass}`}>
                {teacher.subjects}
              </p>

              <div className="mt-4 pt-3.5 w-full border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                <span className="text-slate-400">Classes Taught: </span>
                <span className="font-medium text-[#0F2942]">
                  {teacher.classesTaught}
                </span>
                {teacher.target === 'both' && (
                  <span className="block mt-1 text-[11px] text-slate-500">
                    School &amp; Academy Faculty
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
