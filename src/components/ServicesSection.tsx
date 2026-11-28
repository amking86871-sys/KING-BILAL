import React from 'react';
import { servicesData } from '../data/portfolioData';
import { Code, Smartphone, Zap, Shield } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Code: <Code className="w-8 h-8 text-blue-400" />,
  Smartphone: <Smartphone className="w-8 h-8 text-blue-400" />,
  Zap: <Zap className="w-8 h-8 text-blue-400" />,
  Shield: <Shield className="w-8 h-8 text-blue-400" />,
};

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-[#070D1F] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-blue-400 font-bold uppercase tracking-wider text-xs block">MY SERVICES</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            What I Can Do For You
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="bg-[#0A1128] p-8 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg"
            >
              <div className="w-14 h-14 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:bg-blue-600/20 transition-colors">
                {iconMap[service.iconName] || <Code className="w-8 h-8 text-blue-400" />}
              </div>
              <h3 className="text-white font-bold text-xl mb-3 group-hover:text-blue-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
