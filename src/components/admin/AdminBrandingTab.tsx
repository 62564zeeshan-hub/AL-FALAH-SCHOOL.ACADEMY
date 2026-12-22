import { useRef, useState, FormEvent, ChangeEvent } from 'react';
import { RotateCcw, Save, Upload } from 'lucide-react';
import { InstitutionSettings } from '../../types';
import { readFileAsCompressedDataUrl } from '../../utils/storage';
import { BrandLogo } from '../BrandLogo';

interface AdminBrandingTabProps {
  settings: InstitutionSettings;
  onUpdateSettings: (patch: Partial<InstitutionSettings>) => void;
  onFeedback: (msg: string, isError?: boolean) => void;
}

export function AdminBrandingTab({
  settings,
  onUpdateSettings,
  onFeedback,
}: AdminBrandingTabProps) {
  const [facebook, setFacebook] = useState(settings.socialLinks.facebook);
  const [instagram, setInstagram] = useState(settings.socialLinks.instagram);
  const [youtube, setYoutube] = useState(settings.socialLinks.youtube);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onFeedback('Please select a valid image file (PNG, JPG, WebP, SVG).', true);
      return;
    }
    try {
      setUploading(true);
      const dataUrl = await readFileAsCompressedDataUrl(file, 480, 0.85);
      onUpdateSettings({ customLogoUrl: dataUrl });
      onFeedback('Custom institution logo updated across the entire website.');
    } catch {
      onFeedback('Failed to upload the logo image.', true);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleResetLogo = () => {
    onUpdateSettings({ customLogoUrl: null });
    onFeedback('Institution logo reset to default AL-FALAH academic crest.');
  };

  const handleSaveSocials = (e: FormEvent) => {
    e.preventDefault();
    onUpdateSettings({
      socialLinks: {
        facebook: facebook.trim(),
        instagram: instagram.trim(),
        youtube: youtube.trim(),
      },
    });
    onFeedback('Social media links saved. Footer icons updated immediately.');
  };

  return (
    <div className="space-y-8">
      {/* Custom Logo Card */}
      <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
        <div className="pb-4 border-b border-slate-100">
          <h3 className="font-display text-xl font-bold text-[#0F2942]">
            Institution Logo
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Upload your official school/academy logo from your device. It immediately replaces the default crest in the header, home screen, and footer.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="p-4 rounded-xl bg-[#F7F9FB] border border-slate-200 flex items-center justify-center shrink-0">
            <BrandLogo
              customLogoUrl={settings.customLogoUrl}
              alt={`${settings.name} preview`}
              size="lg"
            />
          </div>

          <div className="space-y-3">
            <p className="text-sm text-slate-700">
              {settings.customLogoUrl
                ? 'A custom logo is currently active.'
                : 'Currently displaying the default AL-FALAH monogram crest.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F2942] hover:bg-[#193C5F] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
              >
                <Upload className="h-3.5 w-3.5" />
                {uploading ? 'Uploading…' : 'Upload Custom Logo'}
              </button>
              {settings.customLogoUrl && (
                <button
                  type="button"
                  onClick={handleResetLogo}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset to Default Crest
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Links */}
      <form
        onSubmit={handleSaveSocials}
        className="bg-white rounded-xl border border-slate-200 p-6 space-y-5"
      >
        <div className="pb-4 border-b border-slate-100">
          <h3 className="font-display text-xl font-bold text-[#0F2942]">
            Social Media Links
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Icons appear in the global footer only when a link is entered below. Leave any field blank to hide its icon.
          </p>
        </div>

        <div className="space-y-4 max-w-xl">
          <div>
            <label
              htmlFor="social-fb"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Facebook Page URL
            </label>
            <input
              id="social-fb"
              type="url"
              value={facebook}
              onChange={(e) => setFacebook(e.target.value)}
              placeholder="https://facebook.com/alfalahschoollahore"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            />
          </div>

          <div>
            <label
              htmlFor="social-ig"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Instagram Profile URL
            </label>
            <input
              id="social-ig"
              type="url"
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
              placeholder="https://instagram.com/alfalahschoollahore"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            />
          </div>

          <div>
            <label
              htmlFor="social-yt"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              YouTube Channel URL
            </label>
            <input
              id="social-yt"
              type="url"
              value={youtube}
              onChange={(e) => setYoutube(e.target.value)}
              placeholder="https://youtube.com/@alfalahschoollahore"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#0D7A5F] hover:bg-[#095E49] text-white text-sm font-semibold cursor-pointer"
        >
          <Save className="h-4 w-4" />
          Save Social Links
        </button>
      </form>
    </div>
  );
}
