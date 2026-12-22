import { useRef, useState, ChangeEvent, FormEvent } from 'react';
import {
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  UserRound,
  X,
} from 'lucide-react';
import { PortalTarget, PrincipalProfile, Teacher } from '../../types';
import { readFileAsCompressedDataUrl } from '../../utils/storage';
import { FacultyAvatar } from '../FacultyGrid';

interface AdminFacultyTabProps {
  principal: PrincipalProfile;
  teachers: Teacher[];
  onUpdatePrincipal: (profile: PrincipalProfile) => void;
  onSaveTeacher: (teacher: Teacher) => void;
  onDeleteTeacher: (id: string) => void;
  onFeedback: (msg: string, isError?: boolean) => void;
}

export function AdminFacultyTab({
  principal,
  teachers,
  onUpdatePrincipal,
  onSaveTeacher,
  onDeleteTeacher,
  onFeedback,
}: AdminFacultyTabProps) {
  // Principal Profile state
  const [pName, setPName] = useState(principal.name);
  const [pDesignation, setPDesignation] = useState(principal.designation);
  const [pMessage, setPMessage] = useState(principal.message);
  const [pPhotoUrl, setPPhotoUrl] = useState(principal.photoUrl);
  const [pUploading, setPUploading] = useState(false);
  const principalFileRef = useRef<HTMLInputElement>(null);

  // Teacher form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tName, setTName] = useState('');
  const [tTarget, setTTarget] = useState<PortalTarget>('school');
  const [tSubjects, setTSubjects] = useState('');
  const [tClasses, setTClasses] = useState('');
  const [tPhotoUrl, setTPhotoUrl] = useState('');
  const [tUploading, setTUploading] = useState(false);
  const teacherFileRef = useRef<HTMLInputElement>(null);

  // List filter
  const [listFilter, setListFilter] = useState<'all' | 'school' | 'academy'>('all');

  const handlePrincipalPhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onFeedback('Please select a valid image file.', true);
      return;
    }
    try {
      setPUploading(true);
      const dataUrl = await readFileAsCompressedDataUrl(file, 640, 0.82);
      setPPhotoUrl(dataUrl);
    } catch {
      onFeedback('Could not read the selected image.', true);
    } finally {
      setPUploading(false);
      if (principalFileRef.current) principalFileRef.current.value = '';
    }
  };

  const handleSavePrincipal = (e: FormEvent) => {
    e.preventDefault();
    if (!pName.trim() || !pDesignation.trim() || !pMessage.trim()) {
      onFeedback('Please complete the Principal name, title, and message.', true);
      return;
    }
    onUpdatePrincipal({
      name: pName.trim(),
      designation: pDesignation.trim(),
      message: pMessage.trim(),
      photoUrl: pPhotoUrl.trim(),
    });
    onFeedback('Principal profile updated across the public website.');
  };

  const resetTeacherForm = () => {
    setEditingId(null);
    setTName('');
    setTTarget('school');
    setTSubjects('');
    setTClasses('');
    setTPhotoUrl('');
    if (teacherFileRef.current) teacherFileRef.current.value = '';
  };

  const handleTeacherPhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onFeedback('Please select a valid image file.', true);
      return;
    }
    try {
      setTUploading(true);
      const dataUrl = await readFileAsCompressedDataUrl(file, 520, 0.82);
      setTPhotoUrl(dataUrl);
    } catch {
      onFeedback('Could not read the selected teacher photo.', true);
    } finally {
      setTUploading(false);
      if (teacherFileRef.current) teacherFileRef.current.value = '';
    }
  };

  const handleSubmitTeacher = (e: FormEvent) => {
    e.preventDefault();
    if (!tName.trim() || !tSubjects.trim() || !tClasses.trim()) {
      onFeedback('Please enter teacher name, subjects, and classes taught.', true);
      return;
    }
    onSaveTeacher({
      id: editingId ?? `tch-${Date.now()}`,
      name: tName.trim(),
      target: tTarget,
      subjects: tSubjects.trim(),
      classesTaught: tClasses.trim(),
      photoUrl: tPhotoUrl.trim() || undefined,
    });
    onFeedback(
      editingId
        ? 'Teacher profile updated successfully.'
        : 'New teacher added to the faculty directory.'
    );
    resetTeacherForm();
  };

  const startEditTeacher = (teacher: Teacher) => {
    setEditingId(teacher.id);
    setTName(teacher.name);
    setTTarget(teacher.target);
    setTSubjects(teacher.subjects);
    setTClasses(teacher.classesTaught);
    setTPhotoUrl(teacher.photoUrl ?? '');
    document
      .getElementById('teacher-editor-form')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredTeachers =
    listFilter === 'all'
      ? teachers
      : teachers.filter((t) => t.target === listFilter || t.target === 'both');

  return (
    <div className="space-y-10">
      {/* 1. Principal Profile Editor */}
      <form
        onSubmit={handleSavePrincipal}
        className="bg-white rounded-xl border border-slate-200 p-6 space-y-6"
      >
        <div className="pb-4 border-b border-slate-100">
          <h3 className="font-display text-xl font-bold text-[#0F2942]">
            Principal&apos;s Profile Card
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Shown prominently on the Home screen. Upload a portrait photo or paste an image URL, and edit the welcome message.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* Circular Preview + Controls */}
          <div className="flex flex-col items-center gap-3 shrink-0 md:w-44">
            <div className="h-28 w-28 rounded-full overflow-hidden border-[3px] border-[#D4AF37] bg-[#0F2942] flex items-center justify-center shadow-xs">
              {pPhotoUrl ? (
                <img
                  src={pPhotoUrl}
                  alt="Principal preview"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <UserRound className="h-11 w-11 text-[#D4AF37]" strokeWidth={1.5} />
              )}
            </div>
            <input
              ref={principalFileRef}
              type="file"
              accept="image/*"
              onChange={handlePrincipalPhotoUpload}
              className="hidden"
            />
            <button
              type="button"
              disabled={pUploading}
              onClick={() => principalFileRef.current?.click()}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-[#0F2942] cursor-pointer disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" />
              {pUploading ? 'Processing…' : 'Upload Photo'}
            </button>
            {pPhotoUrl && (
              <button
                type="button"
                onClick={() => setPPhotoUrl('')}
                className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Remove Picture
              </button>
            )}
          </div>

          {/* Fields */}
          <div className="flex-1 w-full space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="pr-name"
                  className="block text-xs font-semibold text-[#0F2942] mb-1.5"
                >
                  Principal Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="pr-name"
                  type="text"
                  required
                  value={pName}
                  onChange={(e) => setPName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
                />
              </div>

              <div>
                <label
                  htmlFor="pr-desig"
                  className="block text-xs font-semibold text-[#0F2942] mb-1.5"
                >
                  Designation / Qualification <span className="text-red-600">*</span>
                </label>
                <input
                  id="pr-desig"
                  type="text"
                  required
                  value={pDesignation}
                  onChange={(e) => setPDesignation(e.target.value)}
                  placeholder="e.g. Principal & Managing Director · M.Sc, M.Ed"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="pr-url"
                className="block text-xs font-semibold text-[#0F2942] mb-1.5"
              >
                Or Paste Principal Image URL{' '}
                <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <input
                id="pr-url"
                type="text"
                value={pPhotoUrl.startsWith('data:') ? '' : pPhotoUrl}
                onChange={(e) => setPPhotoUrl(e.target.value)}
                placeholder={
                  pPhotoUrl.startsWith('data:')
                    ? 'Uploaded photo active (click Remove Picture to clear)'
                    : 'https://...'
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
              />
            </div>

            <div>
              <label
                htmlFor="pr-msg"
                className="block text-xs font-semibold text-[#0F2942] mb-1.5"
              >
                Short Welcome Message <span className="text-red-600">*</span>
              </label>
              <textarea
                id="pr-msg"
                rows={3}
                required
                value={pMessage}
                onChange={(e) => setPMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#0F2942] hover:bg-[#193C5F] text-white text-sm font-semibold cursor-pointer"
            >
              <Save className="h-4 w-4" />
              Save Principal Profile
            </button>
          </div>
        </div>
      </form>

      {/* 2. Add / Edit Teacher Form */}
      <form
        id="teacher-editor-form"
        onSubmit={handleSubmitTeacher}
        className="bg-white rounded-xl border border-slate-200 p-6 space-y-5 scroll-mt-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div>
            <h3 className="font-display text-xl font-bold text-[#0F2942]">
              {editingId ? 'Edit Teacher Profile' : 'Add New Teacher'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Assign teachers to the School System, Academy System, or Both.
            </p>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={resetTeacherForm}
              className="text-xs font-medium text-slate-600 hover:text-[#0F2942] px-3 py-1.5 rounded-lg border border-slate-200 cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="tch-name"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Teacher Name <span className="text-red-600">*</span>
            </label>
            <input
              id="tch-name"
              type="text"
              required
              value={tName}
              onChange={(e) => setTName(e.target.value)}
              placeholder="e.g. Mr. Usman Farooq"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            />
          </div>

          <div>
            <label
              htmlFor="tch-target"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Assign To <span className="text-red-600">*</span>
            </label>
            <select
              id="tch-target"
              value={tTarget}
              onChange={(e) => setTTarget(e.target.value as PortalTarget)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] bg-white focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            >
              <option value="school">School System Only</option>
              <option value="academy">Academy System Only</option>
              <option value="both">Both (School &amp; Academy)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="tch-subjects"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Subjects Taught <span className="text-red-600">*</span>
            </label>
            <input
              id="tch-subjects"
              type="text"
              required
              value={tSubjects}
              onChange={(e) => setTSubjects(e.target.value)}
              placeholder="e.g. Mathematics, Physics"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            />
          </div>

          <div>
            <label
              htmlFor="tch-classes"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Classes / Programs Taught <span className="text-red-600">*</span>
            </label>
            <input
              id="tch-classes"
              type="text"
              required
              value={tClasses}
              onChange={(e) => setTClasses(e.target.value)}
              placeholder="e.g. 9th, 10th, FSc Pre-Engineering"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            />
          </div>
        </div>

        <div className="space-y-3">
          <label className="block text-xs font-semibold text-[#0F2942]">
            Teacher Photo{' '}
            <span className="text-slate-400 font-normal">
              (Optional — defaults to clean initials avatar)
            </span>
          </label>
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <input
              type="text"
              value={tPhotoUrl.startsWith('data:') ? '' : tPhotoUrl}
              onChange={(e) => setTPhotoUrl(e.target.value)}
              placeholder={
                tPhotoUrl.startsWith('data:')
                  ? 'Uploaded photo attached (preview below)'
                  : 'Paste image URL (https://...)'
              }
              className="flex-1 px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
            />
            <input
              ref={teacherFileRef}
              type="file"
              accept="image/*"
              onChange={handleTeacherPhotoUpload}
              className="hidden"
            />
            <button
              type="button"
              disabled={tUploading}
              onClick={() => teacherFileRef.current?.click()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-[#0F2942] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" />
              {tUploading ? 'Processing…' : 'Upload from Device'}
            </button>
          </div>

          {tPhotoUrl && (
            <div className="relative inline-flex items-center gap-3 p-2 pr-9 rounded-lg border border-slate-200 bg-slate-50">
              <img
                src={tPhotoUrl}
                alt="Teacher preview"
                referrerPolicy="no-referrer"
                className="h-14 w-14 rounded-full object-cover object-top"
              />
              <span className="text-xs text-slate-600">Photo ready</span>
              <button
                type="button"
                onClick={() => setTPhotoUrl('')}
                className="absolute top-2 right-2 h-6 w-6 rounded-md bg-white text-slate-600 hover:text-red-700 flex items-center justify-center shadow-xs cursor-pointer"
                aria-label="Clear teacher photo"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#0D7A5F] hover:bg-[#095E49] text-white text-sm font-semibold cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          {editingId ? 'Save Updated Teacher' : 'Add Teacher to Faculty'}
        </button>
      </form>

      {/* 3. Teachers Directory List */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="font-display text-xl font-bold text-[#0F2942]">
            All Faculty Members ({teachers.length})
          </h3>
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto">
            {(['all', 'school', 'academy'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setListFilter(f)}
                className={`px-3 py-1 rounded-md text-xs font-medium capitalize cursor-pointer transition-colors ${
                  listFilter === f
                    ? 'bg-white text-[#0F2942] shadow-xs'
                    : 'text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                {f === 'all' ? 'All' : f === 'school' ? 'School' : 'Academy'}
              </button>
            ))}
          </div>
        </div>

        {filteredTeachers.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            No teachers found in this filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTeachers.map((teacher) => (
              <div
                key={teacher.id}
                className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-4"
              >
                <FacultyAvatar
                  name={teacher.name}
                  photoUrl={teacher.photoUrl}
                  accent={teacher.target === 'academy' ? 'emerald' : 'navy'}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-semibold text-[#0D7A5F]">
                    {teacher.target === 'both'
                      ? 'School & Academy'
                      : teacher.target === 'school'
                        ? 'School System'
                        : 'Academy System'}
                  </p>
                  <h4 className="font-display font-bold text-base text-[#0F2942] truncate">
                    {teacher.name}
                  </h4>
                  <p className="text-xs text-slate-700 truncate">
                    {teacher.subjects}
                  </p>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {teacher.classesTaught}
                  </p>

                  <div className="flex items-center gap-2 mt-3">
                    <button
                      type="button"
                      onClick={() => startEditTeacher(teacher)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 text-xs font-medium text-[#0F2942] hover:bg-slate-50 cursor-pointer"
                    >
                      <Pencil className="h-3 w-3" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteTeacher(teacher.id);
                        if (editingId === teacher.id) resetTeacherForm();
                        onFeedback('Teacher removed from directory.');
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-red-200 text-xs font-medium text-red-700 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
