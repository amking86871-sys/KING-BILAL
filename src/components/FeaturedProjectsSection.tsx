import React from 'react';
import { Project } from '../types';
import { ArrowRight, ExternalLink } from 'lucide-react';

interface FeaturedProjectsSectionProps {
  projects: Project[];
  onViewAllProjects: () => void;
  onSelectProject: (project: Project) => void;
}

export const FeaturedProjectsSection: React.FC<FeaturedProjectsSectionProps> = ({
  projects,
  onViewAllProjects,
  onSelectProject
}) => {
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <section id="projects" className="py-24 bg-[#0A1128] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-blue-400 font-bold uppercase tracking-wider text-xs block mb-2">PORTFOLIO</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Featured Projects
            </h2>
          </div>
          <button
            onClick={onViewAllProjects}
            className="text-blue-400 hover:text-blue-300 font-semibold text-sm flex items-center gap-2 group cursor-pointer"
          >
            View All Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="bg-[#070D1F] hover:bg-[#09122c] rounded-2xl overflow-hidden border border-white/10 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 group cursor-pointer flex flex-col hover:-translate-y-2"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070D1F] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md p-2.5 rounded-xl border border-white/10 text-white opacity-0 group-hover:opacity-100 group-hover:scale-110 group-hover:bg-blue-600 transition-all duration-300 shadow-lg">
                  <ExternalLink className="w-4 h-4 text-white" />
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-blue-400 font-mono text-xs font-semibold uppercase tracking-wider block group-hover:text-cyan-300 transition-colors">
                    {project.tags.slice(0, 3).join(' / ')}
                  </span>
                  <h3 className="text-white font-bold text-xl group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-300 text-sm line-clamp-2 leading-relaxed transition-colors">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                  <span className="font-medium text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 group-hover:animate-ping"></span>
                    Live Demo
                  </span>
                  <span className="text-blue-400 font-semibold group-hover:text-cyan-300 group-hover:translate-x-1 flex items-center gap-1 transition-all duration-300">
                    Explore Details &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
