
import React from 'react';
import { FEATURES } from '../constants';

export const Features: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <span className="text-purple-500 font-bold tracking-widest uppercase text-xs">Why Us</span>
          <h2 className="text-4xl md:text-6xl font-black">Why Choose Gadget<span className="text-purple-500">X</span>?</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Your trusted source for the internet's hottest tech. We bring you viral hits with reliability you can count on.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature) => (
            <div key={feature.id} className="p-8 bg-[#1a1625] rounded-3xl border border-white/5 hover:border-purple-500/20 transition-all group">
              <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-all">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
