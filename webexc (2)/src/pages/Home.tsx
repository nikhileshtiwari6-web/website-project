import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle, Star, Users, BookOpen, Award, MessageSquare, Phone, Clock } from 'lucide-react';
import { CourseCard } from '../components/CourseCard';
import { Course, Result, BlogPost } from '../types';
import { db } from '../firebase';
import { collection, query, limit, onSnapshot, orderBy } from 'firebase/firestore';

const coursesData: Course[] = [
  {
    id: '1',
    title: 'Class 8 - 10 (All Subjects)',
    description: 'Comprehensive coaching for all subjects with focus on building strong foundations.',
    duration: '1 Year Program',
    benefits: ['Conceptual Clarity', 'Regular Tests', 'Personalized Attention', 'Doubt Clearing Sessions'],
    image: '/course1.jpg'
  },
  {
    id: '2',
    title: 'Class 11 - 12 (Maths / Chemistry)',
    description: 'Specialized coaching for senior secondary students focusing on board exams and competitive basics.',
    duration: '1 Year Program',
    benefits: ['Expert Faculty', 'Detailed Study Material', 'Mock Exams', 'Performance Tracking'],
    image: 'https://picsum.photos/seed/science-lab/800/600'
  },
  {
    id: '3',
    title: 'IIT-JEE Preparation',
    description: 'Intensive coaching for engineering aspirants with advanced problem-solving techniques.',
    duration: '2 Year Integrated',
    benefits: ['Advanced Problem Solving', 'All India Test Series', 'Concept Mapping', 'Time Management Skills'],
    image: 'https://picsum.photos/seed/engineering-student/800/600'
  }
];

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'Class 12 Student',
    content: 'Ankuram Learning Point has completely changed my approach towards Chemistry. Gaurav Sir makes complex topics so easy to understand.',
    rating: 5
  },
  {
    name: 'Priya Verma',
    role: 'IIT-JEE Aspirant',
    content: 'The study material and regular tests helped me identify my weak areas and improve significantly. Highly recommended!',
    rating: 5
  },
  {
    name: 'Amit Kumar',
    role: 'Parent',
    content: 'We have seen a remarkable improvement in our son\'s grades since he joined Ankuram. The teachers are very dedicated.',
    rating: 5
  }
];

