import React, { useState } from 'react';
import { Project } from '../types';
import { Search, ExternalLink, Github, Layers, TrendingUp } from 'lucide-react';

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects, onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Full Stack', 'E-Commerce', 'Cloud/DevOps', 'AI & Web3'];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="dedicated-projects" className="py-24 bg-[#070D1F] relative border-t border-white/10">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-blue-600/5 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-widest border border-blue-500/20">
            <Layers className="w-3.5 h-3.5" />
            Dedicated Project Showcase
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Explore All My Projects
          </h2>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
            A comprehensive catalog of production applications, high-performance web platforms, and cutting-edge cloud architectures built for clients worldwide.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 bg-[#0A1128] p-1.5 rounded-2xl border border-white/10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0070F3] text-white shadow-lg shadow-blue-600/30'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by tech or title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0A1128] text-white pl-11 pr-4 py-3 rounded-xl border border-white/10 focus:border-blue-500 focus:outline-none text-sm placeholder:text-gray-500 shadow-inner"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 bg-[#0A1128] rounded-3xl border border-white/10 space-y-4">
            <p className="text-gray-400 text-lg">No projects found matching your search.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="text-blue-400 hover:text-blue-300 text-sm font-semibold underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-[#0A1128] hover:bg-[#0c1635] rounded-2xl overflow-hidden border border-white/10 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 group flex flex-col hover:-translate-y-2"
              >
                <div 
                  onClick={() => onSelectProject(project)}
                  className="relative aspect-[16/10] overflow-hidden bg-gray-900 cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity"></div>
                  
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-blue-400 text-xs font-semibold border border-white/10 group-hover:border-blue-400/40 transition-colors">
                    {project.category}
                  </span>

                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md p-2.5 rounded-xl border border-white/10 text-white opacity-0 group-hover:opacity-100 group-hover:scale-110 group-hover:bg-blue-600 transition-all duration-300 shadow-lg">
                    <ExternalLink className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between space-y-6">
                  <div className="space-y-3">
                    <h3 
                      onClick={() => onSelectProject(project)}
                      className="text-white font-bold text-xl hover:text-blue-400 group-hover:translate-x-0.5 transition-all cursor-pointer"
                    >
                      {project.title}
                    </h3>
                    <p className="text-gray-400 group-hover:text-gray-300 text-sm line-clamp-2 leading-relaxed transition-colors">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-blue-500/15 hover:border-blue-400/30 hover:text-blue-300 text-gray-300 text-xs font-mono border border-white/5 transition-colors cursor-default"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Metrics preview */}
                  {project.metrics && project.metrics.length > 0 && (
                    <div className="grid grid-cols-3 gap-2 py-3 px-3 rounded-xl bg-black/30 group-hover:bg-black/50 border border-white/5 group-hover:border-blue-500/20 text-center transition-all">
                      {project.metrics.map((m, idx) => (
                        <div key={idx}>
                          <div className="text-blue-400 font-bold text-xs sm:text-sm">{m.value}</div>
                          <div className="text-gray-500 text-[10px] uppercase tracking-wider mt-0.5">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="text-white hover:text-blue-400 font-semibold text-xs flex items-center gap-1.5 transition-all transform hover:translate-x-1 cursor-pointer"
                    >
                      <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                      View Case Study
                    </button>
                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/15 hover:scale-110 text-gray-300 hover:text-white transition-all shadow-sm"
                        title="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-blue-600/20 hover:bg-blue-600/40 hover:scale-110 text-blue-400 hover:text-cyan-300 transition-all shadow-sm"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
