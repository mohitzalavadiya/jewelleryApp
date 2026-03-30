import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export const TrendingBanner = () => {
  return (
    <section className="relative h-[500px] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2000&auto=format&fit=crop"
        alt="Trending Collection"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-brand-dark/50" />
      <div className="absolute inset-0 flex items-center justify-center text-center px-4">
        <div className="max-w-3xl text-white">
          <span className="text-gold font-bold uppercase tracking-[0.3em] mb-4 block">Limited Edition</span>
          <h2 className="text-4xl lg:text-6xl font-bold uppercase tracking-widest mb-8">The Royal Wedding Collection</h2>
          <p className="text-lg mb-10 text-gray-200 max-w-xl mx-auto">
            Make your special day even more memorable with our exclusive range of kundan and temple jewellery.
          </p>
          <Link href="/category/necklaces">
            <Button size="lg" className="bg-white text-brand-dark hover:bg-gold hover:text-white border-none px-12">
              Explore Collection
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
