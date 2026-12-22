import { useRef, useState, FormEvent, ChangeEvent } from 'react';
import { Pencil, Plus, Trash2, Upload, X } from 'lucide-react';
import { Notice, NoticeCategory, PortalTarget } from '../../types';
import { QUICK_NOTICE_TEMPLATES } from '../../data/initialData';
import { readFileAsCompressedDataUrl } from '../../utils/storage';
import { SafeImage } from '../SafeImage';

interface AdminNoticesTabProps {
  notices: Notice[];
  onSaveNotice: (notice: Notice) => void;
  onDeleteNotice: (id: string) => void;
  onFeedback: (msg: string, isError?: boolean) => void;
}

const CATEGORIES: NoticeCategory[] = [
  'Urgent Notice',
  'Holiday',
  'General',
  'Event',
  'Exam',
  'Poster/Design',
];

function formatCurrentDateTime(): string {
  const now = new Date();
  const datePart = now.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  const timePart = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
  return `${datePart} · ${timePart}`;
}

export function AdminNoticesTab({
  notices,
  onSaveNotice,
  onDeleteNotice,
  onFeedback,
}: AdminNoticesTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [target, setTarget] = useState<PortalTarget>('both');
  const [category, setCategory] = useState<NoticeCategory>('General');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const resetForm = () => {
    setEditingId(null);
    setTarget('both');
    setCategory('General');
    setTitle('');
    setMessage('');
    setImageUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const applyTemplate = (tpl: (typeof QUICK_NOTICE_TEMPLATES)[number]) => {
    setCategory(tpl.category);
    setTitle(tpl.title);
    setMessage(tpl.message);
    onFeedback(`Loaded "${tpl.label}" template. Review and click Publish.`);
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onFeedback('Please select a valid image file (PNG, JPG, WebP).', true);
      return;
    }
    try {
      setUploading(true);
      const dataUrl = await readFileAsCompressedDataUrl(file, 1100, 0.78);
      setImageUrl(dataUrl);
    } catch {
      onFeedback('Failed to read the selected image.', true);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) {
      onFeedback('Please enter both a title and announcement message.', true);
      return;
    }

    const existing = editingId ? notices.find((n) => n.id === editingId) : null;
    const notice: Notice = {
      id: editingId ?? `notice-${Date.now()}`,
      target,
      category,
      title: title.trim(),
      message: message.trim(),
      dateTime: existing ? existing.dateTime : formatCurrentDateTime(),
      imageUrl: imageUrl.trim() || undefined,
    };

    onSaveNotice(notice);
    onFeedback(
      editingId ? 'Announcement updated successfully.' : 'New announcement published.'
    );
    resetForm();
  };

  const startEdit = (n: Notice) => {
    setEditingId(n.id);
    setTarget(n.target);
    setCategory(n.category);
    setTitle(n.title);
    setMessage(n.message);
    setImageUrl(n.imageUrl ?? '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-10">
      {/* Create / Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl border border-slate-200 p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div>
            <h3 className="font-display text-xl font-bold text-[#0F2942]">
              {editingId ? 'Edit Announcement' : 'Post Update / Announcement'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Choose whether this notice appears on the School portal, Academy portal, or both.
            </p>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-medium text-slate-600 hover:text-[#0F2942] px-3 py-1.5 rounded-lg border border-slate-200 cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        {/* Quick-Fill Templates */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-600">Quick-Fill Templates</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_NOTICE_TEMPLATES.map((tpl) => (
              <button
                key={tpl.label}
                type="button"
                onClick={() => applyTemplate(tpl)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F7F9FB] border border-slate-200 text-[#0F2942] hover:border-[#0D7A5F] hover:text-[#0D7A5F] transition-colors cursor-pointer"
              >
                {tpl.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="notice-target"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Target Portal
            </label>
            <select
              id="notice-target"
              value={target}
              onChange={(e) => setTarget(e.target.value as PortalTarget)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] bg-white focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            >
              <option value="both">Both (School &amp; Academy)</option>
              <option value="school">School System Only</option>
              <option value="academy">Academy System Only</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="notice-category"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Category
            </label>
            <select
              id="notice-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as NoticeCategory)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] bg-white focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="notice-title"
            className="block text-xs font-semibold text-[#0F2942] mb-1.5"
          >
            Notice Title <span className="text-red-600">*</span>
          </label>
          <input
            id="notice-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Campus Closed Today Due to Heavy Rain"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
          />
        </div>

        <div>
          <label
            htmlFor="notice-message"
            className="block text-xs font-semibold text-[#0F2942] mb-1.5"
          >
            Message Details <span className="text-red-600">*</span>
          </label>
          <textarea
            id="notice-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write the full announcement for students and parents..."
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
          />
        </div>

        {/* Image Upload or URL */}
        <div className="space-y-3 pt-1">
          <label className="block text-xs font-semibold text-[#0F2942]">
            Attach Flyer / Picture / Design{' '}
            <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={imageUrl.startsWith('data:') ? '' : imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder={
                imageUrl.startsWith('data:')
                  ? 'Uploaded image attached (preview below)'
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
                alt="Attachment preview"
                className="h-40 w-auto max-w-full object-contain"
              />
              <button
                type="button"
                onClick={() => {
                  setImageUrl('');
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                aria-label="Remove attached image"
                className="absolute top-2 right-2 h-7 w-7 rounded-md bg-white/95 text-slate-700 hover:text-red-700 shadow-sm flex items-center justify-center cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#0F2942] hover:bg-[#193C5F] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            {editingId ? 'Save Updated Announcement' : 'Publish Announcement'}
          </button>
        </div>
      </form>

      {/* Existing Notices List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-[#0F2942]">
            Published Announcements ({notices.length})
          </h3>
        </div>

        {notices.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            No announcements published yet.
          </div>
        ) : (
          <div className="space-y-3">
            {notices.map((notice) => (
              <div
                key={notice.id}
                className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:items-start justify-between"
              >
                <div className="flex gap-4 min-w-0">
                  {notice.imageUrl && (
                    <div className="h-20 w-24 rounded-lg overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                      <SafeImage
                        src={notice.imageUrl}
                        alt={notice.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="min-w-0 space-y-1">
                    <p className="text-xs text-slate-500">
                      <span className="font-semibold text-[#0F2942]">
                        {notice.target === 'both'
                          ? 'School & Academy'
                          : notice.target === 'school'
                            ? 'School Only'
                            : 'Academy Only'}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span>{notice.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">{notice.dateTime}</span>
                    </p>
                    <h4 className="font-display font-semibold text-base text-[#0F2942]">
                      {notice.title}
                    </h4>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {notice.message}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-start">
                  <button
                    type="button"
                    onClick={() => startEdit(notice)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-[#0F2942] hover:bg-slate-50 cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onDeleteNotice(notice.id);
                      if (editingId === notice.id) resetForm();
                      onFeedback('Announcement deleted.');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-medium text-red-700 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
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
