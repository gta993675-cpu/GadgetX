
import React from 'react';
import { LOGO } from '../constants';
import { Twitter, Instagram, Youtube, Music } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="pt-24 pb-12 border-t border-white/5 bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            {LOGO}
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Your daily dose of viral tech. If it's trending, we hunt it down so you don't have to. We are the bridge between trending and owning.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center border border-white/10 hover:border-purple-500/50 transition-all cursor-pointer">
                <Music className="w-4 h-4" />
              </div>
              <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center border border-white/10 hover:border-purple-500/50 transition-all cursor-pointer">
                <Instagram className="w-4 h-4" />
              </div>
              <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center border border-white/10 hover:border-purple-500/50 transition-all cursor-pointer">
                <Twitter className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Shop</h4>
            <ul className="space-y-4 text-sm text-slate-400 font-medium">
              <li className="hover:text-purple-400 transition-colors cursor-pointer">New Arrivals</li>
              <li className="hover:text-purple-400 transition-colors cursor-pointer">Best Sellers</li>
              <li className="hover:text-purple-400 transition-colors cursor-pointer">TikTok Trends</li>
              <li className="hover:text-purple-400 transition-colors cursor-pointer">Sale</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Support</h4>
            <ul className="space-y-4 text-sm text-slate-400 font-medium">
              <li className="hover:text-purple-400 transition-colors cursor-pointer">Help Center</li>
              <li className="hover:text-purple-400 transition-colors cursor-pointer">Shipping Info</li>
              <li className="hover:text-purple-400 transition-colors cursor-pointer">Returns</li>
              <li className="hover:text-purple-400 transition-colors cursor-pointer">Contact Us</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Policy</h4>
            <ul className="space-y-4 text-sm text-slate-400 font-medium">
              <li className="hover:text-purple-400 transition-colors cursor-pointer">Privacy Policy</li>
              <li className="hover:text-purple-400 transition-colors cursor-pointer">Terms of Service</li>
              <li className="hover:text-purple-400 transition-colors cursor-pointer">Refund Policy</li>
              <li className="hover:text-purple-400 transition-colors cursor-pointer">Shipping Policy</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 opacity-60">
          <p className="text-xs text-slate-500 font-medium">
            © {new Date().getFullYear()} Gadget<span className="text-purple-500">X</span>. All rights reserved.
          </p>
          <div className="flex gap-4">
             <div className="bg-white/5 px-2 py-1 rounded text-[8px] font-bold text-slate-400 border border-white/10">VISA</div>
             <div className="bg-white/5 px-2 py-1 rounded text-[8px] font-bold text-slate-400 border border-white/10">MASTERCARD</div>
             <div className="bg-white/5 px-2 py-1 rounded text-[8px] font-bold text-slate-400 border border-white/10">PAYPAL</div>
             <div className="bg-white/5 px-2 py-1 rounded text-[8px] font-bold text-slate-400 border border-white/10">AMEX</div>
          </div>
        </div>
      </div>
    </footer>
  );
};
