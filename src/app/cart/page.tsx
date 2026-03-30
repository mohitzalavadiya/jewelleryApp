'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/layout/Section';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/Button';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="pt-32 pb-16 bg-beige/30">
        <div className="container-custom text-center">
          <span className="text-gold font-bold uppercase tracking-[0.3em] mb-4 block">Bag</span>
          <h1 className="text-4xl lg:text-6xl font-bold uppercase tracking-widest text-brand-dark">
            Your Cart
          </h1>
          <div className="mt-6 h-1 w-20 bg-gold mx-auto" />
        </div>
      </div>

      <Section className="py-12 lg:py-20">
        {cart.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag size={64} className="mx-auto text-beige mb-8" />
            <h2 className="text-2xl font-bold uppercase tracking-widest text-brand-dark mb-4">Your cart is empty</h2>
            <p className="text-gray-500 mb-10 max-w-md mx-auto">Looks like you haven't added any elegant pieces to your bag yet. Explore our collections and find something you love.</p>
            <Link href="/category/all">
              <Button size="lg" className="px-12">Start Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-8">
              <div className="hidden md:grid grid-cols-6 gap-4 border-b border-beige pb-4 text-xs font-bold uppercase tracking-widest text-gray-400 text-center">
                <div className="col-span-3 text-left">Product</div>
                <div>Price</div>
                <div>Quantity</div>
                <div>Total</div>
              </div>

              {cart.map((item) => (
                <div key={item.id} className="grid grid-cols-1 md:grid-cols-6 gap-6 items-center border-b border-beige pb-8 text-center md:text-left">
                  <div className="md:col-span-3 flex items-center text-left">
                    <div className="relative h-24 w-20 bg-beige overflow-hidden shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="ml-6">
                      <h3 className="text-sm font-bold text-brand-dark uppercase tracking-wide leading-tight">{item.name}</h3>
                      <p className="text-xs text-gold uppercase tracking-widest mt-1">{item.category}</p>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="mt-4 flex items-center text-[10px] text-gray-400 uppercase tracking-widest hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={12} className="mr-1" />
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="text-sm font-bold text-brand-dark">
                    <span className="md:hidden text-gray-400 mr-2">Price:</span>
                    ₹{item.price}
                  </div>

                  <div className="flex justify-center">
                    <div className="flex items-center border border-beige bg-white">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-beige transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-xs font-bold text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-beige transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  <div className="text-sm font-bold text-brand-dark">
                    <span className="md:hidden text-gray-400 mr-2">Total:</span>
                    ₹{item.price * item.quantity}
                  </div>
                </div>
              ))}
              
              <div className="pt-6">
                <Link href="/category/all" className="inline-flex items-center text-xs font-bold uppercase tracking-[0.2em] text-brand-dark hover:text-gold transition-colors">
                  <ArrowRight size={14} className="mr-2 rotate-180" />
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-beige/20 p-8 h-fit lg:sticky lg:top-32">
              <h2 className="text-xl font-bold uppercase tracking-widest text-brand-dark mb-8 border-b border-beige pb-4">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm uppercase tracking-widest text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between text-sm uppercase tracking-widest text-gray-600">
                  <span>Shipping</span>
                  <span className="text-gold font-bold">Calculated at checkout</span>
                </div>
                <div className="flex justify-between text-sm uppercase tracking-widest text-gray-600">
                  <span>Tax</span>
                  <span className="font-bold">Included</span>
                </div>
              </div>

              <div className="border-t border-beige pt-4 mb-10">
                <div className="flex justify-between text-lg font-bold uppercase tracking-widest text-brand-dark">
                  <span>Total</span>
                  <span className="text-2xl text-gold">₹{cartTotal}</span>
                </div>
              </div>

              <Button size="lg" className="w-full py-5 uppercase tracking-[0.2em] text-sm">
                Proceed to Checkout
              </Button>
              
              <p className="mt-6 text-[10px] text-center text-gray-400 uppercase tracking-widest leading-relaxed">
                Secure SSL Encrypted Checkout. <br />
                All Major Cards Accepted.
              </p>
            </div>
          </div>
        )}
      </Section>

      <Footer />
    </main>
  );
}
