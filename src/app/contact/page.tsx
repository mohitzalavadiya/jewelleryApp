import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="pt-48 pb-24 bg-beige/10">
        <div className="container-custom text-center">
          <span className="text-gold font-bold uppercase tracking-[0.4em] mb-6 block text-xs">Get In Touch</span>
          <h1 className="text-5xl lg:text-7xl font-serif tracking-tight text-brand-dark">
            Connect <span className="italic font-light lowercase">with</span> Us
          </h1>
          <div className="mt-8 h-px w-32 bg-gold/30 mx-auto" />
        </div>
      </div>

      <Section className="py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Details */}
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl font-serif text-brand-dark mb-8">Let's Start a Conversation</h2>
              <p className="text-gray-500 mb-10 leading-relaxed text-lg font-light tracking-wide">
                Have a question about our collections or need assistance with an order? Our dedicated team is here to help you find the perfect piece.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="h-12 w-12 bg-beige flex items-center justify-center shrink-0">
                  <MapPin className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-brand-dark mb-1">Our Flagship Store</h4>
                  <p className="text-gray-500 text-sm">123 Jewellery Lane, Ring Road, Surat, Gujarat 395001, India</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="h-12 w-12 bg-beige flex items-center justify-center shrink-0">
                  <Phone className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-brand-dark mb-1">Call Us</h4>
                  <p className="text-gray-500 text-sm">+91 98765 43210 (Mon-Sat, 10am - 7pm)</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="h-12 w-12 bg-beige flex items-center justify-center shrink-0">
                  <Mail className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-brand-dark mb-1">Email Us</h4>
                  <p className="text-gray-500 text-sm">hello@orvexa.com / support@orvexa.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="h-12 w-12 bg-beige flex items-center justify-center shrink-0">
                  <Clock className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-brand-dark mb-1">Working Hours</h4>
                  <p className="text-gray-500 text-sm">Monday to Saturday: 10:00 AM - 07:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-12 shadow-luxury rounded-2xl border border-beige/50">
            <h3 className="text-3xl font-serif text-brand-dark mb-10 text-center">Send A Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Your Name</label>
                  <input type="text" className="w-full border-b border-beige focus:border-gold py-2 transition-colors outline-none bg-transparent" placeholder="Full Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                  <input type="email" className="w-full border-b border-beige focus:border-gold py-2 transition-colors outline-none bg-transparent" placeholder="email@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Subject</label>
                <input type="text" className="w-full border-b border-beige focus:border-gold py-2 transition-colors outline-none bg-transparent" placeholder="How can we help?" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Your Message</label>
                <textarea rows={4} className="w-full border-b border-beige focus:border-gold py-2 transition-colors outline-none bg-transparent resize-none" placeholder="Type your message here..." />
              </div>
              <Button size="lg" className="w-full py-4 tracking-widest uppercase text-xs">Send Message</Button>
            </form>
          </div>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
