import { useEffect, useState, FormEvent } from 'react';
import { CheckCircle2, ExternalLink, MessageCircle, X } from 'lucide-react';
import { AdmissionInquiryForm, InstitutionSettings } from '../types';
import {
  buildAdmissionWhatsAppMessage,
  buildWhatsAppUrl,
  formatWhatsAppDisplay,
} from '../utils/whatsapp';

interface AdmissionModalProps {
  isOpen: boolean;
  defaultPortal: 'School' | 'Academy';
  settings: InstitutionSettings;
  onClose: () => void;
}

export function AdmissionModal({
  isOpen,
  defaultPortal,
  settings,
  onClose,
}: AdmissionModalProps) {
  const [form, setForm] = useState<AdmissionInquiryForm>({
    studentName: '',
    fatherName: '',
    phoneNumber: '',
    portal: defaultPortal,
    desiredClass: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({ ...prev, portal: defaultPortal }));
      setError('');
      setPreparedUrl(null);
      setPreparedMessage('');
    }
  }, [isOpen, defaultPortal]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !form.studentName.trim() ||
      !form.fatherName.trim() ||
      !form.phoneNumber.trim() ||
      !form.desiredClass.trim()
    ) {
      setError('Please complete all required student and contact fields.');
      return;
    }

    setError('');
    const formatted = buildAdmissionWhatsAppMessage(settings.name, form);
    const url = buildWhatsAppUrl(settings.whatsappNumber, formatted);
    setPreparedMessage(formatted);
    setPreparedUrl(url);

    // Programmatic anchor click opens WhatsApp in a new tab cleanly
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091A2B]/75 p-4 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admission-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0F2942] px-6 py-4 flex items-center justify-between gap-4 text-white">
          <div>
            <h2
              id="admission-modal-title"
              className="font-display text-xl font-semibold"
            >
              Admission Inquiry
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Sent directly to Principal&apos;s WhatsApp (
              {formatWhatsAppDisplay(settings.whatsappNumber)})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close admission form"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {preparedUrl ? (
          <div className="p-6 space-y-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-6 w-6 text-[#0D7A5F] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display text-lg font-semibold text-[#0F2942]">
                  WhatsApp Message Ready
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  If WhatsApp did not open automatically in a new tab, click the green button below to send your admission inquiry.
                </p>
              </div>
            </div>

            <pre className="p-4 rounded-lg bg-[#F7F9FB] border border-slate-200 text-xs text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">
              {preparedMessage}
            </pre>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={preparedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0D7A5F] hover:bg-[#095E49] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Open WhatsApp
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setPreparedUrl(null);
                  setForm({
                    studentName: '',
                    fatherName: '',
                    phoneNumber: '',
                    portal: defaultPortal,
                    desiredClass: '',
                    message: '',
                  });
                }}
                className="px-4 py-3 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-medium transition-colors cursor-pointer"
              >
                New Inquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div className="px-3.5 py-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="adm-student"
                  className="block text-xs font-semibold text-[#0F2942] mb-1.5"
                >
                  Student Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="adm-student"
                  type="text"
                  required
                  value={form.studentName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, studentName: e.target.value }))
                  }
                  placeholder="e.g. Muhammad Ali"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0D7A5F] focus:border-transparent"
                />
              </div>

              <div>
                <label
                  htmlFor="adm-father"
                  className="block text-xs font-semibold text-[#0F2942] mb-1.5"
                >
                  Father Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="adm-father"
                  type="text"
                  required
                  value={form.fatherName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, fatherName: e.target.value }))
                  }
                  placeholder="e.g. Ahmad Raza"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0D7A5F] focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="adm-phone"
                  className="block text-xs font-semibold text-[#0F2942] mb-1.5"
                >
                  Phone / WhatsApp Number <span className="text-red-600">*</span>
                </label>
                <input
                  id="adm-phone"
                  type="tel"
                  required
                  value={form.phoneNumber}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, phoneNumber: e.target.value }))
                  }
                  placeholder="0300-1234567"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0D7A5F] focus:border-transparent"
                />
              </div>

              <div>
                <label
                  htmlFor="adm-portal"
                  className="block text-xs font-semibold text-[#0F2942] mb-1.5"
                >
                  Select Portal <span className="text-red-600">*</span>
                </label>
                <select
                  id="adm-portal"
                  value={form.portal}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      portal: e.target.value as 'School' | 'Academy',
                    }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] bg-white focus:outline-none focus:ring-2 focus:ring-[#0D7A5F] focus:border-transparent"
                >
                  <option value="School">AL-FALAH School System</option>
                  <option value="Academy">AL-FALAH Academy System</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="adm-class"
                className="block text-xs font-semibold text-[#0F2942] mb-1.5"
              >
                Desired Class / Program <span className="text-red-600">*</span>
              </label>
              <input
                id="adm-class"
                type="text"
                required
                value={form.desiredClass}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, desiredClass: e.target.value }))
                }
                placeholder={
                  form.portal === 'School'
                    ? 'e.g. Playgroup, Grade 5, Grade 9 Science'
                    : 'e.g. 10th Coaching, 1st Year FSc, MDCAT'
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0D7A5F] focus:border-transparent"
              />
            </div>

            <div>
              <label
                htmlFor="adm-msg"
                className="block text-xs font-semibold text-[#0F2942] mb-1.5"
              >
                Message <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <textarea
                id="adm-msg"
                rows={3}
                value={form.message}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, message: e.target.value }))
                }
                placeholder="Any specific question regarding timings, subjects, or transport..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] placeholder:text-slate-400 resize-none focus:outline-none focus:ring-2 focus:ring-[#0D7A5F] focus:border-transparent"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0D7A5F] hover:bg-[#095E49] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              Send Admission Inquiry via WhatsApp
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
