
import React from 'react';
import { Flame, Truck, Headphones, ArrowRight } from 'lucide-react';

export const WhyUs: React.FC = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4 grid lg:grid-cols-[1fr_2fr] gap-16 items-center">
      <div className="space-y-6">
        <h2 className="text-5xl font-black">Why Gadget<span className="text-purple-500">X</span>?</h2>
        <p className="text-slate-400 text-lg leading-relaxed">
          We curate the internet's most viral tech so you don't have to scroll for hours. Quality tested, hype approved.
        </p>
        <button className="flex items-center gap-2 text-purple-400 font-bold hover:gap-3 transition-all group">
          Learn more about us
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-[#1a1625] p-8 rounded-3xl border border-white/5">
          <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center mb-6">
            <Flame className="w-6 h-6 text-red-500" />
          </div>
          <h3 className="text-lg font-bold mb-3">Viral Hits Only</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Curated selection of the hottest products trending on TikTok & Instagram.
          </p>
        </div>

        <div className="bg-[#1a1625] p-8 rounded-3xl border border-white/5">
          <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6">
            <Truck className="w-6 h-6 text-blue-500" />
          </div>
          <h3 className="text-lg font-bold mb-3">Fast Shipping</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Direct from US warehouses to your door in 3-5 days. No long waits.
          </p>
        </div>

        <div className="bg-[#1a1625] p-8 rounded-3xl border border-white/5">
          <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center mb-6">
            <Headphones className="w-6 h-6 text-green-500" />
          </div>
          <h3 className="text-lg font-bold mb-3">Tech Support</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Real humans ready to help you set up your new gear via chat or email.
          </p>
        </div>
      </div>
    </section>
  );
};
