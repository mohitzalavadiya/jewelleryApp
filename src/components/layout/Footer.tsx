'use client';

import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Youtube, Pin as Pinterest, Linkedin } from 'lucide-react';

const footerLinks = {
  care: [
    { name: 'Track Your Order', href: '/pages/track-order' },
    { name: 'Shipping Policy', href: '/pages/shipping-policy' },
    { name: 'Terms And Conditions', href: '/pages/terms-and-conditions' },
    { name: 'Return Policy', href: '/pages/return-policy' },
    { name: 'Privacy Policy', href: '/pages/privacy-policy' },
    { name: 'Exchange/ Return', href: '/pages/exchange-return' },
    { name: 'Sitemap', href: '/pages/sitemap' },
  ],
  popular: [
    { name: 'Rings For Women', slug: 'rings' },
    { name: 'Earrings For Women', slug: 'earrings' },
    { name: 'Bracelet For Women', slug: 'wristwear' },
    { name: 'Pendants For Women', slug: 'necklaces-and-pendants' },
    { name: 'Necklaces For Women', slug: 'necklaces-and-pendants' },
    { name: 'Gold Mangalsutra', slug: 'gold-mangalsutra' },
    { name: 'Diamond Mangalsutra', slug: 'diamond-mangalsutra' },
    { name: 'South Indian Mangalsutra', slug: 'mangalsutra' },
    { name: 'Traditional Mangalsutra', slug: 'mangalsutra' },
    { name: 'Gold Necklace', slug: 'gold-necklace' },
    { name: 'Diamond Necklace', slug: 'diamond-necklace' },
    { name: 'Choker Necklace', slug: 'choker-necklace' },
    { name: 'Pearl Necklace', slug: 'pearl-necklace' },
    { name: 'Emerald Necklace', slug: 'emerald-necklace' }
  ]
};

export const Footer = () => {
  return (
    <footer className="bg-white text-black pt-16 pb-8 border-t border-gray-100 font-poppins">
      <div className="container-custom px-4 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          
          {/* Care Section */}
          <div className="space-y-6">
            <h4 className="text-[14px] font-bold uppercase tracking-[0.2em] mb-8">CARE</h4>
            <ul className="space-y-4 text-[11px] font-bold text-gray-500 tracking-widest uppercase">
              {footerLinks.care.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-black transition-colors">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div className="space-y-6">
            <h4 className="text-[14px] font-bold uppercase tracking-[0.2em] mb-8 text-black">CONTACT US</h4>
            <div className="space-y-4 text-[11px] font-bold text-gray-500 tracking-widest uppercase leading-loose">
              <p>For any queries, please reach out to us between 10:30 AM to 5:30 PM, Monday to Saturday.</p>
              <p className="text-black">WhatsApp here: +91-8050556004</p>
              <p className="text-black">help@orvexa.com</p>
              <p className="normal-case tracking-normal pt-2">
                Orvexa Fashions Pvt Ltd, <br />
                No 237, 2nd Cross, 7th Main, <br />
                BTM Layout 2nd Stage, <br />
                Bangalore, Karnataka - 560076, India
              </p>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="space-y-6">
            <h4 className="text-[14px] font-bold uppercase tracking-[0.2em] mb-8">NEWSLETTER</h4>
            <div className="space-y-6">
              <p className="text-[11px] font-bold text-gray-400 tracking-widest uppercase mb-4">
                Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
              </p>
              <div className="flex border-b border-black pb-2">
                <input 
                  type="email" 
                  placeholder="ENTER YOUR EMAIL"
                  className="bg-transparent border-none w-full text-[11px] focus:outline-none uppercase tracking-widest font-bold"
                />
                <button className="text-[10px] font-bold uppercase tracking-widest ml-4">JOIN</button>
              </div>
              <div className="flex space-x-6 pt-6">
                 <Link href="#" className="text-gray-400 hover:text-black transition-colors"><Instagram size={18} /></Link>
                 <Link href="#" className="text-gray-400 hover:text-black transition-colors"><Facebook size={18} /></Link>
                 <Link href="#" className="text-gray-400 hover:text-black transition-colors"><Youtube size={18} /></Link>
                 <Link href="#" className="text-gray-400 hover:text-black transition-colors"><Pinterest size={18} /></Link>
                 <Link href="#" className="text-gray-400 hover:text-black transition-colors"><Linkedin size={18} /></Link>
              </div>
            </div>
          </div>
        </div>

        {/* Popular Searches Section (SEO Footer) */}
        <div className="border-t border-gray-100 py-12">
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-black mb-6">Popular Searches</h4>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {footerLinks.popular.map((item) => (
                <Link key={item.name} href={`/collections/${item.slug}`} className="text-[10px] text-gray-400 uppercase tracking-widest hover:text-black transition-colors">
                  {item.name} <span className="ml-2 text-gray-200">|</span>
                </Link>
              ))}
            </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          <p>© 2026 Orvexa All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <p>Secure SSL Payment Layer</p>
            <p>CIN - U17299KA2016PTC096551</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
