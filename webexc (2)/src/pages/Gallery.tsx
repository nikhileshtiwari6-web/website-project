import { useState, useEffect } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { GalleryItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const categories = ['all', 'classroom', 'event', 'activity'];

const initialGallery: GalleryItem[] = [
  { id: '1', url: 'https://picsum.photos/seed/class1/800/600', title: 'Classroom Session', category: 'classroom' },
  { id: '2', url: 'https://picsum.photos/seed/event1/800/600', title: 'Annual Day', category: 'event' },
  { id: '3', url: 'https://picsum.photos/seed/activity1/800/600', title: 'Science Lab', category: 'activity' },
  { id: '4', url: 'https://picsum.photos/seed/class2/800/600', title: 'Interactive Learning', category: 'classroom' },
  { id: '5', url: 'https://picsum.photos/seed/event2/800/600', title: 'Prize Distribution', category: 'event' },
  { id: '6', url: 'https://picsum.photos/seed/activity2/800/600', title: 'Group Discussion', category: 'activity' },
  { id: '7', url: 'https://picsum.photos/seed/class3/800/600', title: 'Maths Class', category: 'classroom' },
  { id: '8', url: 'https://picsum.photos/seed/event3/800/600', title: 'Sports Meet', category: 'event' },
];

export function Gallery() {
  const [filter, setFilter] = useState('all');
  const [items, setItems] = useState(initialGallery);

  useEffect(() => {
    if (filter === 'all') {
      setItems(initialGallery);
    } else {
      setItems(initialGallery.filter(item => item.category === filter));
    }
  }, [filter]);

  return (
    <div className="pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Gallery"
          title="Life at Ankuram"
          description="A glimpse into our classrooms, events, and student activities."
        />

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                'px-6 py-2 rounded-full text-sm font-bold capitalize transition-all',
                filter === cat
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-600 hover:text-blue-600'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="relative group rounded-2xl overflow-hidden shadow-md aspect-[4/3]"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <p className="text-white font-bold text-lg">{item.title}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
