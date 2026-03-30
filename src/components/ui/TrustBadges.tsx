'use client';

import React from 'react';
import { Truck, ShieldCheck, RotateCcw, Heart, Award } from 'lucide-react';

export const TrustBadges = ({ className }: { className?: string }) => {
  const badges = [
    { icon: Truck, title: 'Free Shipping', desc: 'On orders above ₹999' },
    { icon: RotateCcw, title: 'Easy Returns', desc: '15-Day hassle free returns' },
    { icon: ShieldCheck, title: 'Secure Payment', desc: '100% safe & encrypted' },
    { icon: Award, title: 'Authentic', desc: '100% Original Products' },
  ];

  return (
    <div className={`grid grid-cols-2 lg:grid-cols-4 gap-8 ${className}`}>
      {badges.map((badge, index) => (
        <div key={index} className="flex flex-col items-center text-center space-y-3">
          <div className="h-14 w-14 bg-beige/50 rounded-full flex items-center justify-center text-gold">
            <badge.icon size={28} />
          </div>
          <div>
            <h4 className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-brand-dark mb-1">{badge.title}</h4>
            <p className="text-[9px] text-gray-400 uppercase tracking-tighter">{badge.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
