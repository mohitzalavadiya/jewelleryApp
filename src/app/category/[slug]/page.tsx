'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/layout/Section';
import { ProductCard } from '@/components/product/ProductCard';
import { products } from '@/data/products';
import { ChevronDown, Filter, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/utils/cn';

export default function CategoryPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 10000]);

  const categoryName = slug === 'all' ? 'All Collections' : slug.charAt(0).toUpperCase() + slug.slice(1);

  const filteredProducts = useMemo(() => {
    let result = slug === 'all' 
      ? products 
      : products.filter(p => p.category.toLowerCase() === slug.toLowerCase());
    
    // Sort logic (UI only for now)
    if (sortBy === 'price-low') result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') result = [...result].sort((a, b) => b.price - a.price);
    
    return result;
  }, [slug, sortBy]);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Category Header */}
      <div className="pt-48 pb-24 bg-beige/10">
        <div className="container-custom text-center">
          <span className="text-gold font-bold uppercase tracking-[0.4em] mb-6 block text-xs">Collection</span>
          <h1 className="text-5xl lg:text-7xl font-serif tracking-tight text-brand-dark">
            {categoryName}
          </h1>
          <div className="mt-8 h-px w-32 bg-gold/30 mx-auto" />
        </div>
      </div>

      <Section className="py-12">
        {/* Filters & Sorting UI */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 border-b border-beige pb-6 space-y-4 md:space-y-0">
          <div className="flex items-center space-x-6">
            <button className="flex items-center space-x-2 text-sm font-bold uppercase tracking-widest text-brand-dark hover:text-gold transition-colors">
              <Filter size={18} />
              <span>Filters</span>
            </button>
            <p className="text-sm text-gray-500 uppercase tracking-widest">
              Showing {filteredProducts.length} Products
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative group">
              <button className="flex items-center space-x-2 text-sm font-bold uppercase tracking-widest text-brand-dark">
                <span>Sort By: {sortBy.replace('-', ' ')}</span>
                <ChevronDown size={16} />
              </button>
              {/* Dropdown Menu (UI only) */}
              <div className="absolute top-full right-0 mt-2 w-48 bg-white shadow-xl border border-beige opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
                {['featured', 'price-low', 'price-high', 'newest'].map((option) => (
                  <button
                    key={option}
                    onClick={() => setSortBy(option)}
                    className={cn(
                      "w-full text-left px-4 py-2 text-xs uppercase tracking-widest hover:bg-beige transition-colors",
                      sortBy === option ? "font-bold text-gold" : "text-brand-dark"
                    )}
                  >
                    {option.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid with Staggered Animation */}
        <motion.div 
          key={`${slug}-${sortBy}`} // Re-animate on filter/sort change
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12"
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-xl text-gray-500 uppercase tracking-widest">No products found in this category.</p>
          </div>
        )}
      </Section>

      <Footer />
    </main>
  );
}
