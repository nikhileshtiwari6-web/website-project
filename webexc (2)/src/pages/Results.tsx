import { useState, useEffect } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { Result } from '../types';
import { db } from '../firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { Award, Star } from 'lucide-react';

export function Results() {
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'results'), orderBy('year', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setResults(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Result)));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Our Pride"
          title="Student Success Stories"
          description="We take immense pride in the achievements of our students. Their success is a testament to our dedication and their hard work."
        />

        {loading ? (
          <div className="flex justify-center py-24">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {results.map((result) => (
              <div key={result.id} className="bg-white p-8 rounded-3xl shadow-lg text-center border border-gray-100 hover:shadow-xl transition-shadow group">
                <div className="relative w-40 h-40 mx-auto mb-6">
                  <div className="absolute inset-0 bg-blue-600 rounded-full scale-105 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  <img
                    src={result.photo}
                    alt={result.studentName}
                    className="w-full h-full object-cover rounded-full border-4 border-blue-50"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-white p-2 rounded-full shadow-lg">
                    <Award size={20} />
                  </div>
                </div>
                <h4 className="text-xl font-bold text-blue-900 mb-2">{result.studentName}</h4>
                <div className="inline-flex items-center px-4 py-1 bg-blue-50 text-blue-700 rounded-full text-lg font-bold mb-2">
                  {result.marks}
                </div>
                <p className="text-gray-500 text-sm font-medium uppercase tracking-widest">{result.year}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <Star size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 font-medium">Results will be updated soon. Stay tuned!</p>
          </div>
        )}

        {/* Achievement Stats */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-blue-900 p-10 rounded-3xl text-white text-center">
            <p className="text-5xl font-bold mb-2">95%+</p>
            <p className="text-blue-300 font-medium">Students scored above 90% in Boards</p>
          </div>
          <div className="bg-blue-600 p-10 rounded-3xl text-white text-center">
            <p className="text-5xl font-bold mb-2">50+</p>
            <p className="text-blue-100 font-medium">IIT-JEE & NEET Selections</p>
          </div>
          <div className="bg-blue-900 p-10 rounded-3xl text-white text-center">
            <p className="text-5xl font-bold mb-2">100%</p>
            <p className="text-blue-300 font-medium">Student Satisfaction Rate</p>
          </div>
        </div>
      </div>
    </div>
  );
}
