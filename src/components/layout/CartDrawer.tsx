'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

export const CartDrawer = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, isCartOpen, setIsCartOpen } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-100"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-101 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-beige flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ShoppingBag size={20} className="text-brand-dark" />
                <h2 className="text-lg font-bold uppercase tracking-widest text-brand-dark">Your Bag ({cart.length})</h2>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-beige transition-colors rounded-full"
              >
                <X size={24} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="h-20 w-20 bg-beige rounded-full flex items-center justify-center mb-2">
                    <ShoppingBag size={32} className="text-gray-400" />
                  </div>
                  <h3 className="text-lg font-bold uppercase tracking-widest text-brand-dark">Your bag is empty</h3>
                  <p className="text-sm text-gray-400 max-w-[200px]">Find something special to add to your collection.</p>
                  <Button 
                    variant="outline" 
                    className="mt-4 uppercase tracking-widest text-xs"
                    onClick={() => setIsCartOpen(false)}
                  >
                    Start Shopping
                  </Button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex space-x-4 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="relative h-24 w-20 bg-beige overflow-hidden shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-bold uppercase tracking-wide truncate pr-2">{item.name}</h4>
                        <span className="text-sm font-bold">₹{item.price}</span>
                      </div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1 mb-3">{item.category}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-beige bg-white">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 hover:bg-beige transition-colors"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="w-8 text-[10px] font-bold text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 hover:bg-beige transition-colors"
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-[10px] uppercase tracking-widest text-gray-400 hover:text-red-500 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-beige space-y-4 bg-beige/10">
                <div className="flex justify-between items-center text-sm uppercase tracking-widest">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-bold text-lg">₹{cartTotal}</span>
                </div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest text-center">
                  Shipping & taxes calculated at checkout
                </p>
                <div className="grid grid-cols-1 gap-3">
                  <Link href="/cart" onClick={() => setIsCartOpen(false)}>
                    <Button variant="outline" className="w-full py-4 uppercase tracking-[0.2em] text-[10px]">
                      View Full Bag
                    </Button>
                  </Link>
                  <Button className="w-full py-4 uppercase tracking-[0.2em] text-[10px]">
                    Proceed to Checkout
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
