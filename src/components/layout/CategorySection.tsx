import React from 'react';
import { Section } from '@/components/layout/Section';
import { CategoryCard } from '@/components/product/CategoryCard';

const categories = [
  {
    name: 'Earrings',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop',
    href: '/category/earrings'
  },
  {
    name: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop',
    href: '/category/necklaces'
  },
  {
    name: 'Bangles',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop',
    href: '/category/bangles'
  },
  {
    name: 'Rings',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop',
    href: '/category/rings'
  }
];

export const CategorySection = () => {
  return (
    <Section title="Shop By Category" subtitle="Collections">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <CategoryCard key={cat.name} {...cat} />
        ))}
      </div>
    </Section>
  );
};
