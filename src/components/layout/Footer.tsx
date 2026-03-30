import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="inline-block group/logo">
              <span className="text-2xl font-serif tracking-[0.3em] text-white group-hover/logo:tracking-[0.5em] transition-all duration-700">ORVEXA</span>
              <p className="text-[8px] tracking-[0.8em] text-gold uppercase mt-1">Jewellery</p>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Orvexa brings you the finest imitation and artificial jewellery, designed to make every woman feel powerful and beautiful.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="hover:text-gold transition-colors"><Instagram size={20} /></Link>
              <Link href="#" className="hover:text-gold transition-colors"><Facebook size={20} /></Link>
              <Link href="#" className="hover:text-gold transition-colors"><Twitter size={20} /></Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold mb-8 uppercase tracking-[0.3em] text-gold">Shop</h4>
            <ul className="space-y-4 text-[13px] text-gray-400 font-light tracking-wide">
              <li><Link href="/category/earrings" className="hover:text-gold transition-colors duration-300">Earrings</Link></li>
              <li><Link href="/category/necklaces" className="hover:text-gold transition-colors duration-300">Necklaces</Link></li>
              <li><Link href="/category/bangles" className="hover:text-gold transition-colors duration-300">Bangles</Link></li>
              <li><Link href="/category/rings" className="hover:text-gold transition-colors duration-300">Rings</Link></li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-lg font-semibold mb-6 uppercase tracking-widest text-gold">Information</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Shipping Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold mb-8 uppercase tracking-[0.3em] text-gold">Get in Touch</h4>
            <ul className="space-y-4 text-[13px] text-gray-400 font-light tracking-wide">
              <li className="flex items-start space-x-3">
                <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
                <span>123 Jewellery Lane, Surat, Gujarat, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={16} className="text-gold shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={16} className="text-gold shrink-0" />
                <span>hello@orvexa.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 uppercase tracking-widest">
          <p>© 2026 Orvexa Jewellery. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <p>Made with Love</p>
            <p>Privacy Policy</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
