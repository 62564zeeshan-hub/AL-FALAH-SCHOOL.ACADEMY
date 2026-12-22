import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  GraduationCap,
  Image as ImageIcon,
  Lock,
  Palette,
  School,
  Settings,
  Users,
  AlertCircle,
} from 'lucide-react';
import {
  AcademyFeeRow,
  AppData,
  GalleryItem,
  InstitutionSettings,
  Notice,
  PrincipalProfile,
  SchoolFeeRow,
  Teacher,
} from '../types';
import { AdminNoticesTab } from './admin/AdminNoticesTab';
import { AdminGalleryTab } from './admin/AdminGalleryTab';
import { AdminFeesTab } from './admin/AdminFeesTab';
import { AdminBrandingTab } from './admin/AdminBrandingTab';
import { AdminFacultyTab } from './admin/AdminFacultyTab';
import { AdminSettingsTab } from './admin/AdminSettingsTab';

interface ManagerDashboardProps {
  data: AppData;
  onSaveNotice: (notice: Notice) => void;
  onDeleteNotice: (id: string) => void;
  onAddGalleryItem: (item: GalleryItem) => void;
  onDeleteGalleryItem: (id: string) => void;
  onUpdateSchoolFees: (rows: SchoolFeeRow[]) => void;
  onUpdateAcademyFees: (rows: AcademyFeeRow[]) => void;
  onUpdatePrincipal: (profile: PrincipalProfile) => void;
  onSaveTeacher: (teacher: Teacher) => void;
  onDeleteTeacher: (id: string) => void;
  onUpdateSettings: (patch: Partial<InstitutionSettings>) => void;
  onResetAllData: () => void;
  onLogout: () => void;
  onBackHome: () => void;
}

type AdminTab =
  | 'notices'
  | 'gallery'
  | 'schoolFees'
  | 'academyFees'
  | 'faculty'
  | 'branding'
  | 'settings';

const TABS: Array<{ id: AdminTab; label: string; icon: typeof FileText }> = [
  { id: 'notices', label: 'Updates & Notices', icon: FileText },
  { id: 'gallery', label: 'Manage Gallery', icon: ImageIcon },
  { id: 'schoolFees', label: 'School Fee Structure', icon: School },
  { id: 'academyFees', label: 'Academy Fee Structure', icon: GraduationCap },
  { id: 'faculty', label: 'Principal & Faculty', icon: Users },
  { id: 'branding', label: 'Branding & Social', icon: Palette },
  { id: 'settings', label: 'General Settings', icon: Settings },
];

export function ManagerDashboard({
  data,
  onSaveNotice,
  onDeleteNotice,
  onAddGalleryItem,
  onDeleteGalleryItem,
  onUpdateSchoolFees,
  onUpdateAcademyFees,
  onUpdatePrincipal,
  onSaveTeacher,
  onDeleteTeacher,
  onUpdateSettings,
  onResetAllData,
  onLogout,
  onBackHome,
}: ManagerDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('notices');
  const [feedback, setFeedback] = useState<{ msg: string; isError: boolean } | null>(
    null
  );

  const showFeedback = (msg: string, isError = false) => {
    setFeedback({ msg, isError });
    window.setTimeout(() => {
      setFeedback((curr) => (curr?.msg === msg ? null : curr));
    }, 4500);
  };

  return (
    <main className="flex-1 bg-[#F7F9FB]">
      {/* Dashboard Top Header */}
      <div className="bg-[#0F2942] text-white border-b-2 border-[#D4AF37]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white mb-1 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              View Public Site
            </button>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Principal &amp; Manager Control Panel
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              All updates save automatically in this browser and appear immediately across the public portals.
            </p>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#c39f2c] text-[#0F2942] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer self-start sm:self-center"
          >
            <Lock className="h-4 w-4" />
            Logout / Lock Manager Mode
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Feedback Banner */}
        {feedback && (
          <div
            role="status"
            className={`flex items-center gap-2.5 px-4 py-3 rounded-lg text-sm font-medium border ${
              feedback.isError
                ? 'bg-red-50 border-red-200 text-red-800'
                : 'bg-emerald-50 border-emerald-200 text-[#095E49]'
            }`}
          >
            {feedback.isError ? (
              <AlertCircle className="h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            )}
            <span>{feedback.msg}</span>
          </div>
        )}

        {/* Dedicated Tab Navigation Bar */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200"
          role="tablist"
          aria-label="Manager dashboard sections"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            const activeBorder =
              tab.id === 'schoolFees'
                ? 'border-[#0F2942]'
                : 'border-[#0D7A5F]';
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-t-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                  active
                    ? `bg-white text-[#0F2942] ${activeBorder}`
                    : 'text-slate-600 border-transparent hover:text-[#0F2942] hover:bg-white/60'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Tab Content */}
        {activeTab === 'notices' && (
          <AdminNoticesTab
            notices={data.notices}
            onSaveNotice={onSaveNotice}
            onDeleteNotice={onDeleteNotice}
            onFeedback={showFeedback}
          />
        )}
        {activeTab === 'gallery' && (
          <AdminGalleryTab
            gallery={data.gallery}
            onAddItem={onAddGalleryItem}
            onDeleteItem={onDeleteGalleryItem}
            onFeedback={showFeedback}
          />
        )}
        {activeTab === 'schoolFees' && (
          <AdminFeesTab
            mode="school"
            schoolFees={data.schoolFees}
            academyFees={data.academyFees}
            onUpdateSchoolFees={onUpdateSchoolFees}
            onUpdateAcademyFees={onUpdateAcademyFees}
            onSwitchMode={(next) =>
              setActiveTab(next === 'school' ? 'schoolFees' : 'academyFees')
            }
            onFeedback={showFeedback}
          />
        )}
        {activeTab === 'academyFees' && (
          <AdminFeesTab
            mode="academy"
            schoolFees={data.schoolFees}
            academyFees={data.academyFees}
            onUpdateSchoolFees={onUpdateSchoolFees}
            onUpdateAcademyFees={onUpdateAcademyFees}
            onSwitchMode={(next) =>
              setActiveTab(next === 'school' ? 'schoolFees' : 'academyFees')
            }
            onFeedback={showFeedback}
          />
        )}
        {activeTab === 'faculty' && (
          <AdminFacultyTab
            principal={data.principal}
            teachers={data.teachers}
            onUpdatePrincipal={onUpdatePrincipal}
            onSaveTeacher={onSaveTeacher}
            onDeleteTeacher={onDeleteTeacher}
            onFeedback={showFeedback}
          />
        )}
        {activeTab === 'branding' && (
          <AdminBrandingTab
            settings={data.settings}
            onUpdateSettings={onUpdateSettings}
            onFeedback={showFeedback}
          />
        )}
        {activeTab === 'settings' && (
          <AdminSettingsTab
            settings={data.settings}
            onUpdateSettings={onUpdateSettings}
            onResetAllData={onResetAllData}
            onFeedback={showFeedback}
          />
        )}
      </div>
    </main>
  );
}
