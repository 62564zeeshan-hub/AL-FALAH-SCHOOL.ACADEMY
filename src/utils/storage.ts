import { AppData } from '../types';
import { INITIAL_APP_DATA } from '../data/initialData';

const STORAGE_KEY = 'alfalah_school_academy_data_v1';

export function loadAppData(): AppData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return INITIAL_APP_DATA;
    }
    const parsed = JSON.parse(raw) as Partial<AppData>;
    return {
      settings: {
        ...INITIAL_APP_DATA.settings,
        ...(parsed.settings ?? {}),
        socialLinks: {
          ...INITIAL_APP_DATA.settings.socialLinks,
          ...(parsed.settings?.socialLinks ?? {}),
        },
      },
      principal: {
        ...INITIAL_APP_DATA.principal,
        ...(parsed.principal ?? {}),
      },
      teachers: Array.isArray(parsed.teachers)
        ? parsed.teachers
        : INITIAL_APP_DATA.teachers,
      notices: Array.isArray(parsed.notices) ? parsed.notices : INITIAL_APP_DATA.notices,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : INITIAL_APP_DATA.gallery,
      schoolFees: Array.isArray(parsed.schoolFees)
        ? parsed.schoolFees
        : INITIAL_APP_DATA.schoolFees,
      academyFees: Array.isArray(parsed.academyFees)
        ? parsed.academyFees
        : INITIAL_APP_DATA.academyFees,
    };
  } catch {
    return INITIAL_APP_DATA;
  }
}

export function saveAppData(data: AppData): { ok: boolean; error?: string } {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return { ok: true };
  } catch (err) {
    const isQuota =
      err instanceof DOMException &&
      (err.name === 'QuotaExceededError' || err.code === 22);
    return {
      ok: false,
      error: isQuota
        ? 'Browser storage is full. Try removing large uploaded images or using image URLs instead.'
        : 'Unable to save changes to browser storage.',
    };
  }
}

export function readFileAsCompressedDataUrl(
  file: File,
  maxWidth = 1200,
  quality = 0.8
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const src = reader.result as string;
      const img = new Image();
      img.onerror = () => resolve(src);
      img.onload = () => {
        if (img.width <= maxWidth && file.size < 250 * 1024) {
          resolve(src);
          return;
        }
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(src);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const outputMime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(outputMime, outputMime === 'image/jpeg' ? quality : undefined));
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}
