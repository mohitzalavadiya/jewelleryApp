import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Section } from '@/components/layout/Section';

const budgetTiers = [
  { label: 'Under ₹499', value: '499', image: '/assets/images/banners/budget_499.png' },
  { label: 'Under ₹999', value: '999', image: '/assets/images/banners/budget_999.png' },
  { label: 'Under ₹1499', value: '1499', image: '/assets/images/banners/budget_1499.png' },
  { label: 'Under ₹1999', value: '1999', image: '/assets/images/banners/budget_1999.png' }
];

export function ShopByBudget() {
  return (
    <Section title="SHOP BY BUDGET">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
        {budgetTiers.map((tier) => (
          <div
            key={tier.value}
            className="group relative block aspect-square overflow-hidden bg-gray-50 rounded-md shadow-sm"
          >
            <Link 
              href={`/collections/under-${tier.value}`}
              className="block h-full w-full"
            >
              <Image
                src={tier.image}
                alt={tier.label}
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
