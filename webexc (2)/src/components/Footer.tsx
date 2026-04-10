import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-blue-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Institute Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <img 
                src="/logo.png" 
                alt="Ankuram Learning Point" 
                className="w-12 h-12 object-contain bg-white rounded-lg p-1"
                referrerPolicy="no-referrer"
              />
              <div>
                <h2 className="text-xl font-bold leading-none">Ankuram</h2>
                <p className="text-[10px] text-blue-300 font-medium uppercase tracking-wider">Learning Point</p>
              </div>
            </div>
            <p className="text-blue-100 text-sm mb-6 leading-relaxed">
              Where Knowledge Sprouts. Providing quality education with a focus on conceptual clarity and academic excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-400 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-blue-800 pb-2">Quick Links</h3>
            <ul className="space-y-3 text-sm text-blue-100">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/results" className="hover:text-white transition-colors">Student Results</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog / Notices</Link></li>
              <li><Link to="/admission" className="hover:text-white transition-colors">Admission Form</Link></li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-blue-800 pb-2">Courses</h3>
            <ul className="space-y-3 text-sm text-blue-100">
              <li>Class 8 - 10 (All Subjects)</li>
              <li>Class 11 - 12 (Maths / Chemistry)</li>
              <li>IIT-JEE Preparation</li>
              <li>NEET Preparation</li>
              <li>Spoken English</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-blue-800 pb-2">Contact Us</h3>
            <ul className="space-y-4 text-sm text-blue-100">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-blue-400 shrink-0" />
                <span>A-91, A Block, Janta Colony, Rajouri Garden, New Delhi – 110027</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-blue-400 shrink-0" />
                <span>+91 9911510933</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-blue-400 shrink-0" />
                <span>gaurav.verma1078@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-800 pt-8 text-center text-sm text-blue-300">
          <p>© 2026 Ankuram Learning Point. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
