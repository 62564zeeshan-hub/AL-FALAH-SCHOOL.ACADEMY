import { AppData } from '../types';

export const CAMPUS_IMAGES = {
  schoolHero: '/src/assets/images/school_classroom_learning_1797947645028.jpg',
  academyHero: '/src/assets/images/academy_portal_library_1797947643905.jpg',
  scienceFair: '/src/assets/images/school_event_assembly_1797947645588.jpg',
  academyBooks: '/src/assets/images/academy_books_materials_1797947644598.jpg',
  academyAwards: '/src/assets/images/academy_top_students_1797947644992.jpg',
  principalPortrait: '/src/assets/images/principal_portrait_1797948904183.jpg',
  teacherSchoolFemale: '/src/assets/images/teacher_school_female_1797948904581.jpg',
  teacherSchoolMale: '/src/assets/images/teacher_school_male_1797948906921.jpg',
  teacherAcademyMale: '/src/assets/images/teacher_academy_male_1797948904516.jpg',
  teacherAcademyFemale: '/src/assets/images/teacher_academy_female_1797948906764.jpg',
} as const;

export const QUICK_NOTICE_TEMPLATES = [
  {
    label: 'Rain / Climate Holiday',
    category: 'Holiday' as const,
    title: 'Campus Closed — Weather Advisory',
    message:
      'The school/academy remains closed today due to climate changes and heavy rain. Online homework guidelines will be shared with parents via WhatsApp. Stay safe.',
  },
  {
    label: 'Term Exam Schedule',
    category: 'Exam' as const,
    title: 'Upcoming Monthly & Term Assessment',
    message:
      'Monthly assessments will commence from Monday at 8:30 AM sharp. Students are advised to bring complete stationery and revise the syllabus shared in class.',
  },
  {
    label: 'Admissions Open',
    category: 'General' as const,
    title: 'New Session Admissions Now Open',
    message:
      'Admissions are now open for the upcoming academic session across Playgroup to Matric and Academy evening batches. Visit the campus office or inquire on WhatsApp.',
  },
  {
    label: 'Parent-Teacher Meeting',
    category: 'Event' as const,
    title: 'Parent-Teacher Consultation Day',
    message:
      'A Parent-Teacher Meeting is scheduled for this Saturday from 9:00 AM to 12:30 PM to discuss student attendance, progress reports, and academic goals.',
  },
];

