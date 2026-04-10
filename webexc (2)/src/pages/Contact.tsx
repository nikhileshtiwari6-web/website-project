import { SectionHeader } from '../components/SectionHeader';
import { Phone, Mail, MapPin, MessageSquare, Clock } from 'lucide-react';

export function Contact() {
  return (
    <div className="pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Contact Us"
          title="Get in Touch"
          description="Have questions? We're here to help. Reach out to us through any of the following channels."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
          {/* Contact Cards */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start space-x-4">
              <div className="bg-blue-100 p-4 rounded-2xl text-blue-600">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-blue-900 mb-1">Phone</h4>
                <p className="text-gray-600 text-sm">+91 9911510933</p>
                <p className="text-gray-600 text-sm">Call us for any queries</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start space-x-4">
              <div className="bg-green-100 p-4 rounded-2xl text-green-600">
                <MessageSquare size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-blue-900 mb-1">WhatsApp</h4>
                <p className="text-gray-600 text-sm">+91 9911200878</p>
                <p className="text-gray-600 text-sm">Chat with us for quick info</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start space-x-4">
              <div className="bg-red-100 p-4 rounded-2xl text-red-600">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-blue-900 mb-1">Email</h4>
                <p className="text-gray-600 text-sm">gaurav.verma1078@gmail.com</p>
                <p className="text-gray-600 text-sm">Email us your questions</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start space-x-4">
              <div className="bg-purple-100 p-4 rounded-2xl text-purple-600">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-blue-900 mb-1">Working Hours</h4>
                <p className="text-gray-600 text-sm">Mon - Sat: 3:00 PM - 9:00 PM</p>
                <p className="text-gray-600 text-sm">Sunday: Closed</p>
              </div>
            </div>
          </div>

          {/* Map and Address */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-start space-x-4 mb-8">
                <div className="bg-blue-100 p-4 rounded-2xl text-blue-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-blue-900 mb-1">Our Address</h4>
                  <p className="text-gray-600">A-91, A Block, Janta Colony, Rajouri Garden, New Delhi – 110027</p>
                </div>
              </div>
              
              {/* Google Maps Embed */}
              <div className="rounded-2xl overflow-hidden h-96 shadow-inner border border-gray-100">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.076822240974!2d77.1147743!3d28.657453!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d039665651545%3A0x63359d997635880!2sShivaji%20Vihar%2C%20Janta%20Colony%2C%20New%20Delhi%2C%20Delhi%20110027!5e0!3m2!1sen!2sin!4v1712310000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ankuram Learning Point Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Frequently Asked Questions"
            description="Quick answers to some of the most common questions we receive."
          />
          <div className="space-y-4">
            {[
              { q: 'What are the batch timings?', a: 'We have various slots available from 3:00 PM to 9:00 PM, Monday to Saturday.' },
              { q: 'Do you provide study material?', a: 'Yes, we provide comprehensive study material, notes, and assignments for all courses.' },
              { q: 'Is there a hybrid mode of teaching?', a: 'Yes, we offer online, offline, and hybrid modes of teaching to suit student needs.' },
              { q: 'How can I apply for admission?', a: 'You can fill out the online admission form on our website or visit our campus for offline registration.' }
            ].map((faq, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h5 className="text-lg font-bold text-blue-900 mb-2">{faq.q}</h5>
                <p className="text-gray-600 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
