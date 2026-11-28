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
              className="bg-[#0A1128] hover:bg-[#0c1635] p-8 rounded-2xl border border-white/10 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 group hover:-translate-y-2 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:bg-blue-600/25 group-hover:border-blue-400 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-sm">
                  {iconMap[service.iconName] || <Code className="w-8 h-8 text-blue-400" />}
                </div>
                <h3 className="text-white font-bold text-xl mb-3 group-hover:text-blue-400 group-hover:translate-x-1 transition-all duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 text-sm leading-relaxed transition-colors">
                  {service.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-xs text-blue-400 font-semibold opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                <span>Learn more</span>
                <span>&rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
