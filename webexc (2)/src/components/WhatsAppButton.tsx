import { MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export function WhatsAppButton() {
  const phoneNumber = '9911200878';
  const message = encodeURIComponent("Hello, I want information about admission at Ankuram Learning Point.");
  const whatsappUrl = `https://wa.me/91${phoneNumber}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors flex items-center justify-center"
      aria-label="Contact on WhatsApp"
    >
      <MessageSquare size={28} fill="currentColor" />
    </motion.a>
  );
}
