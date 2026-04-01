'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/Button';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <main className="min-h-screen bg-white font-poppins">
      <Navbar />
      
      <div className="pt-24 lg:pt-32 pb-8">
        <div className="container-custom px-4 text-center">
          <h1 className="text-[24px] lg:text-[28px] font-bold uppercase tracking-[0.3em] text-black">
            YOUR BAG
          </h1>
          <div className="mt-4 h-1 w-12 bg-black mx-auto" />
        </div>
      </div>

      <div className="container-custom px-4 lg:px-10 py-12">
        {cart.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag size={48} className="mx-auto text-gray-200 mb-8" />
            <h2 className="text-[18px] font-bold uppercase tracking-widest text-black mb-4">Your bag is empty</h2>
            <p className="text-[12px] text-gray-400 mb-10 max-w-sm mx-auto uppercase tracking-wide">
              Add some of our luxury pieces to your bag to see them here.
            </p>
            <Link href="/collections/all">
              <Button size="lg" className="bg-black text-white hover:bg-gray-900 rounded-none px-12 py-7 text-[13px] font-bold uppercase tracking-widest">
                START SHOPPING
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr,400px] gap-12 xl:gap-20">
            {/* Cart Items List */}
            <div className="space-y-8">
              <div className="hidden lg:grid grid-cols-12 gap-4 border-b border-gray-100 pb-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                <div className="col-span-7">PRODUCT</div>
                <div className="col-span-2 text-center">PRICE</div>
                <div className="col-span-2 text-center">QUANTITY</div>
                <div className="col-span-1 text-right">TOTAL</div>
              </div>

              {cart.map((item) => (
                <div key={item.id} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-b border-gray-100 pb-8">
                  <div className="lg:col-span-7 flex items-start lg:items-center">
                    <div className="relative h-32 w-24 bg-[#F9F9F9] overflow-hidden shrink-0 border border-gray-100">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="ml-6 space-y-2">
                      <h3 className="text-[12px] lg:text-[14px] font-bold text-black uppercase tracking-widest leading-tight">{item.name}</h3>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">{item.category}</p>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="flex items-center text-[10px] text-gray-400 uppercase tracking-widest font-bold hover:text-black transition-colors"
                      >
                        <Trash2 size={12} className="mr-1" />
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="hidden lg:block lg:col-span-2 text-center text-[14px] font-bold text-black">
                    ₹{item.price}
                  </div>

                  <div className="lg:col-span-2 flex justify-start lg:justify-center">
                    <div className="flex items-center border border-gray-200">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-gray-50 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-[12px] font-bold text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-gray-50 transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-1 text-right text-[14px] font-bold text-black">
                    ₹{item.price * item.quantity}
                  </div>
                </div>
              ))}
              
              <div className="pt-6">
                <Link href="/collections/all" className="inline-flex items-center text-[11px] font-bold uppercase tracking-[0.2em] text-black hover:text-gray-600 transition-colors">
                  <ArrowRight size={14} className="mr-2 rotate-180" />
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <div className="bg-[#F9F9F9] p-8 space-y-6 lg:sticky lg:top-32 border border-gray-100">
                <h2 className="text-[16px] font-bold uppercase tracking-widest text-black border-b border-gray-200 pb-4">ORDER Summary</h2>
                
                <div className="space-y-4">
                  <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-gray-500">
                    <span>Subtotal</span>
                    <span className="text-black">₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-gray-500">
                    <span>Shipping</span>
                    <span className="text-black italic">FREE</span>
                  </div>
                  <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-gray-500">
                    <span>GST (Included)</span>
                    <span className="text-black">₹0</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <div className="flex justify-between text-[18px] font-bold uppercase tracking-widest text-black">
                    <span>Total</span>
                    <span>₹{cartTotal}</span>
                  </div>
                </div>

                <div className="space-y-3 pt-4">
                  {/* BUY 2 GET 2 Callout in Summary */}
                  <div className="bg-[#FCEBEB] p-3 text-center">
                    <p className="text-[10px] font-bold text-[#D2141F] tracking-widest uppercase">
                      Code "B2G2" applied at checkout for free gifts!
                    </p>
                  </div>

                  <Button size="lg" className="w-full bg-black text-white hover:bg-gray-900 rounded-none py-7 text-[13px] font-bold uppercase tracking-[0.2em]">
                    PROCEED TO CHECKOUT
                  </Button>
                </div>
                
                <div className="flex items-center justify-center space-x-3 pt-4">
                  <ShieldCheck size={20} className="text-gray-400" />
                  <span className="text-[9px] uppercase tracking-widest font-bold text-gray-400">100% Secure SSL Payment Layer</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
