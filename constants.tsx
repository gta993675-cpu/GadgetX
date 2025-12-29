
import React from 'react';
import { 
  Zap, 
  TrendingUp, 
  Truck, 
  ShieldCheck, 
  Headphones, 
  Star,
  Twitter,
  Instagram,
  Youtube
} from 'lucide-react';
import { NavItem, Feature } from './types';

export const COLORS = {
  primary: '#a855f7',
  secondary: '#d946ef',
  background: '#0d0b14',
  card: '#1a1625',
  text: '#ffffff',
  muted: '#94a3b8'
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '#shop' },
  { label: 'TikTok Trends', href: '#trends', isHighlight: true },
  { label: 'Best Sellers', href: '#best-sellers' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' }
];

export const FEATURES: Feature[] = [
  {
    id: '1',
    title: 'Fast Worldwide Shipping',
    description: 'Free delivery on orders over $50 to anywhere in the world.',
    icon: <Truck className="w-6 h-6 text-purple-500" />
  },
  {
    id: '2',
    title: 'TikTok Trending Products',
    description: 'Curated viral hits updated weekly, straight from your feed.',
    icon: <TrendingUp className="w-6 h-6 text-purple-500" />
  },
  {
    id: '3',
    title: 'Secure Checkout',
    description: 'SSL Encrypted & Trusted Payment Gateways for peace of mind.',
    icon: <ShieldCheck className="w-6 h-6 text-purple-500" />
  },
  {
    id: '4',
    title: '24/7 Customer Support',
    description: 'Real humans ready to help anytime via chat or email.',
    icon: <Headphones className="w-6 h-6 text-purple-500" />
  }
];

export const LOGO = (
  <div className="flex items-center gap-2">
    <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
      <Zap className="text-white w-5 h-5 fill-white" />
    </div>
    <span className="text-xl font-extrabold tracking-tight">Gadget<span className="text-purple-500">X</span></span>
  </div>
);
