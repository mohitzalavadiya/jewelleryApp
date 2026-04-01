'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Mail, Phone, MapPin, Clock, MessageSquareText } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white font-poppins">
      <Navbar />
      
      {/* Header */}
      <div className="pt-24 lg:pt-32 pb-12">
        <div className="container-custom px-4 text-center">
          <h1 className="text-[24px] lg:text-[32px] font-bold uppercase tracking-[0.3em] text-black">
            CONTACT US
          </h1>
          <div className="mt-4 h-1 w-12 bg-black mx-auto" />
          <p className="mt-6 text-[12px] text-gray-500 uppercase tracking-widest max-w-lg mx-auto leading-relaxed font-bold">
            We are here to help you. Reach out to our dedicated support team for assistance with orders, returns, or product inquiries.
          </p>
        </div>
      </div>

      <div className="container-custom px-4 lg:px-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24">
          
          {/* Contact Info */}
          <div className="space-y-10">
            <div className="space-y-8">
              <div className="flex items-start space-x-5">
                <div className="bg-gray-50 p-4 rounded-full">
                  <MessageSquareText size={24} className="text-black" />
                </div>
                <div>
                  <h3 className="text-[14px] font-bold uppercase tracking-widest text-black mb-2">WhatsApp Support</h3>
                  <p className="text-[13px] text-gray-500 uppercase tracking-widest">+91 8050556004</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mt-1">(Support available via WhatsApp during business hours)</p>
                </div>
              </div>

              <div className="flex items-start space-x-5">
                <div className="bg-gray-50 p-4 rounded-full">
                  <Mail size={24} className="text-black" />
                </div>
                <div>
                  <h3 className="text-[14px] font-bold uppercase tracking-widest text-black mb-2">Email Address</h3>
                  <p className="text-[13px] text-gray-500 uppercase tracking-widest underline underline-offset-4">help@orvexa.com</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mt-1">(Expected response within 24-48 Business hours)</p>
                </div>
              </div>

              <div className="flex items-start space-x-5">
                <div className="bg-gray-50 p-4 rounded-full">
                  <Clock size={24} className="text-black" />
                </div>
                <div>
                  <h3 className="text-[14px] font-bold uppercase tracking-widest text-black mb-2">Business Hours</h3>
                  <p className="text-[13px] text-gray-500 uppercase tracking-widest">Monday - Saturday: 10:30 AM to 5:30 PM IST</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mt-1">(Excluding Bank Holidays)</p>
                </div>
              </div>

              <div className="flex items-start space-x-5">
                <div className="bg-gray-50 p-4 rounded-full">
                  <MapPin size={24} className="text-black" />
                </div>
                <div>
                  <h3 className="text-[14px] font-bold uppercase tracking-widest text-black mb-2">Our Office</h3>
                  <address className="not-italic text-[13px] text-gray-500 uppercase tracking-widest leading-relaxed">
                    Orvexa Fashions Pvt Ltd, <br />
                    No 237, 2nd Cross, 7th Main, <br />
                    BTM Layout 2nd Stage, <br />
                    Bangalore, Karnataka - 560076, India
                  </address>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-50 p-8 lg:p-12 border border-gray-100">
            <h2 className="text-[18px] font-bold uppercase tracking-widest text-black mb-8">Send Us A Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input 
                  type="text" 
                  placeholder="NAME *"
                  className="w-full bg-white border border-gray-200 px-5 py-4 text-[11px] font-bold tracking-widest uppercase focus:border-black outline-none transition-colors"
                />
                <input 
                  type="email" 
                  placeholder="EMAIL *"
                  className="w-full bg-white border border-gray-200 px-5 py-4 text-[11px] font-bold tracking-widest uppercase focus:border-black outline-none transition-colors"
                />
              </div>
              <input 
                type="text" 
                placeholder="PHONE NUMBER"
                className="w-full bg-white border border-gray-200 px-5 py-4 text-[11px] font-bold tracking-widest uppercase focus:border-black outline-none transition-colors"
              />
              <textarea 
                rows={4}
                placeholder="YOUR MESSAGE *"
                className="w-full bg-white border border-gray-200 px-5 py-4 text-[11px] font-bold tracking-widest uppercase focus:border-black outline-none transition-colors"
              ></textarea>
              <Button size="lg" className="w-full bg-black text-white hover:bg-gray-900 rounded-none py-7 text-[13px] font-bold uppercase tracking-[0.2em] mt-4">
                 SUBMIT MESSAGE
              </Button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
