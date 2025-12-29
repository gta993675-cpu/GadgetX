
import React from 'react';
import { Star } from 'lucide-react';

export const StatsSection: React.FC = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4">
      <div className="bg-[#1a1625] border border-white/5 rounded-[3rem] p-12 flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-4 mb-2">
             <h2 className="text-7xl font-black">4.9</h2>
             <div className="space-y-1">
                <div className="flex gap-1">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />)}
                </div>
                <p className="text-slate-400 text-sm font-medium">Based on 12k+ reviews</p>
             </div>
          </div>
        </div>

        <div className="flex-1 w-full max-w-md space-y-4">
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold mb-1">
              <span>5 Stars</span>
              <span>91%</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-purple-500 rounded-full" style={{ width: '91%' }}></div>
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold mb-1">
              <span>4 Stars</span>
              <span>5%</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-purple-500 rounded-full" style={{ width: '5%' }}></div>
            </div>
          </div>
        </div>

        <div className="lg:max-w-xs text-center lg:text-left italic text-slate-400 text-lg border-l-2 border-purple-500/30 pl-8">
          "The coolest gadgets I've ever bought. Shipping was insanely fast too!"
          <p className="text-white font-bold not-italic mt-2 text-sm">— Sarah J.</p>
        </div>
      </div>
    </section>
  );
};
