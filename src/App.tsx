/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import {
  AcademyFeeRow,
  AppData,
  GalleryItem,
  InstitutionSettings,
  Notice,
  PortalView,
  PrincipalProfile,
  SchoolFeeRow,
  Teacher,
} from './types';
import { INITIAL_APP_DATA } from './data/initialData';
import { loadAppData, saveAppData } from './utils/storage';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeLanding } from './components/HomeLanding';
import { SchoolPortal } from './components/SchoolPortal';
import { AcademyPortal } from './components/AcademyPortal';
import { ManagerDashboard } from './components/ManagerDashboard';
import { ManagerLoginModal } from './components/ManagerLoginModal';
import { AdmissionModal } from './components/AdmissionModal';
import { LightboxItem, LightboxModal } from './components/LightboxModal';

export default function App() {
  const [data, setData] = useState<AppData>(() => loadAppData());
  const [storageError, setStorageError] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<PortalView>('home');
  const [isManagerUnlocked, setIsManagerUnlocked] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(() => {
    const path = window.location.pathname.toLowerCase();
    return path === '/login' || path === '/admin' || path === '/manager';
  });
  const [admissionModalState, setAdmissionModalState] = useState<{
    open: boolean;
    defaultPortal: 'School' | 'Academy';
  }>({ open: false, defaultPortal: 'School' });
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  useEffect(() => {
    const result = saveAppData(data);
    if (!result.ok) {
      setStorageError(result.error ?? 'Could not persist changes.');
    } else {
      setStorageError(null);
    }
  }, [data]);

  const navigate = (view: PortalView) => {
    if (view === 'admin' && !isManagerUnlocked) {
      setLoginModalOpen(true);
      return;
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAdmissions = (defaultPortal?: 'School' | 'Academy') => {
    const fallback = currentView === 'academy' ? 'Academy' : 'School';
    setAdmissionModalState({
      open: true,
      defaultPortal: defaultPortal ?? fallback,
    });
  };

  const handleLoginSuccess = () => {
    setLoginModalOpen(false);
    setIsManagerUnlocked(true);
    setCurrentView('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setIsManagerUnlocked(false);
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Data mutations (only reachable through unlocked ManagerDashboard)
  const handleSaveNotice = (notice: Notice) => {
    setData((prev) => {
      const exists = prev.notices.some((n) => n.id === notice.id);
      return {
        ...prev,
        notices: exists
          ? prev.notices.map((n) => (n.id === notice.id ? notice : n))
          : [notice, ...prev.notices],
      };
    });
  };

  const handleDeleteNotice = (id: string) => {
    setData((prev) => ({
      ...prev,
      notices: prev.notices.filter((n) => n.id !== id),
    }));
  };

  const handleAddGalleryItem = (item: GalleryItem) => {
    setData((prev) => ({
      ...prev,
      gallery: [item, ...prev.gallery],
    }));
  };

  const handleDeleteGalleryItem = (id: string) => {
    setData((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((g) => g.id !== id),
    }));
  };

  const handleUpdateSchoolFees = (rows: SchoolFeeRow[]) => {
    setData((prev) => ({ ...prev, schoolFees: rows }));
  };

  const handleUpdateAcademyFees = (rows: AcademyFeeRow[]) => {
    setData((prev) => ({ ...prev, academyFees: rows }));
  };

  const handleUpdatePrincipal = (principal: PrincipalProfile) => {
    setData((prev) => ({ ...prev, principal }));
  };

  const handleSaveTeacher = (teacher: Teacher) => {
    setData((prev) => {
      const exists = prev.teachers.some((t) => t.id === teacher.id);
      return {
        ...prev,
        teachers: exists
          ? prev.teachers.map((t) => (t.id === teacher.id ? teacher : t))
          : [...prev.teachers, teacher],
      };
    });
  };

  const handleDeleteTeacher = (id: string) => {
    setData((prev) => ({
      ...prev,
      teachers: prev.teachers.filter((t) => t.id !== id),
    }));
  };

  const handleUpdateSettings = (patch: Partial<InstitutionSettings>) => {
    setData((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
      },
    }));
  };

  const handleResetAllData = () => {
    setData(INITIAL_APP_DATA);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F2942]">
      <Header
        settings={data.settings}
        currentView={currentView}
        isManagerUnlocked={isManagerUnlocked}
        onNavigate={navigate}
        onOpenLogin={() => setLoginModalOpen(true)}
        onOpenAdmissions={() => openAdmissions()}
      />

      {storageError && (
        <div
          role="alert"
          className="bg-red-50 border-b border-red-200 px-4 py-2.5 text-xs font-medium text-red-800 flex items-center justify-center gap-2"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{storageError}</span>
        </div>
      )}

      {currentView === 'home' && (
        <HomeLanding
          settings={data.settings}
          principal={data.principal}
          notices={data.notices}
          onEnterPortal={navigate}
          onOpenAdmissions={openAdmissions}
        />
      )}

      {currentView === 'school' && (
        <SchoolPortal
          data={data}
          onBackHome={() => navigate('home')}
          onSwitchToAcademy={() => navigate('academy')}
          onOpenAdmissions={openAdmissions}
          onOpenLightbox={setLightboxItem}
        />
      )}

      {currentView === 'academy' && (
        <AcademyPortal
          data={data}
          onBackHome={() => navigate('home')}
          onSwitchToSchool={() => navigate('school')}
          onOpenAdmissions={openAdmissions}
          onOpenLightbox={setLightboxItem}
        />
      )}

      {currentView === 'admin' && isManagerUnlocked && (
        <ManagerDashboard
          data={data}
          onSaveNotice={handleSaveNotice}
          onDeleteNotice={handleDeleteNotice}
          onAddGalleryItem={handleAddGalleryItem}
          onDeleteGalleryItem={handleDeleteGalleryItem}
          onUpdateSchoolFees={handleUpdateSchoolFees}
          onUpdateAcademyFees={handleUpdateAcademyFees}
          onUpdatePrincipal={handleUpdatePrincipal}
          onSaveTeacher={handleSaveTeacher}
          onDeleteTeacher={handleDeleteTeacher}
          onUpdateSettings={handleUpdateSettings}
          onResetAllData={handleResetAllData}
          onLogout={handleLogout}
          onBackHome={() => navigate('home')}
        />
      )}

      <Footer settings={data.settings} onNavigate={navigate} />

      {/* In-page React Modal for Manager Login (no backend route navigation) */}
      <ManagerLoginModal
        isOpen={loginModalOpen}
        expectedPassword={data.settings.managerPassword}
        onSuccess={handleLoginSuccess}
        onClose={() => setLoginModalOpen(false)}
      />

      {/* Online Admission Inquiry Form (WhatsApp Integration) */}
      <AdmissionModal
        isOpen={admissionModalState.open}
        defaultPortal={admissionModalState.defaultPortal}
        settings={data.settings}
        onClose={() =>
          setAdmissionModalState((prev) => ({ ...prev, open: false }))
        }
      />

      {/* Full-size Image Lightbox */}
      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
