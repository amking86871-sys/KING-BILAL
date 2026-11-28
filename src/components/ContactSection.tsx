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

        <div className="pt-4 flex justify-center">
          <button
            onClick={onOpenContactModal}
            className="bg-[#0070F3] hover:bg-[#005bb5] text-white font-semibold px-8 py-4 rounded-2xl shadow-xl shadow-blue-600/40 flex items-center gap-3 group transition-all transform hover:-translate-y-1 cursor-pointer text-base"
          >
            Get In Touch
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
