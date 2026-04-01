import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Section } from '@/components/layout/Section';

const featuredLogos = [
  { name: 'Vogue', url: 'https://rubans.in/cdn/shop/files/vogue_up.svg?v=1685528627' },
  { name: '40 Under 40', url: 'https://rubans.in/cdn/shop/files/40under40l.svg?v=1685529028' },
  { name: 'YourStory', url: 'https://rubans.in/cdn/shop/files/yourstoryl.svg?v=1685529230' },
  { name: 'CEO', url: 'https://rubans.in/cdn/shop/files/ceol.svg?v=1685529081' },
  { name: 'BusinessWorld', url: 'https://rubans.in/cdn/shop/files/bw_businessworld.svg?v=1687260840' },
  { name: 'Elle', url: 'https://rubans.in/cdn/shop/files/ellell.svg?v=1685529175' },
  { name: 'Makers of India', url: 'https://rubans.in/cdn/shop/files/makersofindinai.svg?v=1685529200' },
  { name: 'Cosmopolitan', url: 'https://rubans.in/cdn/shop/files/cosmol.svg?v=1685529152' }
];

export function FeaturedIn() {
  return (
    <Section title="AS FEATURED IN" className="bg-[#FAFAFA] border-t border-gray-100">
      <div className="flex overflow-hidden relative">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 20
          }}
          className="flex items-center space-x-12 md:space-x-24 w-max"
        >
          {[...featuredLogos, ...featuredLogos].map((logo, i) => (
            <div key={`${logo.name}-${i}`} className="relative h-8 md:h-12 w-24 md:w-36 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <Image
                src={logo.url}
                alt={`${logo.name} logo`}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
