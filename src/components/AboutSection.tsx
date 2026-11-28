import React from 'react';
import { CheckCircle2, Download, MapPin, Mail, Phone, Globe, Eye } from 'lucide-react';

interface AboutSectionProps {
  onDownloadCV: () => void;
  onPreviewCV: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onDownloadCV, onPreviewCV }) => {
  const highlights = [
    '5+ Years of Experience',
    'Available for Freelance',
    '50+ Projects Completed',
    'Clients Worldwide'
  ];

  return (
    <section id="about" className="py-24 bg-[#0A1128] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-blue-400 font-bold uppercase tracking-wider text-xs block">ABOUT ME</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Building Solutions That Make an Impact
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Portrait Image Column */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-[#070D1F] group">
              <img
                src="/assets/about-bilal.png"
                alt="Bilal - Digital Marketing Specialist"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.includes('Stylish_Black_Suit')) {
                    target.src = '/assets/aistudio/Stylish_Black_Suit_Cutout_Portrait_ec1ab67d.png';
                  }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070D1F] via-transparent to-transparent opacity-70"></div>
              
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-white font-bold text-sm">Bilal</p>
                  <p className="text-blue-400 text-xs">Digital Marketing Expert</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-semibold border border-blue-500/30">
                  Pro
                </span>
              </div>
            </div>
          </div>

          {/* Bio & Highlights Column */}
          <div className="lg:col-span-4 space-y-6">
            <p className="text-gray-300 text-base leading-relaxed">
              I'm Bilal, a passionate Digital Marketing Specialist based in Toronto, Canada. I specialize in driving high-impact digital campaigns, SEO strategies, and brand growth. With a strong eye for analytics and creative strategy, I help businesses scale their online presence.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 bg-[#070D1F] hover:bg-white/10 p-3 rounded-xl border border-white/10 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 hover:scale-[1.02] transition-all duration-300 group cursor-default"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-400 group-hover:text-cyan-300 group-hover:scale-110 transition-all shrink-0" />
                  <span className="text-gray-200 group-hover:text-white font-medium text-xs transition-colors">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="/assets/cv-bilal.png"
                download="AM_King_Digital_Marketing_CV.png"
                onClick={onDownloadCV}
                className="bg-gradient-to-r from-blue-600 to-[#0070F3] hover:from-blue-500 hover:to-cyan-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 flex items-center gap-2 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 cursor-pointer text-sm"
              >
                <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                Download CV
              </a>
              <button
                onClick={onPreviewCV}
                className="bg-white/10 hover:bg-white/20 text-white hover:text-blue-300 font-semibold px-5 py-3 rounded-xl border border-white/10 hover:border-blue-400/50 flex items-center gap-2 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 cursor-pointer text-sm hover:shadow-lg hover:shadow-white/5"
              >
                <Eye className="w-4 h-4 text-blue-400" />
                Preview CV
              </button>
            </div>
          </div>

          {/* Contact Info Card Column */}
          <div className="lg:col-span-4">
            <div className="bg-[#070D1F] hover:border-blue-500/40 p-8 rounded-3xl border border-white/10 shadow-2xl relative space-y-4 transition-all duration-500 hover:shadow-blue-500/10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl pointer-events-none"></div>

              <div className="flex items-start gap-4 p-3 rounded-2xl hover:bg-white/5 transition-all duration-300 border-b border-white/5 group">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:scale-110 group-hover:bg-blue-600/20 group-hover:border-blue-400 transition-all duration-300">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold group-hover:text-blue-400 transition-colors">Location</p>
                  <p className="text-white font-bold text-base mt-0.5">Toronto, Canada</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3 rounded-2xl hover:bg-white/5 transition-all duration-300 border-b border-white/5 group">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:scale-110 group-hover:bg-blue-600/20 group-hover:border-blue-400 transition-all duration-300">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold group-hover:text-blue-400 transition-colors">Email</p>
                  <a href="mailto:hello@bilal.dev" className="text-white hover:text-blue-400 font-bold text-base mt-0.5 block transition-colors">hello@bilal.dev</a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3 rounded-2xl hover:bg-emerald-500/5 transition-all duration-300 border-b border-white/5 group">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:scale-110 group-hover:bg-emerald-500/20 group-hover:border-emerald-400 transition-all duration-300">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold group-hover:text-emerald-400 transition-colors">Phone & WhatsApp</p>
                    <a
                      href="https://wa.me/923057269758"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1 hover:underline"
                    >
                      Open WhatsApp &rarr;
                    </a>
                  </div>
                  <a
                    href="https://wa.me/923057269758"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-emerald-400 font-bold text-base mt-0.5 block transition-colors font-mono"
                  >
                    +92 305 7269758
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3 rounded-2xl hover:bg-white/5 transition-all duration-300 group">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:scale-110 group-hover:bg-blue-600/20 group-hover:border-blue-400 transition-all duration-300">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold group-hover:text-blue-400 transition-colors">Languages</p>
                  <p className="text-white font-bold text-base mt-0.5">English, Urdu</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
