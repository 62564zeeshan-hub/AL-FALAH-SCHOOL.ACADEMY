import { useEffect } from 'react';
import { X } from 'lucide-react';
import { SafeImage } from './SafeImage';

export interface LightboxItem {
  src: string;
  title: string;
  subtitle?: string;
}

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091A2B]/90 p-4 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200">
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-[#0F2942] truncate font-display">
              {item.title}
            </h3>
            {item.subtitle && (
              <p className="text-xs text-slate-500 truncate mt-0.5">{item.subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 h-9 w-9 rounded-lg flex items-center justify-center text-slate-600 hover:text-[#0F2942] hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close image viewer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="bg-slate-50 flex items-center justify-center max-h-[75vh] overflow-hidden">
          <SafeImage
            src={item.src}
            alt={item.title}
            fallbackLabel={item.title}
            className="max-h-[75vh] w-auto max-w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
