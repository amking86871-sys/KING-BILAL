import React from 'react';
import { blogPosts } from '../data/portfolioData';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export const BlogSection: React.FC = () => {
  return (
    <section id="blog" className="py-24 bg-[#0A1128] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-blue-400 font-bold uppercase tracking-wider text-xs block mb-2">LATEST INSIGHTS</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              From My Blog
            </h2>
          </div>
          <button className="text-blue-400 hover:text-blue-300 font-semibold text-sm flex items-center gap-2 group cursor-pointer">
            View All Articles
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="bg-[#070D1F] hover:bg-[#09122c] rounded-2xl overflow-hidden border border-white/10 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 group flex flex-col hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-900">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070D1F] via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity"></div>
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-blue-600/90 group-hover:bg-blue-500 text-white text-xs font-semibold backdrop-blur-md group-hover:scale-105 transition-all duration-300 shadow-md">
                  {post.category}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1.5 group-hover:text-blue-300 transition-colors">
                      <Calendar className="w-3.5 h-3.5 text-blue-400" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1.5 group-hover:text-blue-300 transition-colors">
                      <Clock className="w-3.5 h-3.5 text-blue-400" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-white font-bold text-xl group-hover:text-blue-400 transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-gray-400 group-hover:text-gray-300 text-sm line-clamp-2 leading-relaxed transition-colors">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-blue-400 group-hover:text-cyan-300 font-semibold text-sm transition-colors">
                  <span className="group-hover:underline">Read Article</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
