import { MapPin, MessageCircle } from 'lucide-react';
import { InstitutionSettings, PortalView } from '../types';
import { buildWhatsAppUrl, formatWhatsAppDisplay } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  settings: InstitutionSettings;
  onNavigate: (view: PortalView) => void;
}

export function Footer({ settings, onNavigate }: FooterProps) {
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Assalam-o-Alaikum, I would like more details regarding admissions and programs at ${settings.name}.`
  );
  const waDisplay = formatWhatsAppDisplay(settings.whatsappNumber);

  const hasFacebook = settings.socialLinks.facebook.trim().length > 0;
  const hasInstagram = settings.socialLinks.instagram.trim().length > 0;
  const hasYoutube = settings.socialLinks.youtube.trim().length > 0;
  const hasAnySocial = hasFacebook || hasInstagram || hasYoutube;

  return (
    <footer className="bg-[#0F2942] text-white mt-auto border-t-2 border-[#D4AF37]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Brand & Campus Address */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogo
                customLogoUrl={settings.customLogoUrl}
                alt={`${settings.name} logo`}
                size="md"
              />
              <div>
                <h2 className="font-display text-xl font-semibold tracking-tight text-white">
                  {settings.name}
                </h2>
                <p className="text-xs text-slate-300 mt-0.5">
                  School &amp; Evening Academy Portal
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-slate-200 max-w-sm leading-relaxed">
              <MapPin className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>{settings.address}</span>
            </div>
            <div className="flex items-center gap-5 pt-1 text-sm text-slate-300">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => onNavigate('school')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                School Portal
              </button>
              <button
                type="button"
                onClick={() => onNavigate('academy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Academy Portal
              </button>
            </div>
          </div>

          {/* WhatsApp Inquiry Section */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-base font-medium text-white font-display">
              For more details, contact on WhatsApp
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              Reach the Principal&apos;s office directly for admissions, fee details, or academic schedules.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#0D7A5F] hover:bg-[#095E49] text-white text-sm font-semibold transition-colors shadow-sm tabular-nums"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>WhatsApp: {waDisplay || 'Contact Office'}</span>
            </a>
          </div>

          {/* Campus Timings & Optional Social Icons */}
          <div className="md:col-span-3 space-y-4">
            <div className="space-y-1.5 text-sm">
              <p className="text-xs text-[#D4AF37] font-medium">Campus Timings</p>
              <p className="text-slate-200 leading-snug">
                <span className="text-white font-medium">School:</span> {settings.schoolTimings}
              </p>
              <p className="text-slate-200 leading-snug">
                <span className="text-white font-medium">Academy:</span> {settings.academyTimings}
              </p>
            </div>

            {hasAnySocial && (
              <div className="pt-2 space-y-2">
                <p className="text-xs text-slate-300">Follow Us</p>
                <div className="flex items-center gap-3">
                  {hasFacebook && (
                    <a
                      href={settings.socialLinks.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="h-9 w-9 rounded-lg bg-white/10 hover:bg-[#0D7A5F] flex items-center justify-center text-white transition-colors"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M13.5 21v-7.5h2.5l.5-3h-3V8.6c0-.9.3-1.6 1.6-1.6h1.5V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.2H7.5v3h2.7V21h3.3z" />
                      </svg>
                    </a>
                  )}
                  {hasInstagram && (
                    <a
                      href={settings.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="h-9 w-9 rounded-lg bg-white/10 hover:bg-[#0D7A5F] flex items-center justify-center text-white transition-colors"
                    >
                      <svg className="h-4 w-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                      </svg>
                    </a>
                  )}
                  {hasYoutube && (
                    <a
                      href={settings.socialLinks.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="YouTube"
                      className="h-9 w-9 rounded-lg bg-white/10 hover:bg-[#0D7A5F] flex items-center justify-center text-white transition-colors"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8l5.2 3.2L10 15.2z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-300">
          <p>© {new Date().getFullYear()} {settings.name}. All rights reserved.</p>
          <p>{settings.address}</p>
        </div>
      </div>
    </footer>
  );
}
