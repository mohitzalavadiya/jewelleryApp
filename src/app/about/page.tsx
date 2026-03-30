import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/layout/Section';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="pt-48 pb-24 bg-beige/10">
        <div className="container-custom text-center">
          <span className="text-gold font-bold uppercase tracking-[0.4em] mb-6 block text-xs">Our Heritage</span>
          <h1 className="text-5xl lg:text-7xl font-serif tracking-tight text-brand-dark">
            Our Story <span className="italic font-light lowercase">at</span> Orvexa
          </h1>
          <div className="mt-8 h-px w-32 bg-gold/30 mx-auto" />
        </div>
      </div>

      <Section className="py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square lg:aspect-4/5 bg-beige overflow-hidden">
            <Image
              src="/images/about_craft.png"
              alt="Our Craftsmanship"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="space-y-10 lg:pl-12">
            <h2 className="text-4xl lg:text-6xl font-serif text-brand-dark leading-tight">
              Crafting Elegance <br /> 
              <span className="italic font-light text-gold">Since 2026</span>
            </h2>
             <p className="text-gray-500 text-lg leading-relaxed font-light tracking-wide">
              Orvexa was born out of a passion for making fine jewellery accessible to every woman. We believe that elegance shouldn't be reserved for special occasions; it should be a part of your everyday life.
            </p>
            <p className="text-gray-500 text-lg leading-relaxed font-light tracking-wide">
              Our pieces are carefully curated and hand-picked to ensure they meet the highest standards of quality and design. From traditional temple jewellery to modern minimalist pieces, every Orvexa creation tells a story of artistry and empowerment.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-6">
              <div className="space-y-2">
                <span className="text-4xl font-bold text-gold">20k+</span>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Happy Customers</p>
              </div>
              <div className="space-y-2">
                <span className="text-4xl font-bold text-gold">500+</span>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Unique Designs</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Vision & Values */}
      <section className="bg-brand-dark py-20 lg:py-32 text-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-6">
              <h3 className="text-xl font-bold uppercase tracking-[0.2em] text-gold">Our Vision</h3>
              <p className="text-gray-400 leading-relaxed">To be the global leader in premium imitation jewellery, empowering women to express their unique style.</p>
            </div>
            <div className="space-y-6">
              <h3 className="text-xl font-bold uppercase tracking-[0.2em] text-gold">Our Mission</h3>
              <p className="text-gray-400 leading-relaxed">To provide exceptionally crafted, high-quality jewellery that celebrates every woman's journey with grace.</p>
            </div>
            <div className="space-y-6">
              <h3 className="text-xl font-bold uppercase tracking-[0.2em] text-gold">Our Promise</h3>
              <p className="text-gray-400 leading-relaxed">Quality, transparency, and a customer experience that's as premium as our jewellery.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
