import { useState, FormEvent } from 'react';
import { KeyRound, RotateCcw, Save } from 'lucide-react';
import { InstitutionSettings } from '../../types';
import { sanitizeWhatsAppNumber } from '../../utils/whatsapp';

interface AdminSettingsTabProps {
  settings: InstitutionSettings;
  onUpdateSettings: (patch: Partial<InstitutionSettings>) => void;
  onResetAllData: () => void;
  onFeedback: (msg: string, isError?: boolean) => void;
}

export function AdminSettingsTab({
  settings,
  onUpdateSettings,
  onResetAllData,
  onFeedback,
}: AdminSettingsTabProps) {
  const [schoolTimings, setSchoolTimings] = useState(settings.schoolTimings);
  const [academyTimings, setAcademyTimings] = useState(settings.academyTimings);
  const [whatsappNumber, setWhatsappNumber] = useState(settings.whatsappNumber);
  const [address, setAddress] = useState(settings.address);

  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSaveGeneral = (e: FormEvent) => {
    e.preventDefault();
    const cleanedWa = sanitizeWhatsAppNumber(whatsappNumber);
    if (!cleanedWa || cleanedWa.length < 10) {
      onFeedback(
        'Enter a valid WhatsApp number with country code (e.g. 923001234567).',
        true
      );
      return;
    }
    onUpdateSettings({
      schoolTimings: schoolTimings.trim(),
      academyTimings: academyTimings.trim(),
      whatsappNumber: cleanedWa,
      address: address.trim(),
    });
    setWhatsappNumber(cleanedWa);
    onFeedback('General settings saved and applied across all pages.');
  };

  const handleChangePassword = (e: FormEvent) => {
    e.preventDefault();
    if (currentPw !== settings.managerPassword) {
      onFeedback('Current password is incorrect.', true);
      return;
    }
    if (newPw.length < 5) {
      onFeedback('New password must be at least 5 characters.', true);
      return;
    }
    if (newPw !== confirmPw) {
      onFeedback('New password and confirmation do not match.', true);
      return;
    }
    onUpdateSettings({ managerPassword: newPw });
    setCurrentPw('');
    setNewPw('');
    setConfirmPw('');
    onFeedback('Manager password updated successfully.');
  };

  return (
    <div className="space-y-8">
      {/* General Settings */}
      <form
        onSubmit={handleSaveGeneral}
        className="bg-white rounded-xl border border-slate-200 p-6 space-y-5"
      >
        <div className="pb-4 border-b border-slate-100">
          <h3 className="font-display text-xl font-bold text-[#0F2942]">
            Timings, WhatsApp &amp; Campus Address
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Changes update the Home screen, both portals, the Admission Inquiry destination, and the global footer immediately.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl">
          <div>
            <label
              htmlFor="set-school-time"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              School Timings
            </label>
            <input
              id="set-school-time"
              type="text"
              required
              value={schoolTimings}
              onChange={(e) => setSchoolTimings(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            />
          </div>

          <div>
            <label
              htmlFor="set-academy-time"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Academy Timings / Shifts
            </label>
            <input
              id="set-academy-time"
              type="text"
              required
              value={academyTimings}
              onChange={(e) => setAcademyTimings(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            />
          </div>

          <div>
            <label
              htmlFor="set-wa"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Principal WhatsApp Number (Country Code)
            </label>
            <input
              id="set-wa"
              type="text"
              required
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="923001234567"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Format without + or dashes, e.g. 923001234567
            </p>
          </div>

          <div>
            <label
              htmlFor="set-address"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Campus Address
            </label>
            <input
              id="set-address"
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#0F2942] hover:bg-[#193C5F] text-white text-sm font-semibold cursor-pointer"
        >
          <Save className="h-4 w-4" />
          Save General Settings
        </button>
      </form>

      {/* Change Manager Password */}
      <form
        onSubmit={handleChangePassword}
        className="bg-white rounded-xl border border-slate-200 p-6 space-y-5"
      >
        <div className="pb-4 border-b border-slate-100">
          <h3 className="font-display text-xl font-bold text-[#0F2942]">
            Change Manager Password
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Update the password required to unlock the Principal &amp; Manager Dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
          <div>
            <label
              htmlFor="pw-current"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Current Password
            </label>
            <input
              id="pw-current"
              type="password"
              required
              value={currentPw}
              onChange={(e) => setCurrentPw(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            />
          </div>

          <div>
            <label
              htmlFor="pw-new"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              New Password
            </label>
            <input
              id="pw-new"
              type="password"
              required
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            />
          </div>

          <div>
            <label
              htmlFor="pw-confirm"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Confirm New Password
            </label>
            <input
              id="pw-confirm"
              type="password"
              required
              value={confirmPw}
              onChange={(e) => setConfirmPw(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#0D7A5F] hover:bg-[#095E49] text-white text-sm font-semibold cursor-pointer"
        >
          <KeyRound className="h-4 w-4" />
          Update Password
        </button>
      </form>

      {/* Restore Defaults */}
      <section className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-bold text-[#0F2942]">
            Restore Initial Sample Data
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Resets notices, gallery items, fee tables, logo, and settings in this browser back to the original sample content.
          </p>
        </div>

        {confirmReset ? (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onResetAllData();
                setConfirmReset(false);
                onFeedback('Website restored to initial sample data.');
              }}
              className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
            >
              Confirm Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset to Defaults
          </button>
        )}
      </section>
    </div>
  );
}
