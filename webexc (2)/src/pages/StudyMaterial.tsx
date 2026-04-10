import { useState, useEffect } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { StudyMaterial } from '../types';
import { db } from '../firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { Download, FileText, Book, FileCode, Search } from 'lucide-react';
import { cn } from '../lib/utils';

export function StudyMaterialPage() {
  const [materials, setMaterials] = useState<StudyMaterial[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeClass, setActiveClass] = useState('all');

  useEffect(() => {
    const q = query(collection(db, 'study-materials'), orderBy('title'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMaterials(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as StudyMaterial)));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const filteredMaterials = materials.filter(m => {
    const matchesSearch = m.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         m.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = activeClass === 'all' || m.class === activeClass;
    return matchesSearch && matchesClass;
  });

  const classes = ['all', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Competitive'];

  return (
    <div className="pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Resources"
          title="Study Material & Downloads"
          description="Access high-quality notes, assignments, and study materials curated by our expert faculty."
        />

        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* Search and Filters */}
          <div className="w-full lg:w-1/4 space-y-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h4 className="text-lg font-bold text-blue-900 mb-4">Search</h4>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search materials..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h4 className="text-lg font-bold text-blue-900 mb-4">Categories</h4>
              <div className="space-y-2">
                {classes.map((cls) => (
                  <button
                    key={cls}
                    onClick={() => setActiveClass(cls)}
                    className={cn(
                      'w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-all',
                      activeClass === cls
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-blue-600'
                    )}
                  >
                    {cls}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Materials List */}
          <div className="w-full lg:w-3/4">
            {loading ? (
              <div className="flex justify-center py-24">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : filteredMaterials.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredMaterials.map((material) => (
                  <div key={material.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex items-start space-x-4">
                    <div className={cn(
                      'p-4 rounded-xl shrink-0',
                      material.type === 'pdf' ? 'bg-red-50 text-red-600' :
                      material.type === 'notes' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'
                    )}>
                      {material.type === 'pdf' ? <FileText size={24} /> :
                       material.type === 'notes' ? <Book size={24} /> : <FileCode size={24} />}
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="text-lg font-bold text-blue-900">{material.title}</h5>
                        <span className="text-[10px] font-bold uppercase tracking-widest bg-gray-100 text-gray-500 px-2 py-1 rounded">
                          {material.class}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-4">{material.description}</p>
                      <a
                        href={material.fileUrl}
                        download
                        className="inline-flex items-center text-blue-600 font-bold text-sm hover:underline"
                      >
                        <Download size={16} className="mr-2" />
                        Download PDF
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                <FileText size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 font-medium">No materials found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
