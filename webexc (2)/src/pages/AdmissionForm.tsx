import { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { CheckCircle, Send, User, Phone, Mail, MapPin, BookOpen, GraduationCap } from 'lucide-react';
import { cn } from '../lib/utils';

export function AdmissionForm() {
  const [activeForm, setActiveForm] = useState<'enquiry' | 'online'>('enquiry');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [enquiryData, setEnquiryData] = useState({
    name: '',
    class: '',
    courseInterested: '',
    phone: '',
    message: ''
  });

  const [admissionData, setAdmissionData] = useState({
    studentName: '',
    fatherName: '',
    class: '',
    course: '',
    phone: '',
    email: '',
    address: ''
  });

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'enquiries'), {
        ...enquiryData,
        timestamp: serverTimestamp()
      });
      setIsSubmitted(true);
      setEnquiryData({ name: '', class: '', courseInterested: '', phone: '', message: '' });
    } catch (error) {
      console.error('Error submitting enquiry:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAdmissionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'admissions'), {
        ...admissionData,
        timestamp: serverTimestamp()
      });
      setIsSubmitted(true);
      setAdmissionData({ studentName: '', fatherName: '', class: '', course: '', phone: '', email: '', address: '' });
    } catch (error) {
      console.error('Error submitting admission:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="pt-24 pb-48 px-4">
        <div className="max-w-md mx-auto bg-white p-12 rounded-3xl shadow-2xl text-center border border-blue-50">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-8">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-3xl font-bold text-blue-900 mb-4">Submission Successful!</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Your admission request has been submitted successfully. Our team will contact you soon.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-all"
          >
            Submit Another Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Admissions"
          title="Join Ankuram Learning Point"
          description="Start your journey towards academic excellence. Choose the form that best suits your needs."
        />

        {/* Form Toggler */}
        <div className="flex justify-center mb-16">
          <div className="bg-gray-100 p-1 rounded-2xl inline-flex">
            <button
              onClick={() => setActiveForm('enquiry')}
              className={cn(
                'px-8 py-3 rounded-xl text-sm font-bold transition-all',
                activeForm === 'enquiry' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-blue-600'
              )}
            >
              Admission Enquiry
            </button>
            <button
              onClick={() => setActiveForm('online')}
              className={cn(
                'px-8 py-3 rounded-xl text-sm font-bold transition-all',
                activeForm === 'online' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-blue-600'
              )}
            >
              Online Admission Form
            </button>
          </div>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-blue-600 p-8 text-white text-center">
            <h4 className="text-2xl font-bold mb-2">
              {activeForm === 'enquiry' ? 'Quick Enquiry' : 'Registration Form'}
            </h4>
            <p className="text-blue-100 text-sm">Please fill in the details correctly.</p>
          </div>

          <div className="p-8 lg:p-12">
            {activeForm === 'enquiry' ? (
              <form onSubmit={handleEnquirySubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center">
                      <User size={16} className="mr-2 text-blue-600" /> Name
                    </label>
                    <input
                      required
                      type="text"
                      value={enquiryData.name}
                      onChange={(e) => setEnquiryData({ ...enquiryData, name: e.target.value })}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center">
                      <GraduationCap size={16} className="mr-2 text-blue-600" /> Class
                    </label>
                    <input
                      required
                      type="text"
                      value={enquiryData.class}
                      onChange={(e) => setEnquiryData({ ...enquiryData, class: e.target.value })}
                      placeholder="e.g. Class 10"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center">
                      <BookOpen size={16} className="mr-2 text-blue-600" /> Course Interested
                    </label>
                    <select
                      required
                      value={enquiryData.courseInterested}
                      onChange={(e) => setEnquiryData({ ...enquiryData, courseInterested: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select a course</option>
                      <option value="Class 8-10">Class 8-10 (All Subjects)</option>
                      <option value="Class 11-12">Class 11-12 (Maths/Chemistry)</option>
                      <option value="IIT-JEE">IIT-JEE Preparation</option>
                      <option value="NEET">NEET Preparation</option>
                      <option value="Spoken English">Spoken English</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center">
                      <Phone size={16} className="mr-2 text-blue-600" /> Phone Number
                    </label>
                    <input
                      required
                      type="tel"
                      value={enquiryData.phone}
                      onChange={(e) => setEnquiryData({ ...enquiryData, phone: e.target.value })}
                      placeholder="Enter mobile number"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Message (Optional)</label>
                  <textarea
                    rows={4}
                    value={enquiryData.message}
                    onChange={(e) => setEnquiryData({ ...enquiryData, message: e.target.value })}
                    placeholder="Any specific questions or requirements?"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>
                </div>
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg flex items-center justify-center disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting...' : 'Send Enquiry'}
                  <Send size={18} className="ml-2" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleAdmissionSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center">
                      <User size={16} className="mr-2 text-blue-600" /> Student Name
                    </label>
                    <input
                      required
                      type="text"
                      value={admissionData.studentName}
                      onChange={(e) => setAdmissionData({ ...admissionData, studentName: e.target.value })}
                      placeholder="Full name of student"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center">
                      <User size={16} className="mr-2 text-blue-600" /> Father's Name
                    </label>
                    <input
                      required
                      type="text"
                      value={admissionData.fatherName}
                      onChange={(e) => setAdmissionData({ ...admissionData, fatherName: e.target.value })}
                      placeholder="Full name of father"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center">
                      <GraduationCap size={16} className="mr-2 text-blue-600" /> Class
                    </label>
                    <input
                      required
                      type="text"
                      value={admissionData.class}
                      onChange={(e) => setAdmissionData({ ...admissionData, class: e.target.value })}
                      placeholder="e.g. Class 12"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center">
                      <BookOpen size={16} className="mr-2 text-blue-600" /> Course
                    </label>
                    <input
                      required
                      type="text"
                      value={admissionData.course}
                      onChange={(e) => setAdmissionData({ ...admissionData, course: e.target.value })}
                      placeholder="e.g. IIT-JEE"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center">
                      <Phone size={16} className="mr-2 text-blue-600" /> Phone Number
                    </label>
                    <input
                      required
                      type="tel"
                      value={admissionData.phone}
                      onChange={(e) => setAdmissionData({ ...admissionData, phone: e.target.value })}
                      placeholder="Mobile number"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center">
                      <Mail size={16} className="mr-2 text-blue-600" /> Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={admissionData.email}
                      onChange={(e) => setAdmissionData({ ...admissionData, email: e.target.value })}
                      placeholder="Email for communication"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center">
                    <MapPin size={16} className="mr-2 text-blue-600" /> Residential Address
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={admissionData.address}
                    onChange={(e) => setAdmissionData({ ...admissionData, address: e.target.value })}
                    placeholder="Full residential address"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>
                </div>
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg flex items-center justify-center disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Admission Form'}
                  <Send size={18} className="ml-2" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
