'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Section } from '@/components/layout/Section';

const trendBanners = [
  { image: '/assets/images/banners/trend_exact_1.png', link: '/collections/classic-gold', title: 'Classic Gold' },
  { image: '/assets/images/banners/trend_exact_2.png', link: '/collections/stainless-steel', title: 'Stainless Steel' },
  { image: '/assets/images/banners/trend_exact_3.png', link: '/collections/emerald-affair', title: 'Emerald Affair' },
  { image: '/assets/images/banners/trend_exact_4.png', link: '/collections/demi-fine', title: 'Demi-fine' },
  { image: '/assets/images/banners/trend_exact_5.png', link: '/collections/temple-jewellery', title: 'Temple' },
  { image: '/assets/images/banners/trend_exact_6.png', link: '/collections/gift-sets', title: 'Gift Sets' }
];

export function SeasonTrends() {
  return (
    <Section title="SHOP BY SEASON TRENDS">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {trendBanners.map((trend, index) => (
          <div
            key={index}
            className="group relative block aspect-7/4 overflow-hidden bg-gray-50 rounded-md shadow-sm"
          >
            <Link href={trend.link} className="block h-full w-full">
              <Image
                src={trend.image}
                alt={trend.title}
                fill
                className="object-cover"
              />
            </Link>
          </div>
        ))}
      </div>
    </Section>
  );
}
