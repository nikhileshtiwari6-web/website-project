import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Popular
        </div>
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
        
        <div className="flex items-center text-gray-500 text-sm mb-4">
          <Clock size={16} className="mr-2 text-blue-500" />
          <span>{course.duration}</span>
        </div>

        <div className="space-y-2 mb-6 flex-grow">
          {course.benefits.slice(0, 3).map((benefit, index) => (
            <div key={index} className="flex items-start text-xs text-gray-600">
              <CheckCircle size={14} className="mr-2 text-green-500 mt-0.5 shrink-0" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        <Link
          to="/admission"
          className="w-full bg-blue-50 text-blue-600 font-bold py-3 rounded-xl text-center hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center justify-center group"
        >
          Enroll Now
          <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
