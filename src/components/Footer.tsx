import React from 'react';
import { Linkedin, Github, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#040814] border-t border-white/10 py-12 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-amber-400/40 shadow-md shrink-0 bg-black">
            <img
              src="/assets/logo.png"
              alt="Bilal Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-white font-bold text-sm block">Bilal</span>
            <span className="text-gray-400 text-xs block">Digital Marketing Specialist</span>
          </div>
        </div>

        <p className="text-xs text-gray-400 text-center">
          &copy; {new Date().getFullYear()} Bilal. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#0077b5]/20 flex items-center justify-center text-gray-300 hover:text-[#0077b5] border border-white/10 hover:border-[#0077b5]/50 transition-all duration-300 transform hover:-translate-y-1 hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-[#0077b5]/20"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/20 flex items-center justify-center text-gray-300 hover:text-white border border-white/10 hover:border-white/50 transition-all duration-300 transform hover:-translate-y-1 hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-white/10"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#1DA1F2]/20 flex items-center justify-center text-gray-300 hover:text-[#1DA1F2] border border-white/10 hover:border-[#1DA1F2]/50 transition-all duration-300 transform hover:-translate-y-1 hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-[#1DA1F2]/20"
            aria-label="Twitter"
          >
            <Twitter className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
