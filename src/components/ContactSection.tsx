import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ContactSectionProps {
  onOpenContactModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenContactModal }) => {
  return (
    <section id="contact" className="relative py-32 bg-[#050A18] overflow-hidden">
      {/* Background Toronto Skyline Banner with Dark Gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=2000&q=85"
          alt="Toronto Skyline Sunset"
          className="w-full h-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050A18] via-[#050A18]/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#050A18] via-transparent to-[#050A18]"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center space-y-6">
        <span className="text-blue-400 font-bold uppercase tracking-widest text-xs block">
          LET'S CONNECT
        </span>

        <h2 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
          Let's Work Together
        </h2>

        <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Have a project in mind? I'd love to hear about it. Let's create something amazing together.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onOpenContactModal}
            className="bg-gradient-to-r from-blue-600 to-[#0070F3] hover:from-blue-500 hover:to-cyan-500 text-white font-semibold px-8 py-4 rounded-2xl shadow-xl shadow-blue-600/40 hover:shadow-blue-500/60 flex items-center gap-3 group transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 cursor-pointer text-base"
          >
            Get In Touch
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>
          <a
            href="https://wa.me/923057269758"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366]/20 hover:bg-[#25D366]/35 text-emerald-400 hover:text-emerald-300 font-semibold px-8 py-4 rounded-2xl border border-emerald-500/30 hover:border-emerald-400 flex items-center gap-2.5 backdrop-blur-md transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 cursor-pointer text-base hover:shadow-xl hover:shadow-emerald-500/30"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 00-3.48-8.413z" />
            </svg>
            Quick WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};
