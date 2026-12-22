import { useEffect, useState } from 'react';
import { UserRound } from 'lucide-react';
import { PrincipalProfile } from '../types';

interface PrincipalCardProps {
  principal: PrincipalProfile;
  institutionName: string;
}

export function PrincipalCard({ principal, institutionName }: PrincipalCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [principal.photoUrl]);

  const initials = principal.name
    .split(/\s+/)
    .filter((w) => !/^(prof|dr|mr|ms|mrs|sir)\.?$/i.test(w))
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <section
      aria-labelledby="principal-desk-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16"
    >
      <div className="rounded-xl bg-[#F7F9FB] border border-slate-200 p-6 sm:p-10 flex flex-col md:flex-row items-center md:items-start gap-7 md:gap-10">
        {/* Circular Principal Portrait */}
        <div className="shrink-0">
          <div className="h-32 w-32 sm:h-36 sm:w-36 rounded-full overflow-hidden border-[3px] border-[#D4AF37] shadow-sm bg-[#0F2942] flex items-center justify-center">
            {principal.photoUrl && !imgFailed ? (
              <img
                src={principal.photoUrl}
                alt={principal.name}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-white">
                {initials ? (
                  <span className="font-display text-3xl font-bold text-[#D4AF37]">
                    {initials}
                  </span>
                ) : (
                  <UserRound className="h-12 w-12 text-[#D4AF37]" strokeWidth={1.5} />
                )}
              </div>
            )}
          </div>
        </div>

        {/* Message & Credentials */}
        <div className="flex-1 text-center md:text-left space-y-3 min-w-0">
          <p className="text-xs font-semibold text-[#0D7A5F]">
            From the Principal&apos;s Desk · {institutionName}
          </p>
          <blockquote className="font-display italic text-lg sm:text-xl text-[#0F2942] leading-relaxed max-w-3xl">
            &ldquo;{principal.message}&rdquo;
          </blockquote>
          <div className="pt-2">
            <h2
              id="principal-desk-heading"
              className="font-display text-xl font-bold text-[#0F2942]"
            >
              {principal.name}
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">{principal.designation}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
