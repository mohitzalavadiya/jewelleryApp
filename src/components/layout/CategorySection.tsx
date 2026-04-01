import React from 'react';
import { Section } from '@/components/layout/Section';
import { CategoryCard } from '@/components/product/CategoryCard';

const categories = [
  {
    name: 'Earrings',
    image: '/assets/images/banners/trend_2_hover.jpg',
    href: '/collections/earrings'
  },
  {
    name: 'Jewellery Set',
    image: '/assets/images/banners/trend_1_hover.jpg',
    href: '/collections/jewellery-sets'
  },
  {
    name: 'Necklaces',
    image: '/assets/images/banners/trend_3_hover.jpg',
    href: '/collections/necklaces-and-pendants'
  },
  {
    name: 'Rings',
    image: '/assets/images/banners/trend_4_hover.jpg',
    href: '/collections/rings'
  },
  {
    name: 'Wristwear',
    image: '/assets/images/banners/trend_5_hover.jpg',
    href: '/collections/wristwear'
  },
  {
    name: 'Head Jewellery',
    image: '/assets/images/banners/trend_6_hover.jpg',
    href: '/collections/all'
  }
];

export const CategorySection = () => {
  return (
    <Section title="SHOP BY CATEGORY">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {categories.map((cat) => (
          <CategoryCard key={cat.name} {...cat} />
        ))}
      </div>
    </Section>
  );
};
