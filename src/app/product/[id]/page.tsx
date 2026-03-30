'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/layout/Section';
import { ProductCard } from '@/components/product/ProductCard';
import { products } from '@/data/products';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';
import { Truck, ShieldCheck, RotateCcw, Star, Minus, Plus, ChevronRight, ChevronDown } from 'lucide-react';
import { TrustBadges } from '@/components/ui/TrustBadges';
import { cn } from '@/utils/cn';

const AccordionItem = ({ title, children, isOpenDefault = false }: { title: string, children: React.ReactNode, isOpenDefault?: boolean }) => {
  const [isOpen, setIsOpen] = useState(isOpenDefault);
  return (
    <div className="border-b border-beige">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4 text-brand-dark font-bold uppercase tracking-widest text-sm"
      >
        {title}
        {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
      </button>
      {isOpen && <div className="pb-4">{children}</div>}
    </div>
  );
};

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-2xl uppercase tracking-widest text-gold font-bold">Product Not Found</p>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Product Detail Section */}
      <section className="pt-32 pb-20 lg:pt-40">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-4/5 overflow-hidden bg-beige group">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="relative aspect-square bg-beige cursor-pointer border border-transparent hover:border-gold transition-colors">
                    <Image
                      src={product.image}
                      alt={`${product.name} thumbnail ${i}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <span className="text-gold font-bold uppercase tracking-[0.3em] mb-4">
                {product.category}
              </span>
              <h1 className="text-3xl lg:text-5xl font-bold text-brand-dark uppercase tracking-widest mb-6">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-4 mb-8">
                <div className="flex items-center text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-gold" />
                  ))}
                </div>
                <span className="text-xs text-gray-500 uppercase tracking-widest">(24 Customer Reviews)</span>
              </div>

              <div className="flex items-center space-x-4 mb-10">
                <span className="text-2xl font-bold text-brand-dark">₹{product.price}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-xl text-gray-400 line-through">₹{product.originalPrice}</span>
                    <span className="bg-pink text-brand-dark text-xs font-bold px-2 py-1 uppercase tracking-widest">
                      {product.discount}% OFF
                    </span>
                  </>
                )}
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center space-x-6 mb-10">
                <span className="text-sm font-bold uppercase tracking-widest text-brand-dark">Quantity</span>
                <div className="flex items-center border border-beige">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-beige transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-beige transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
                <Button 
                  size="lg" 
                  className="flex-1 py-5 uppercase tracking-[0.2em] text-sm"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </Button>
              </div>

              {/* Features Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-beige">
                <div className="flex items-center space-x-3 text-xs uppercase tracking-widest font-bold text-gray-500">
                  <Truck size={20} className="text-gold shrink-0" />
                  <span>Free Shipping</span>
                </div>
                <div className="flex items-center space-x-3 text-xs uppercase tracking-widest font-bold text-gray-500">
                  <ShieldCheck size={20} className="text-gold shrink-0" />
                  <span>1 Year Warranty</span>
                </div>
                <div className="flex items-center space-x-3 text-xs uppercase tracking-widest font-bold text-gray-500">
                  <RotateCcw size={20} className="text-gold shrink-0" />
                  <span>7 Days Return</span>
                </div>
              </div>

              {/* Specs Accordion */}
              <div className="pt-10 space-y-4">
                <AccordionItem title="Description" isOpenDefault>
                  <p className="text-sm text-gray-400 leading-relaxed uppercase tracking-wider">
                    {product.description}
                  </p>
                </AccordionItem>
                <AccordionItem title="Product Details & Care">
                  <ul className="text-xs text-gray-400 space-y-2 uppercase tracking-widest leading-loose">
                    <li>• Material: 22K Gold Plated Brass</li>
                    <li>• Stones: High Quality Zirconia / Kundan</li>
                    <li>• Weight: Approx 25g - 35g</li>
                    <li>• Care: Avoid contact with water and perfume</li>
                    <li>• Storage: Store in a dry, cool place in our custom box</li>
                  </ul>
                </AccordionItem>
                <AccordionItem title="Shipping & Returns">
                  <p className="text-xs text-gray-400 uppercase tracking-widest leading-loose">
                    Free shipping on all orders above ₹999. Usually ships within 2-3 business days. Easy 15-day return policy for unused items in original packaging.
                  </p>
                </AccordionItem>
              </div>

              {/* Trust Badges */}
              <div className="pt-16 border-t border-beige">
                <TrustBadges className="opacity-80" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <Section title="You May Also Like" subtitle="Related Products" className="bg-beige/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Section>
      )}

      <Footer />
    </main>
  );
}