export function Home() {
  const [results, setResults] = useState<Result[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);

  useEffect(() => {
    const resultsQuery = query(collection(db, 'results'), limit(4));
    const unsubscribeResults = onSnapshot(resultsQuery, (snapshot) => {
      setResults(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Result)));
    });

    const blogsQuery = query(collection(db, 'blog'), orderBy('date', 'desc'), limit(3));
    const unsubscribeBlogs = onSnapshot(blogsQuery, (snapshot) => {
      setBlogs(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost)));
    });

    return () => {
      unsubscribeResults();
      unsubscribeBlogs();
    };
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute bottom-20 right-10 w-64 h-64 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-bold mb-6">
                <Star size={16} className="mr-2 fill-blue-700" />
                Best Coaching Institute in Rajouri Garden
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-blue-900 leading-tight mb-6">
                Where <span className="text-blue-600">Knowledge</span> Sprouts
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-xl">
                Empowering students with conceptual clarity and academic excellence. Join Ankuram Learning Point to achieve your academic goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/admission"
                  className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200 flex items-center justify-center"
                >
                  Apply for Admission
                  <ArrowRight size={20} className="ml-2" />
                </Link>
                <a
                  href="https://wa.me/919911200878"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-green-600 transition-all shadow-lg hover:shadow-green-200 flex items-center justify-center"
                >
                  <MessageSquare size={20} className="mr-2" />
                  Contact on WhatsApp
                </a>
              </div>
              <div className="mt-12 flex items-center space-x-8">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <img
                      key={i}
                      src={`https://i.pravatar.cc/100?img=${i + 10}`}
                      alt="Student"
                      className="w-12 h-12 rounded-full border-4 border-white"
                    />
                  ))}
                </div>
                <div>
                  <p className="text-sm font-bold text-blue-900">500+ Students</p>
                  <p className="text-xs text-gray-500">Trusted by parents and students</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden bg-white p-8 shadow-2xl border-8 border-white flex items-center justify-center min-h-[400px]">
                <img
                  src="/logo.png"
                  alt="Ankuram Learning Point Logo"
                  className="w-full h-auto max-w-md"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-xl z-20 hidden md:block"
              >
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-2 rounded-lg text-green-600">
                    <Award size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Success Rate</p>
                    <p className="text-lg font-bold text-gray-900">98%</p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -bottom-10 -left-10 bg-white p-4 rounded-2xl shadow-xl z-20 hidden md:block"
              >
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                    <Users size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Expert Faculty</p>
                    <p className="text-lg font-bold text-gray-900">15+ Years</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold mb-2">10+</p>
              <p className="text-blue-300 text-sm uppercase tracking-wider">Years Excellence</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">1000+</p>
              <p className="text-blue-300 text-sm uppercase tracking-wider">Students Taught</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">50+</p>
              <p className="text-blue-300 text-sm uppercase tracking-wider">IIT/NEET Selections</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">100%</p>
              <p className="text-blue-300 text-sm uppercase tracking-wider">Dedication</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-blue-600 font-bold text-lg mb-4 uppercase tracking-widest">About Ankuram</h2>
              <h3 className="text-4xl font-bold text-blue-900 mb-6 leading-tight">
                Nurturing Minds, <br />Building Futures
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Ankuram Learning Point is a premier coaching institute dedicated to providing high-quality education to students from Class 8 to 12. Our teaching philosophy centers on conceptual clarity, critical thinking, and personalized attention.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  'Expert faculty with years of experience',
                  'Comprehensive study material and regular testing',
                  'Focus on both board exams and competitive preparation',
                  'Modern teaching methodologies (Online/Offline/Hybrid)'
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <CheckCircle className="text-green-500" size={20} />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="inline-flex items-center text-blue-600 font-bold hover:text-blue-700 transition-colors"
              >
                Learn More About Us
                <ArrowRight size={20} className="ml-2" />
              </Link>
            </div>
            <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
              <img
                src="https://picsum.photos/seed/study-group/400/500"
                alt="Classroom"
                className="rounded-2xl shadow-lg mt-8"
                referrerPolicy="no-referrer"
              />
              <img
                src="https://picsum.photos/seed/student-success/400/500"
                alt="Students"
                className="rounded-2xl shadow-lg"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-600 font-bold text-lg mb-4 uppercase tracking-widest">Our Programs</h2>
            <h3 className="text-4xl font-bold text-blue-900 mb-4">Courses Offered</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer a wide range of courses tailored to meet the academic needs of students at different levels.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coursesData.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/courses"
              className="inline-flex items-center bg-white border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-blue-600 hover:text-white transition-all"
            >
              View All Courses
              <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Batch Timing Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center space-x-6">
              <div className="bg-white/20 p-4 rounded-2xl">
                <Clock size={48} />
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-2">Flexible Batch Timings</h3>
                <p className="text-blue-100 text-lg">Subject-wise slots available from 3:00 PM – 9:00 PM</p>
              </div>
            </div>
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition-all shadow-lg"
            >
              Check Availability
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h2 className="text-blue-600 font-bold text-lg mb-4 uppercase tracking-widest">Why Choose Us</h2>
              <h3 className="text-4xl font-bold text-blue-900 mb-6">What Makes Us Different?</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We don't just teach; we inspire. Our holistic approach ensures that every student reaches their full potential.
              </p>
              <img
                src="https://picsum.photos/seed/student-learning/500/400"
                alt="Why Us"
                className="rounded-2xl shadow-xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { icon: <Users />, title: 'Small Batch Size', desc: 'Ensuring personalized attention to every student for better learning.' },
                { icon: <BookOpen />, title: 'Quality Material', desc: 'Curated study materials that simplify complex concepts.' },
                { icon: <Star />, title: 'Expert Faculty', desc: 'Learn from the best educators with proven track records.' },
                { icon: <MessageSquare />, title: 'Doubt Sessions', desc: 'Dedicated time for solving individual student queries.' },
                { icon: <Award />, title: 'Regular Testing', desc: 'Weekly and monthly assessments to track progress.' },
                { icon: <Phone />, title: 'Parent Updates', desc: 'Regular communication with parents about student performance.' }
              ].map((feature, i) => (
                <div key={i} className="p-8 bg-gray-50 rounded-2xl hover:bg-blue-50 transition-colors group">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    {feature.icon}
                  </div>
                  <h4 className="text-xl font-bold text-blue-900 mb-3">{feature.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results Preview */}
      <section className="py-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-600 font-bold text-lg mb-4 uppercase tracking-widest">Our Pride</h2>
            <h3 className="text-4xl font-bold text-blue-900 mb-4">Student Results</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Celebrating the hard work and success of our brilliant students.
            </p>
          </div>
          
          {results.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {results.map((result) => (
                <div key={result.id} className="bg-white p-6 rounded-2xl shadow-md text-center border border-gray-100">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-blue-100">
                    <img src={result.photo} alt={result.studentName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <h4 className="text-lg font-bold text-blue-900">{result.studentName}</h4>
                  <p className="text-blue-600 font-bold text-xl mb-1">{result.marks}</p>
                  <p className="text-gray-500 text-xs uppercase tracking-wider">{result.year}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-3xl shadow-sm italic text-gray-400">
              Results will be updated soon...
            </div>
          )}
          
          <div className="mt-12 text-center">
            <Link to="/results" className="text-blue-600 font-bold hover:underline">View All Results</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-600 font-bold text-lg mb-4 uppercase tracking-widest">Testimonials</h2>
            <h3 className="text-4xl font-bold text-blue-900 mb-4">What Our Students Say</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-gray-50 p-8 rounded-3xl relative">
                <div className="flex mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic leading-relaxed">"{t.content}"</p>
                <div>
                  <p className="font-bold text-blue-900">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
                <div className="absolute -top-4 -right-4 text-blue-100 opacity-50">
                  <MessageSquare size={64} fill="currentColor" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-blue-600 font-bold text-lg mb-4 uppercase tracking-widest">Stay Updated</h2>
              <h3 className="text-4xl font-bold text-blue-900">Latest Blog & Notices</h3>
            </div>
            <Link
              to="/blog"
              className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-700 transition-all"
            >
              View All Posts
            </Link>
          </div>
          
          {blogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {blogs.map((blog) => (
                <div key={blog.id} className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 flex flex-col">
                  <div className="p-6 flex-grow">
                    <div className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-3">{blog.category}</div>
                    <h4 className="text-xl font-bold text-blue-900 mb-3">{blog.title}</h4>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-4">{blog.content}</p>
                  </div>
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                    <span className="text-xs text-gray-500">{blog.date}</span>
                    <Link to="/blog" className="text-blue-600 text-xs font-bold hover:underline">Read More</Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-3xl shadow-sm italic text-gray-400">
              No recent updates. Check back later!
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
            Ready to Start Your Academic Journey?
          </h2>
          <p className="text-blue-100 text-xl mb-12 leading-relaxed">
            Join Ankuram Learning Point today and experience the difference in your learning. Admissions are now open for the new session.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/admission"
              className="bg-white text-blue-900 px-10 py-5 rounded-full text-xl font-bold hover:bg-blue-50 transition-all shadow-2xl"
            >
              Apply for Admission
            </Link>
            <Link
              to="/contact"
              className="bg-transparent border-2 border-white text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-white hover:text-blue-900 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
