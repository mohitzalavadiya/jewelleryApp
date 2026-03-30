'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Heart } from 'lucide-react';
import { Product } from '@/data/products';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, setIsCartOpen } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setIsCartOpen(true);
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        show: { 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
        }
      }}
      whileHover={{ y: -10 }}
      className="group relative bg-white overflow-hidden transition-all duration-500 hover:shadow-luxury"
    >
      {/* Product Image */}
      <div className="relative aspect-4/5 overflow-hidden bg-beige">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className={cn(
            "object-cover transition-all duration-700 group-hover:scale-110",
            product.secondaryImage ? "opacity-100 group-hover:opacity-0" : "opacity-100"
          )}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {product.secondaryImage && (
          <Image
            src={product.secondaryImage}
            alt={`${product.name} alternate`}
            fill
            className="object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 scale-110 group-hover:scale-100"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.discount && (
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
              -{product.discount}%
            </span>
          )}
          {product.isNew && (
            <span className="bg-gold text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
              New
            </span>
          )}
          {product.isBestseller && (
            <span className="bg-brand-dark text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
              Bestseller
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full text-brand-dark hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300">
          <Heart size={16} />
        </button>

        {/* Quick Add Button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-linear-to-t from-black/20 to-transparent">
          <Button 
            onClick={handleAddToCart}
            className="w-full bg-white text-brand-dark hover:bg-gold hover:text-white border-none py-6 uppercase tracking-[0.2em] text-[10px]"
          >
            <ShoppingBag size={14} className="mr-2" />
            Quick Add
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <Link href={`/product/${product.id}`} className="block border-t border-beige pt-4 p-2 text-center">
        <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">{product.category}</p>
        <h3 className="text-sm font-serif text-brand-dark uppercase tracking-[0.15em] truncate group-hover:text-gold transition-colors duration-300">
          {product.name}
        </h3>
        <div className="mt-2 flex items-center justify-center space-x-2">
          <span className="text-sm font-bold text-brand-dark">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>
          )}
        </div>
      </Link>
    </motion.div>
  );
};
