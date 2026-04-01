import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export const TrendingBanner = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      <Link href="/collections/trending-1" className="relative aspect-[16/9] block overflow-hidden group">
        <Image
          src="https://rubans.in/cdn/shop/files/Banner_1_2709d7ca-b8aa-4438-b47f-44912dd17495.png?v=1738792498"
          alt="Promotional Banner 1"
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
      <Link href="/collections/trending-2" className="relative aspect-[16/9] block overflow-hidden group">
        <Image
          src="https://rubans.in/cdn/shop/files/Banner_2_b86067cd-2f83-4ebf-8e41-b6d927b363df.png?v=1738792310"
          alt="Promotional Banner 2"
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
    </div>
  );
};
