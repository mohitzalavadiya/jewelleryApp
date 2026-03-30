import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface CategoryCardProps {
  name: string;
  image: string;
  href: string;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ name, image, href }) => {
  return (
    <Link 
      href={href}
      className="group relative block aspect-square overflow-hidden bg-beige"
    >
      <Image
        src={image}
        alt={name}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white uppercase tracking-[0.2em] mb-2">{name}</h3>
          <span className="inline-block h-0.5 w-12 bg-gold transform origin-left transition-transform duration-500 group-hover:scale-x-150" />
          <p className="mt-4 text-xs font-bold text-white opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 tracking-widest uppercase">
            Shop Now
          </p>
        </div>
      </div>
    </Link>
  );
};
