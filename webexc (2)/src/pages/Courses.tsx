import { SectionHeader } from '../components/SectionHeader';
import { CourseCard } from '../components/CourseCard';
import { Course } from '../types';

const allCourses: Course[] = [
  {
    id: '1',
    title: 'Class 8 - All Subjects',
    description: 'Building strong foundations for junior secondary students with comprehensive coverage of all subjects.',
    duration: '1 Year Program',
    benefits: ['Conceptual Clarity', 'Regular Tests', 'Personalized Attention', 'Doubt Clearing Sessions'],
    image: '/course1.jpg'
  },
  {
    id: '2',
    title: 'Class 9 - All Subjects',
    description: 'Preparing students for the challenges of secondary education with focused teaching and regular assessments.',
    duration: '1 Year Program',
    benefits: ['Detailed Study Material', 'Weekly Tests', 'Performance Tracking', 'Foundation for Class 10'],
    image: 'https://picsum.photos/seed/classroom-9/800/600'
  },
  {
    id: '3',
    title: 'Class 10 - All Subjects',
    description: 'Intensive coaching for board exams with focus on scoring high and building strong basics.',
    duration: '1 Year Program',
    benefits: ['Board Exam Strategies', 'Previous Year Papers', 'Mock Exams', 'Stress Management'],
    image: 'https://picsum.photos/seed/classroom-10/800/600'
  },
  {
    id: '4',
    title: 'Class 11 - Chemistry / Maths',
    description: 'Specialized coaching for senior secondary students focusing on conceptual depth in Chemistry and Maths.',
    duration: '1 Year Program',
    benefits: ['Expert Faculty', 'Advanced Concepts', 'Competitive Basics', 'Regular Assignments'],
    image: 'https://picsum.photos/seed/chemistry-11/800/600'
  },
  {
    id: '5',
    title: 'Class 12 - Chemistry / Maths',
    description: 'Focused coaching for board exams and competitive entrance tests with intensive practice.',
    duration: '1 Year Program',
    benefits: ['Board Exam Focus', 'Entrance Exam Prep', 'Detailed Analysis', 'Revision Batches'],
    image: 'https://picsum.photos/seed/maths-12/800/600'
  },
  {
    id: '6',
    title: 'IIT-JEE Preparation',
    description: 'Intensive coaching for engineering aspirants with advanced problem-solving techniques and strategies.',
    duration: '2 Year Integrated',
    benefits: ['Advanced Problem Solving', 'All India Test Series', 'Concept Mapping', 'Time Management Skills'],
    image: 'https://picsum.photos/seed/engineering-jee/800/600'
  },
  {
    id: '7',
    title: 'NEET Preparation',
    description: 'Comprehensive coaching for medical aspirants with focus on Biology, Physics, and Chemistry.',
    duration: '2 Year Integrated',
    benefits: ['In-depth Biology', 'Physics Problem Solving', 'Chemistry Mastery', 'Mock NEET Tests'],
    image: 'https://picsum.photos/seed/medical-neet/800/600'
  },
  {
    id: '8',
    title: 'Spoken English',
    description: 'Enhancing communication skills, vocabulary, and confidence for students and professionals.',
    duration: '3 Months Program',
    benefits: ['Fluency Practice', 'Vocabulary Building', 'Confidence Boosting', 'Group Discussions'],
    image: 'https://picsum.photos/seed/english-speaking/800/600'
  }
];

export function Courses() {
  return (
    <div className="pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Our Courses"
          title="Choose Your Path to Success"
          description="We offer a variety of programs designed to help students excel in their academic and competitive pursuits."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {/* Mode of Teaching */}
        <div className="mt-24 bg-blue-900 rounded-3xl p-12 text-white text-center">
          <h4 className="text-3xl font-bold mb-8">Mode of Teaching</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white/10 rounded-2xl backdrop-blur-sm">
              <h5 className="text-xl font-bold mb-2">Online Classes</h5>
              <p className="text-blue-200 text-sm">Learn from the comfort of your home with live interactive sessions.</p>
            </div>
            <div className="p-6 bg-white/10 rounded-2xl backdrop-blur-sm">
              <h5 className="text-xl font-bold mb-2">Offline Classes</h5>
              <p className="text-blue-200 text-sm">Traditional classroom learning at our Rajouri Garden campus.</p>
            </div>
            <div className="p-6 bg-white/10 rounded-2xl backdrop-blur-sm">
              <h5 className="text-xl font-bold mb-2">Hybrid Mode</h5>
              <p className="text-blue-200 text-sm">Best of both worlds - combine online and offline learning.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
