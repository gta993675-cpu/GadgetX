
import React from 'react';
import { Search, ShoppingBag, User } from 'lucide-react';
import { LOGO, NAV_ITEMS } from '../constants';

interface NavbarProps {
  scrolled: boolean;
  navigateTo: (page: 'home' | 'product') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ scrolled, navigateTo }) => {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#0d0b14]/90 backdrop-blur-lg border-b border-purple-500/10 py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="cursor-pointer" onClick={() => navigateTo('home')}>
          {LOGO}
        </div>

        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-purple-400 flex items-center gap-1 ${
                item.isHighlight ? 'text-purple-500' : 'text-slate-300'
              }`}
            >
              {item.isHighlight && <span className="flex h-2 w-2 rounded-full bg-purple-500 animate-pulse"></span>}
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="relative group hidden sm:block">
            <input 
              type="text" 
              placeholder="Search gadgets..." 
              className="bg-slate-900/50 border border-slate-700/50 rounded-full px-4 py-1.5 text-sm focus:outline-none focus:border-purple-500/50 transition-all w-48 group-hover:w-64"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          </div>
          
          <button className="p-2 text-slate-300 hover:text-white transition-colors md:hidden">
            <Search className="w-5 h-5" />
          </button>
          
          <button className="flex items-center gap-2 bg-purple-600/10 hover:bg-purple-600/20 px-4 py-2 rounded-full transition-all border border-purple-500/20 group">
            <User className="w-4 h-4 text-purple-400 group-hover:text-purple-300" />
            <span className="text-sm font-semibold text-purple-400 group-hover:text-purple-300 hidden sm:block">Login</span>
          </button>

          <div className="relative cursor-pointer group">
            <div className="p-2.5 bg-slate-900/80 rounded-full border border-slate-700/50 group-hover:bg-slate-800 transition-all">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <span className="absolute -top-1 -right-1 bg-purple-600 text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#0d0b14]">
              2
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};
