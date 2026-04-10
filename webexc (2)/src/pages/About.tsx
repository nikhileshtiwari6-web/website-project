import { motion } from 'motion/react';
import { SectionHeader } from '../components/SectionHeader';
import { CheckCircle, Award, Users, BookOpen, Star } from 'lucide-react';

export function About() {
  return (
    <div className="pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="About Us"
          title="Nurturing Minds, Building Futures"
          description="Ankuram Learning Point is more than just a coaching institute; it's a place where knowledge sprouts and students grow into confident achievers."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://picsum.photos/seed/about1/800/600"
              alt="Institute"
              className="rounded-3xl shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-100 rounded-full -z-10"></div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="text-2xl font-bold text-blue-900 mb-6">Our Introduction</h4>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Founded with the vision of providing quality education to every student, Ankuram Learning Point has established itself as a trusted name in Rajouri Garden, Delhi. We believe that every student has the potential to excel if given the right guidance and environment.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Our institute focuses on building a strong foundation from Class 8 onwards, ensuring that students are well-prepared for their board exams and future competitive challenges like IIT-JEE and NEET.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-blue-600 shrink-0" size={20} />
                <span className="text-gray-700 font-medium">Expert Faculty</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-blue-600 shrink-0" size={20} />
                <span className="text-gray-700 font-medium">Regular Tests</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-blue-600 shrink-0" size={20} />
                <span className="text-gray-700 font-medium">Doubt Sessions</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-blue-600 shrink-0" size={20} />
                <span className="text-gray-700 font-medium">Parent Updates</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Teaching Philosophy */}
        <div className="bg-blue-50 rounded-3xl p-12 mb-24">
          <div className="text-center mb-12">
            <h4 className="text-3xl font-bold text-blue-900 mb-4">Our Teaching Philosophy</h4>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We follow a student-centric approach that prioritizes understanding over rote learning.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <BookOpen />, title: 'Conceptual Clarity', desc: 'We focus on the "why" and "how" of every topic to ensure deep understanding.' },
              { icon: <Users />, title: 'Personalized Attention', desc: 'Small batch sizes allow us to focus on the individual needs of every student.' },
              { icon: <Award />, title: 'Academic Excellence', desc: 'Our goal is to help students achieve their best possible results in all exams.' }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-6">
                  {item.icon}
                </div>
                <h5 className="text-xl font-bold text-blue-900 mb-4">{item.title}</h5>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Director Message */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1">
            <img
              src="https://picsum.photos/seed/director/500/600"
              alt="Gaurav Verma"
              className="rounded-3xl shadow-xl border-8 border-white"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="lg:col-span-2">
            <div className="bg-white p-12 rounded-3xl shadow-lg border border-gray-100 relative">
              <div className="absolute -top-6 -left-6 text-blue-100">
                <Star size={120} fill="currentColor" />
              </div>
              <h4 className="text-blue-600 font-bold text-lg mb-2 uppercase tracking-widest relative z-10">Director's Message</h4>
              <h5 className="text-3xl font-bold text-blue-900 mb-6 relative z-10">Gaurav Verma</h5>
              <div className="space-y-4 text-gray-600 italic leading-relaxed relative z-10">
                <p>
                  "At Ankuram Learning Point, we believe that education is the most powerful tool to change the world. Our mission is to provide an environment where students can explore their potential and achieve academic excellence."
                </p>
                <p>
                  "We are committed to nurturing the unique talents of each student and guiding them towards a successful future. Our team of dedicated educators works tirelessly to ensure that every student receives the best possible education."
                </p>
                <p>
                  "Join us in this journey of knowledge and growth. Let's grow together!"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
