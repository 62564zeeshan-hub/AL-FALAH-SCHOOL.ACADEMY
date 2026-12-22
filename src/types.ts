export type PortalTarget = 'school' | 'academy' | 'both';
export type PortalView = 'home' | 'school' | 'academy' | 'admin';

export type NoticeCategory =
  | 'Urgent Notice'
  | 'Holiday'
  | 'Event'
  | 'Exam'
  | 'General'
  | 'Poster/Design';

export type GalleryCategory =
  | 'School Events'
  | 'Academy Students'
  | 'Academy Books';

export interface Notice {
  id: string;
  target: PortalTarget;
  category: NoticeCategory;
  title: string;
  message: string;
  dateTime: string;
  imageUrl?: string;
}

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  caption: string;
  imageUrl: string;
  dateAdded: string;
}

export interface SchoolFeeRow {
  id: string;
  className: string;
  monthlyFee: string;
  admissionFee: string;
  notes: string;
}

export interface AcademyFeeRow {
  id: string;
  programName: string;
  subjectFee: string;
  batchDetails: string;
}

export interface SocialLinks {
  facebook: string;
  instagram: string;
  youtube: string;
}

export interface InstitutionSettings {
  name: string;
  address: string;
  schoolTimings: string;
  academyTimings: string;
  whatsappNumber: string;
  customLogoUrl: string | null;
  socialLinks: SocialLinks;
  managerPassword: string;
}

export interface PrincipalProfile {
  name: string;
  designation: string;
  message: string;
  photoUrl: string;
}

export interface Teacher {
  id: string;
  name: string;
  target: PortalTarget;
  subjects: string;
  classesTaught: string;
  photoUrl?: string;
}

export interface AppData {
  settings: InstitutionSettings;
  principal: PrincipalProfile;
  teachers: Teacher[];
  notices: Notice[];
  gallery: GalleryItem[];
  schoolFees: SchoolFeeRow[];
  academyFees: AcademyFeeRow[];
}

export interface AdmissionInquiryForm {
  studentName: string;
  fatherName: string;
  phoneNumber: string;
  portal: 'School' | 'Academy';
  desiredClass: string;
  message: string;
}
