'use client';

import React from 'react';
import { Tag } from 'lucide-react';

const offers = [
  {
    type: 'discount',
    title: 'Extra 25% OFF',
    description: 'On orders above Rs. 1000/- code auto applied at checkout.',
    badge: 'Auto-applied'
  },
  {
    type: 'bogo',
    title: 'Buy 2 Get 2',
    description: 'Buy 2 get 2 Free! Add 4 products to cart to avail.',
    badge: 'Auto-applied'
  },
  {
    type: 'firstp',
    title: 'First Purchase',
    description: 'Get extra 10% OFF on your first order. Use: HELLO10',
    badge: 'Copy Code'
  }
];

export const OffersBar = () => {
  return (
    <div className="space-y-4 pt-6">
      <h3 className="text-[12px] font-bold uppercase tracking-widest text-black">Coupons & Offers</h3>
      
      <div className="flex overflow-x-auto no-scrollbar gap-4 pb-2">
        {offers.map((offer, idx) => (
          <div 
            key={idx}
            className="shrink-0 w-[240px] bg-[#FCEBEB] border border-[#FADAD1] p-4 rounded-sm flex flex-col space-y-2"
          >
            <div className="flex items-center justify-between">
               <div className="flex items-center space-x-2 text-[#D2141F]">
                  <Tag size={14} className="fill-[#D2141F]/10" />
                  <span className="text-[11px] font-bold uppercase tracking-wider">{offer.title}</span>
               </div>
               <span className="text-[8px] font-bold uppercase tracking-widest bg-white/60 px-1.5 py-0.5 border border-[#FADAD1] text-[#D2141F]">
                  {offer.badge}
               </span>
            </div>
            <p className="text-[10px] text-gray-600 leading-tight tracking-wide font-medium">
              {offer.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
