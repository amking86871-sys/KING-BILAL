import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';

interface HeroProps {
  onViewWork: () => void;
  onContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onViewWork, onContact }) => {
  return (
    <section id="home" className="relative min-h-screen bg-[#070D1F] pt-28 pb-20 overflow-hidden flex items-center">
      {/* Background Mountain Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=85"
          alt="Mountain Lake Background"
          className="w-full h-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070D1F] via-[#070D1F]/90 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#070D1F] via-transparent to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium animate-pulse">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            Available for New Projects & Freelance
          </div>

          <div className="space-y-3">
            <h2 className="text-gray-300 font-medium text-lg sm:text-xl">Hello, I'm</h2>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-none">
              Bilal
            </h1>
            <h2 className="text-2xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500">
              Digital Marketing Specialist
            </h2>
          </div>

          <p className="text-gray-300 text-base sm:text-lg max-w-xl leading-relaxed">
            I help brands scale through high-conversion digital marketing campaigns, SEO strategy, and data-driven growth across global markets.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={onViewWork}
              className="bg-gradient-to-r from-blue-600 to-[#0070F3] hover:from-blue-500 hover:to-cyan-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-blue-500/60 flex items-center gap-2 group transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 cursor-pointer"
            >
              View My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>
            <button
              onClick={onContact}
              className="bg-white/10 hover:bg-white/20 text-white hover:text-blue-300 font-semibold px-6 py-3.5 rounded-xl border border-white/10 hover:border-blue-400/50 flex items-center gap-2 backdrop-blur-md transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 cursor-pointer hover:shadow-lg hover:shadow-white/5"
            >
              <Mail className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
              Contact Me
            </button>
            <a
              href="https://wa.me/923057269758"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366]/20 hover:bg-[#25D366]/35 text-emerald-400 hover:text-emerald-300 font-semibold px-6 py-3.5 rounded-xl border border-emerald-500/30 hover:border-emerald-400 flex items-center gap-2.5 backdrop-blur-md transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 cursor-pointer hover:shadow-lg hover:shadow-emerald-500/30"
            >
              <svg className="w-4 h-4 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
          </div>

          {/* Trusted Companies */}
          <div className="pt-10 border-t border-white/10 space-y-4">
            <p className="text-gray-400 text-xs uppercase tracking-widest font-semibold">
              Trusted by companies in Canada & Globally
            </p>
            <div className="flex flex-wrap items-center gap-8">
              <div className="flex items-center gap-2 text-white font-bold text-lg tracking-tight opacity-75 hover:opacity-100 hover:scale-105 transition-all duration-300 cursor-pointer">
                <span className="w-6 h-6 bg-emerald-500 rounded-md flex items-center justify-center text-xs font-mono shadow-md">S</span>
                shopify
              </div>
              <div className="flex items-center gap-1.5 text-white font-bold text-lg opacity-75 hover:opacity-100 hover:scale-105 transition-all duration-300 cursor-pointer">
                <span className="text-blue-400">G</span>
                <span className="text-red-400">o</span>
                <span className="text-amber-400">o</span>
                <span className="text-blue-400">g</span>
                <span className="text-emerald-400">l</span>
                <span className="text-red-400">e</span>
              </div>
              <div className="flex items-center gap-2 text-rose-500 font-bold text-lg opacity-75 hover:opacity-100 hover:scale-105 transition-all duration-300 cursor-pointer">
                <span className="w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md">a</span>
                airbnb
              </div>
              <div className="flex items-center gap-2 text-white font-bold text-lg opacity-75 hover:opacity-100 hover:scale-105 transition-all duration-300 cursor-pointer">
                <div className="grid grid-cols-2 gap-0.5 w-5 h-5 shadow-sm">
                  <div className="bg-red-500"></div>
                  <div className="bg-emerald-500"></div>
                  <div className="bg-blue-500"></div>
                  <div className="bg-amber-500"></div>
                </div>
                Microsoft
              </div>
            </div>
          </div>
        </div>

        {/* Right Portrait Image matching reference */}
        <div className="lg:col-span-5 flex justify-center relative">
          <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/10 hover:border-blue-500/50 hover:shadow-blue-500/25 transition-all duration-500 group">
            <img
              src="/assets/hero-bilal.jpeg"
              alt="Bilal - Digital Marketing Specialist"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.src.includes('WhatsApp_Image')) {
                  target.src = '/assets/aistudio/WhatsApp_Image_2026-11-28_at_11.58.35_AM_5566520c.jpeg';
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070D1F] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
            
            {/* Floating Badge */}
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 group-hover:border-blue-500/40 group-hover:bg-black/80 transition-all duration-300 flex items-center justify-between">
              <div>
                <p className="text-white font-bold text-sm group-hover:text-blue-300 transition-colors">Bilal</p>
                <p className="text-blue-400 text-xs font-medium">Digital Marketing Expert</p>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold border border-emerald-500/30 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                Online
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
