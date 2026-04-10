import { useState, useEffect } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { BlogPost } from '../types';
import { db } from '../firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { Calendar, User, Tag, ArrowRight, Bell } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'blog'), orderBy('date', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setPosts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost)));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Blog & Notices"
          title="Stay Updated with Ankuram"
          description="Latest announcements, exam tips, and important notices for students and parents."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {loading ? (
              <div className="flex justify-center py-24">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : posts.length > 0 ? (
              posts.map((post) => (
                <article key={post.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                  <div className="p-8 lg:p-12">
                    <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-500">
                      <div className="flex items-center">
                        <Calendar size={16} className="mr-2 text-blue-600" />
                        {post.date}
                      </div>
                      <div className="flex items-center">
                        <User size={16} className="mr-2 text-blue-600" />
                        {post.author}
                      </div>
                      <div className="flex items-center">
                        <Tag size={16} className="mr-2 text-blue-600" />
                        <span className="capitalize">{post.category}</span>
                      </div>
                    </div>
                    <h4 className="text-3xl font-bold text-blue-900 mb-6 leading-tight">{post.title}</h4>
                    <div className="prose prose-blue max-w-none text-gray-600 mb-8">
                      <ReactMarkdown>{post.content}</ReactMarkdown>
                    </div>
                    <div className="flex items-center text-blue-600 font-bold hover:text-blue-700 transition-colors cursor-pointer group">
                      Read Full Notice
                      <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="text-center py-24 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                <Bell size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 font-medium">No posts or notices available at the moment.</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            {/* Notice Board Widget */}
            <div className="bg-blue-900 text-white p-8 rounded-3xl shadow-lg">
              <div className="flex items-center space-x-3 mb-6">
                <Bell className="text-blue-300" />
                <h4 className="text-xl font-bold">Notice Board</h4>
              </div>
              <div className="space-y-6">
                {posts.slice(0, 5).map((post) => (
                  <div key={post.id} className="border-b border-blue-800 pb-4 last:border-0 last:pb-0">
                    <p className="text-xs text-blue-300 mb-1">{post.date}</p>
                    <p className="text-sm font-bold hover:text-blue-300 transition-colors cursor-pointer line-clamp-2">
                      {post.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Get Updates</h4>
              <p className="text-gray-600 text-sm mb-6">Subscribe to our newsletter to receive the latest news and exam tips directly in your inbox.</p>
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">
                  Subscribe Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