export const INITIAL_APP_DATA: AppData = {
  settings: {
    name: 'AL-FALAH School & Academy',
    address: 'Talib Gunj Chowk, Raiwind Road, Lahore',
    schoolTimings: 'Mon–Sat · 8:00 AM – 1:30 PM',
    academyTimings: 'Mon–Sat · 3:30 PM – 8:30 PM (Evening & Test Shifts)',
    whatsappNumber: '923001234567',
    customLogoUrl: null,
    socialLinks: {
      facebook: '',
      instagram: '',
      youtube: '',
    },
    managerPassword: 'alfalah123',
  },
  principal: {
    name: 'Prof. Tariq Mahmood',
    designation: 'Principal & Managing Director · M.Sc, M.Ed',
    message:
      'At AL-FALAH School & Academy, we believe education builds both intellect and character. Our dedicated faculty partners closely with parents to nurture confident, disciplined learners prepared for board success and lifelong growth.',
    photoUrl: CAMPUS_IMAGES.principalPortrait,
  },
  teachers: [
    {
      id: 'tch-school-1',
      name: 'Ms. Ayesha Siddiqui',
      target: 'school',
      subjects: 'English & Early Literacy',
      classesTaught: 'Playgroup – Grade 5',
      photoUrl: CAMPUS_IMAGES.teacherSchoolFemale,
    },
    {
      id: 'tch-school-2',
      name: 'Mr. Kamran Qureshi',
      target: 'school',
      subjects: 'Science & Mathematics',
      classesTaught: 'Grade 6 – Matric (10th)',
      photoUrl: CAMPUS_IMAGES.teacherSchoolMale,
    },
    {
      id: 'tch-academy-1',
      name: 'Prof. Salman Akhtar',
      target: 'academy',
      subjects: 'Physics & Mathematics',
      classesTaught: '9th, 10th, FSc Pre-Engineering',
      photoUrl: CAMPUS_IMAGES.teacherAcademyMale,
    },
    {
      id: 'tch-academy-2',
      name: 'Dr. Hina Fatima',
      target: 'academy',
      subjects: 'Biology & Chemistry',
      classesTaught: '9th, 10th, FSc Pre-Medical & MDCAT',
      photoUrl: CAMPUS_IMAGES.teacherAcademyFemale,
    },
    {
      id: 'tch-both-1',
      name: 'Sir Bilal Ahmad',
      target: 'both',
      subjects: 'Computer Science & English Grammar',
      classesTaught: 'Grade 8 – 10th & ICS Part I–II',
    },
  ],
  notices: [
    {
      id: 'notice-welcome-school',
      target: 'school',
      category: 'General',
      title: 'Welcome to the New Academic Session',
      message:
        'AL-FALAH School System welcomes students and parents to a disciplined, value-based learning environment. Regular morning assembly begins at 7:55 AM sharp at our Raiwind Road campus.',
      dateTime: 'March 10, 2026 · 8:30 AM',
      imageUrl: CAMPUS_IMAGES.schoolHero,
    },
    {
      id: 'notice-school-science',
      target: 'school',
      category: 'Event',
      title: 'Annual Science & Arts Exhibition',
      message:
        'Students from Grade 4 through Matric will present working science models, botanical displays, and calligraphy artworks in the main hall this Friday. Parents are warmly invited between 10:00 AM and 1:00 PM.',
      dateTime: 'March 14, 2026 · 11:00 AM',
      imageUrl: CAMPUS_IMAGES.scienceFair,
    },
    {
      id: 'notice-welcome-academy',
      target: 'academy',
      category: 'Exam',
      title: 'Matric & FSc Test Session Schedule',
      message:
        'Chapter-wise and full-book grand tests for 9th, 10th, 1st Year, and 2nd Year begin next week. Marked papers and detailed feedback sheets will be issued within 48 hours of each assessment.',
      dateTime: 'March 12, 2026 · 4:15 PM',
      imageUrl: CAMPUS_IMAGES.academyBooks,
    },
    {
      id: 'notice-both-weather',
      target: 'both',
      category: 'Urgent Notice',
      title: 'Weather Advisory & Punctuality Reminder',
      message:
        'Parents are requested to check this notice board every morning before departure during heavy rain or severe fog days. Any sudden climate-related holiday will be posted here immediately.',
      dateTime: 'March 15, 2026 · 7:00 AM',
    },
  ],
  gallery: [
    {
      id: 'gal-school-1',
      category: 'School Events',
      caption: 'Annual Science Exhibition — Student project hall at our Raiwind Road campus',
      imageUrl: CAMPUS_IMAGES.scienceFair,
      dateAdded: 'March 2026',
    },
    {
      id: 'gal-school-2',
      category: 'School Events',
      caption: 'Quiet sunlit senior classroom prepared for morning lessons and discussions',
      imageUrl: CAMPUS_IMAGES.schoolHero,
      dateAdded: 'March 2026',
    },
    {
      id: 'gal-academy-books-1',
      category: 'Academy Books',
      caption: 'Recommended Physics, Chemistry, and Mathematics reference sets & solved notes',
      imageUrl: CAMPUS_IMAGES.academyBooks,
      dateAdded: 'March 2026',
    },
    {
      id: 'gal-academy-books-2',
      category: 'Academy Books',
      caption: 'Evening Academy reading hall stocked with past papers and entry test guides',
      imageUrl: CAMPUS_IMAGES.academyHero,
      dateAdded: 'March 2026',
    },
    {
      id: 'gal-academy-students-1',
      category: 'Academy Students',
      caption: 'Annual Merit Cup & Distinction Certificates awarded to top board performers',
      imageUrl: CAMPUS_IMAGES.academyAwards,
      dateAdded: 'February 2026',
    },
  ],
  schoolFees: [
    {
      id: 'sf-1',
      className: 'Playgroup – Prep',
      monthlyFee: 'Rs. 3,000',
      admissionFee: 'Rs. 5,000',
      notes: 'Activity-based early learning & phonics',
    },
    {
      id: 'sf-2',
      className: 'Grade 1 – Grade 5',
      monthlyFee: 'Rs. 3,800',
      admissionFee: 'Rs. 6,000',
      notes: 'Primary English, Urdu, Math, Science & Nazra',
    },
    {
      id: 'sf-3',
      className: 'Grade 6 – Grade 8',
      monthlyFee: 'Rs. 4,500',
      admissionFee: 'Rs. 7,000',
      notes: 'Middle wing with computer lab & weekly tests',
    },
    {
      id: 'sf-4',
      className: 'Grade 9 (Science / Arts)',
      monthlyFee: 'Rs. 5,500',
      admissionFee: 'Rs. 8,000',
      notes: 'Lahore Board syllabus preparation',
    },
    {
      id: 'sf-5',
      className: 'Grade 10 (Matric)',
      monthlyFee: 'Rs. 6,000',
      admissionFee: 'Rs. 8,000',
      notes: 'Full board preparation with mock exams',
    },
  ],
  academyFees: [
    {
      id: 'af-1',
      programName: '9th Class Coaching',
      subjectFee: 'Rs. 4,500 / month',
      batchDetails: 'Mon–Sat · 3:30 PM – 5:30 PM · Science & Computer groups',
    },
    {
      id: 'af-2',
      programName: '10th Class (Matric)',
      subjectFee: 'Rs. 5,000 / month',
      batchDetails: 'Mon–Sat · 3:30 PM – 6:00 PM · Past papers & weekly tests',
    },
    {
      id: 'af-3',
      programName: '1st Year (FSc / ICS / ICom)',
      subjectFee: 'Rs. 6,500 / month',
      batchDetails: 'Mon–Sat · 5:30 PM – 8:00 PM · All major subjects covered',
    },
    {
      id: 'af-4',
      programName: '2nd Year (FSc / ICS / ICom)',
      subjectFee: 'Rs. 7,000 / month',
      batchDetails: 'Mon–Sat · 5:30 PM – 8:30 PM · Conceptual + board revision',
    },
    {
      id: 'af-5',
      programName: 'Entry Test Preparation (MDCAT / ECAT)',
      subjectFee: 'Rs. 18,000 / session',
      batchDetails: 'Intensive 12-week batch · Full mock tests & notes included',
    },
  ],
};
