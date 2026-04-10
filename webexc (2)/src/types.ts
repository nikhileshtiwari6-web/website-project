export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  benefits: string[];
  image: string;
}

export interface Result {
  id: string;
  studentName: string;
  marks: string;
  photo: string;
  year: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'classroom' | 'event' | 'activity';
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  category: 'announcement' | 'exam-tips' | 'notice' | 'update';
}

export interface StudyMaterial {
  id: string;
  title: string;
  description: string;
  fileUrl: string;
  type: 'pdf' | 'notes' | 'assignment';
  class: string;
}

export interface AdmissionEnquiry {
  name: string;
  class: string;
  courseInterested: string;
  phone: string;
  message: string;
  timestamp: any;
}

export interface OnlineAdmission {
  studentName: string;
  fatherName: string;
  class: string;
  course: string;
  phone: string;
  email: string;
  address: string;
  timestamp: any;
}
