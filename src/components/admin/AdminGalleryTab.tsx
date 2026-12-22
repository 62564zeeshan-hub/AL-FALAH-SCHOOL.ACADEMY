import { useRef, useState, FormEvent, ChangeEvent } from 'react';
import { Plus, Trash2, Upload, X } from 'lucide-react';
import { GalleryCategory, GalleryItem } from '../../types';
import { readFileAsCompressedDataUrl } from '../../utils/storage';
import { SafeImage } from '../SafeImage';

interface AdminGalleryTabProps {
  gallery: GalleryItem[];
  onAddItem: (item: GalleryItem) => void;
  onDeleteItem: (id: string) => void;
  onFeedback: (msg: string, isError?: boolean) => void;
}

const CATEGORIES: GalleryCategory[] = [
  'School Events',
  'Academy Students',
  'Academy Books',
];

export function AdminGalleryTab({
  gallery,
  onAddItem,
  onDeleteItem,
  onFeedback,
}: AdminGalleryTabProps) {
  const [category, setCategory] = useState<GalleryCategory>('School Events');
  const [caption, setCaption] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onFeedback('Please select a valid image file.', true);
      return;
    }
    try {
      setUploading(true);
      const dataUrl = await readFileAsCompressedDataUrl(file, 1000, 0.78);
      setImageUrl(dataUrl);
    } catch {
      onFeedback('Could not read the selected image.', true);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!imageUrl.trim() || !caption.trim()) {
      onFeedback('Please provide both an image and a descriptive caption.', true);
      return;
    }

    const newItem: GalleryItem = {
      id: `gal-${Date.now()}`,
      category,
      caption: caption.trim(),
      imageUrl: imageUrl.trim(),
      dateAdded: new Date().toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      }),
    };

    onAddItem(newItem);
    setCaption('');
    setImageUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    onFeedback('Photo added to gallery.');
  };

  return (
    <div className="space-y-10">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl border border-slate-200 p-6 space-y-5"
      >
        <div className="pb-4 border-b border-slate-100">
          <h3 className="font-display text-xl font-bold text-[#0F2942]">
            Upload Gallery Photo
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Add photos under School Events, Academy Students, or Academy Books &amp; Material.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="gal-category"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Gallery Category
            </label>
            <select
              id="gal-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as GalleryCategory)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] bg-white focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="gal-caption"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Photo Caption <span className="text-red-600">*</span>
            </label>
            <input
              id="gal-caption"
              type="text"
              required
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="e.g. Recommended Chemistry & Physics notes set"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            />
          </div>
        </div>

        <div className="space-y-3">
          <label className="block text-xs font-semibold text-[#0F2942]">
            Photo File or URL <span className="text-red-600">*</span>
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={imageUrl.startsWith('data:') ? '' : imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder={
                imageUrl.startsWith('data:')
                  ? 'Uploaded photo ready (preview below)'
                  : 'Paste image URL (https://...)'
              }
              className="flex-1 px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-[#0F2942] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" />
              {uploading ? 'Processing…' : 'Upload from Device'}
            </button>
          </div>

          {imageUrl && (
            <div className="relative inline-block rounded-lg border border-slate-200 overflow-hidden bg-slate-50">
              <SafeImage
                src={imageUrl}
                alt="Gallery upload preview"
                className="h-44 w-auto max-w-full object-contain"
              />
              <button
                type="button"
                onClick={() => {
                  setImageUrl('');
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                className="absolute top-2 right-2 h-7 w-7 rounded-md bg-white/95 text-slate-700 hover:text-red-700 shadow-sm flex items-center justify-center cursor-pointer"
                aria-label="Clear selected image"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#0D7A5F] hover:bg-[#095E49] text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add to Gallery
        </button>
      </form>

      {/* Gallery Items Grid */}
      <div className="space-y-4">
        <h3 className="font-display text-xl font-bold text-[#0F2942]">
          Current Gallery ({gallery.length})
        </h3>

        {gallery.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            No gallery items uploaded yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {gallery.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <div className="h-44 bg-slate-100 overflow-hidden">
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.caption}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#0D7A5F]">
                      {item.category}
                      <span className="text-slate-400 font-normal">
                        {' '}
                        · {item.dateAdded}
                      </span>
                    </p>
                    <p className="text-sm text-[#0F2942] font-medium mt-1 leading-snug">
                      {item.caption}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onDeleteItem(item.id);
                      onFeedback('Gallery photo deleted.');
                    }}
                    className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-medium text-red-700 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete Photo
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
