'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/product/ProductCard';
import { products } from '@/data/products';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';
import { ShieldCheck, RotateCcw, Star, ChevronRight, ChevronDown, Share2 } from 'lucide-react';
import { cn } from '@/utils/cn';
import { OffersBar } from '@/components/product/OffersBar';
import { DeliveryCheck } from '@/components/product/DeliveryCheck';

const AccordionItem = ({ title, children, isOpenDefault = false }: { title: string, children: React.ReactNode, isOpenDefault?: boolean }) => {
  const [isOpen, setIsOpen] = useState(isOpenDefault);
  return (
    <div className="border-b border-gray-100">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4 text-black font-bold uppercase tracking-widest text-[12px]"
      >
        {title}
        {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
      </button>
      {isOpen && <div className="pb-4 text-[12px] text-gray-500 leading-relaxed tracking-wide uppercase">{children}</div>}
    </div>
  );
};

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl uppercase tracking-widest text-black font-bold">Product Not Found</p>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => (p.category === product.category && p.id !== product.id))
    .slice(0, 4);

  const images = [product.image, product.secondaryImage || product.image, product.image];

  return (
    <main className="min-h-screen bg-white font-poppins">
      <Navbar />
      
      <div className="pt-24 lg:pt-32 pb-20">
        <div className="container-custom px-4 lg:px-10">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-gray-400 mb-8 overflow-hidden whitespace-nowrap">
            <Link href="/" className="hover:text-black">Home</Link>
            <ChevronRight size={10} />
            <Link href={`/collections/${product.category.toLowerCase()}`} className="hover:text-black">{product.category}</Link>
            <ChevronRight size={10} />
            <span className="text-black truncate">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[600px,1fr] gap-12 xl:gap-24 items-start">
            {/* Left: Thumbnail + Main Gallery */}
            <div className="flex gap-4">
              {/* Thumbnail Stripe */}
              <div className="hidden lg:flex flex-col space-y-3 shrink-0">
                {images.map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setSelectedImage(idx)}
                    className={cn(
                      "relative w-20 aspect-4/5 overflow-hidden border transition-all duration-300",
                      selectedImage === idx ? "border-black scale-105" : "border-gray-100 hover:border-gray-300"
                    )}
                  >
                    <Image src={img} alt={`${product.name} thumbnail`} fill className="object-cover" />
                  </button>
                ))}
              </div>

              {/* Main Image */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F9F9F9] group cursor-zoom-in">
                <Image
                  src={images[selectedImage]}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Sale Badge */}
                <div className="absolute top-4 left-4 bg-[#D2141F] text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest">
                  {product.discount}% OFF
                </div>
              </div>
            </div>

            {/* Right: Sticky Product Info */}
            <div className="lg:sticky lg:top-32 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h1 className="text-[20px] lg:text-[26px] font-bold text-black uppercase tracking-[0.1em] leading-tight max-w-[80%]">
                    {product.name}
                  </h1>
                  <button className="p-2 border border-black/10 rounded-full hover:bg-gray-50 transition-colors">
                    <Share2 size={18} className="text-gray-600" />
                  </button>
                </div>
                {/* Rating Badge */}
                <div className="flex items-center space-x-2 bg-[#F9F9F9] w-fit px-3 py-1 rounded-sm border border-black/5">
                  <span className="text-[12px] font-bold text-black">4.8</span>
                  <div className="flex items-center text-black">
                    <Star size={12} className="fill-black" />
                  </div>
                  <div className="w-[1px] h-3 bg-gray-300" />
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">128 Ratings</span>
                </div>
              </div>

              {/* Price Block */}
              <div className="space-y-4 pt-2">
                <div className="flex items-baseline space-x-4">
                  <span className="text-[28px] font-bold text-black">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-[18px] text-gray-400 line-through font-medium">₹{product.originalPrice}</span>
                  )}
                  <span className="text-[16px] text-[#2E7D32] font-bold uppercase tracking-widest">
                    ({product.discount}% OFF)
                  </span>
                </div>
                <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold">Inclusive of all taxes</p>
                
                {/* Orvexa Coins Loyalty Pricing */}
                <div className="bg-[#FFF8E1] border border-[#FFE082] p-3 rounded-sm flex items-center justify-between">
                  <p className="text-[11px] font-bold text-black uppercase tracking-widest">
                    Get it for <span className="text-[#D2141F]">₹{Math.floor(product.price * 0.95)}</span> by using 39 Orvexa Coins
                  </p>
                  <div className="bg-[#D2141F] text-white text-[12px] w-5 h-5 rounded-full flex items-center justify-center font-bold">i</div>
                </div>
              </div>

              {/* Coupons & Offers Bar */}
              <OffersBar />

              {/* Delivery Checker */}
              <DeliveryCheck />

              {/* CTA Buttons */}
              <div className="flex flex-col space-y-4 pt-6">
                <Button 
                  size="lg" 
                  className="w-full bg-black text-white hover:bg-gray-900 rounded-none h-14 text-[13px] font-bold uppercase tracking-[0.3em] transition-all duration-300 active:scale-[0.98]"
                  onClick={() => addToCart(product)}
                >
                  ADD TO CART
                </Button>
                
                <div className="flex items-center justify-center gap-12 py-6 border-y border-gray-100">
                  <div className="flex flex-col items-center space-y-2 cursor-pointer group">
                    <RotateCcw size={20} className="text-gray-400 group-hover:text-black transition-colors" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 group-hover:text-black">Easy Return</span>
                  </div>
                  <div className="flex flex-col items-center space-y-2 cursor-pointer group">
                    <ShieldCheck size={20} className="text-gray-400 group-hover:text-black transition-colors" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 group-hover:text-black">Premium Quality</span>
                  </div>
                </div>
              </div>

              {/* Product Info Accordion */}
              <div className="pt-4 divide-y divide-gray-100">
                <AccordionItem title="Description, Material & Care" isOpenDefault>
                  <p className="mb-4">{product.description}</p>
                  <ul className="space-y-1">
                    <li>• HANDCRAFTED DESIGN WITH SEMI-PRECIOUS STONES</li>
                    <li>• MATERIAL: BRASS WITH 22K GOLD PLATING</li>
                    <li>• CARE: AVOID CONTACT WITH WATER AND PERFUME</li>
                  </ul>
                </AccordionItem>
                <AccordionItem title="Other Informations">
                   <p className="text-[11px] text-gray-400">Manufactured and Marketed by ORVEXA Luxury Pvt Ltd. Country of Origin: India. All trademarks reproduced in this website, which are not the property of, or licensed to the operator, are acknowledged on the website.</p>
                </AccordionItem>
              </div>
            </div>
          </div>

          {/* Related Products Section */}
          <div className="mt-32 pt-20 border-t border-gray-100">
            <h2 className="text-center text-[20px] lg:text-[24px] font-bold text-black uppercase tracking-widest mb-12">
              YOU MAY ALSO LIKE
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
