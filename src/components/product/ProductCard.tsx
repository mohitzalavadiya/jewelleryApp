'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Product } from '@/types/product';
import { useCart } from '@/context/CartContext';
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
    <div className="group relative bg-white flex flex-col h-full w-full">
      {/* Product Image Container */}
      <div className="relative aspect-4/5 overflow-hidden bg-gray-50 mb-4 w-full">
        <Link href={`/product/${product.id}`} className="block h-full w-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className={cn(
              "object-cover transition-opacity duration-500",
              product.secondaryImage ? "opacity-100 group-hover:opacity-0" : "opacity-100"
            )}
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          {product.secondaryImage && (
            <Image
              src={product.secondaryImage}
              alt={`${product.name} alternate`}
              fill
              className="object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          )}
        </Link>

        {/* Discount Badge - Rubans style: Red square at bottom right of image */}
        {product.discount && (
          <div className="absolute bottom-0 right-0 bg-[#E31E24] text-white text-[11px] font-bold px-2 py-1 leading-none z-10">
            -{product.discount}%
          </div>
        )}

        {/* Wishlist Button - Top right square */}
        <button className="absolute top-2 right-2 p-2 bg-white/80 hover:bg-white text-gray-500 hover:text-red-500 transition-colors z-10">
          <Heart size={18} strokeWidth={1.5} />
        </button>
      </div>

      {/* Product Content */}
      <div className="flex flex-col grow px-1 w-full">
        <Link href={`/product/${product.id}`} className="group-hover:text-gray-700 transition-colors block w-full">
          <h3 className="text-[13px] leading-tight font-sans text-gray-800 mb-2 min-h-[32px] line-clamp-2 w-full">
            {product.name}
          </h3>
        </Link>

        <div className="mt-auto w-full">
          <div className="flex items-center gap-2 mb-3 max-w-full flex-wrap">
            <span className="text-[15px] font-bold text-black font-sans shrink-0">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-[13px] text-gray-400 line-through font-sans min-w-0 truncate">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full bg-black text-white py-2.5 text-[12px] font-bold tracking-wider uppercase transition-colors hover:bg-gray-800"
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
};
