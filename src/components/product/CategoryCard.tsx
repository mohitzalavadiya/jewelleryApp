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
      className="group relative block aspect-7/4 overflow-hidden bg-gray-50 rounded-md shadow-sm"
    >
      <Image
        src={image}
        alt={name}
        fill
        className="object-cover"
      />
      {/* <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="bg-white/80 backdrop-blur-[2px] px-6 py-3 shadow-lg border border-white/40">
          <h3 className="text-[12px] md:text-[14px] font-bold text-black uppercase tracking-[0.2em] text-center">{name}</h3>
        </div>
      </div> */}
    </Link>
  );
};
