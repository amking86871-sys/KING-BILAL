import React from 'react';
import { Project } from '../types';
import { X, ExternalLink, Github, CheckCircle2, TrendingUp, Cpu, Layers } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-[#0A1128] border border-white/10 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative aspect-[16/9] w-full bg-gray-900 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] via-transparent to-transparent"></div>
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black text-white transition-colors border border-white/10 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <span className="absolute bottom-4 left-6 px-3.5 py-1.5 rounded-full bg-blue-600/90 text-white font-semibold text-xs backdrop-blur-md">
            {project.category}
          </span>
        </div>

        {/* Content Body */}
        <div className="p-8 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
              {project.title}
            </h2>
            <p className="text-gray-300 text-base leading-relaxed">
              {project.longDescription}
            </p>
          </div>

          {/* Metrics */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Key Performance Metrics
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.metrics.map((metric, idx) => (
                  <div key={idx} className="bg-[#070D1F] p-4 rounded-xl border border-white/10 text-center">
                    <div className="text-2xl font-extrabold text-white mb-1">{metric.value}</div>
                    <div className="text-gray-400 text-xs uppercase tracking-wider">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              Technologies & Architecture
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-xl bg-white/5 text-gray-200 text-xs font-mono border border-white/10 flex items-center gap-1.5"
                >
                  <Layers className="w-3 h-3 text-blue-400" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0070F3] hover:bg-[#005bb5] text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-blue-600/30 flex items-center gap-2 text-sm transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/15 text-white font-semibold px-6 py-3 rounded-xl border border-white/10 flex items-center gap-2 text-sm transition-all"
              >
                <Github className="w-4 h-4" />
                GitHub Repository
              </a>
            </div>

            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white text-sm font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
