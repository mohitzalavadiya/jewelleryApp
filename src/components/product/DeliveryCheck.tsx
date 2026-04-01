'use client';

import React, { useState } from 'react';
import { MapPin, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/utils/cn';

export const DeliveryCheck = () => {
  const [pincode, setPincode] = useState('');
  const [status, setStatus] = useState<'idle' | 'checking' | 'success' | 'error'>('idle');

  const handleCheck = () => {
    if (pincode.length !== 6) {
      setStatus('error');
      return;
    }
    setStatus('checking');
    setTimeout(() => {
      setStatus('success');
    }, 1000);
  };

  return (
    <div className="pt-6 border-t border-gray-100 space-y-4">
      <h3 className="text-[12px] font-bold uppercase tracking-widest text-black flex items-center gap-2">
        <MapPin size={16} /> CHECK DELIVERY
      </h3>
      
      <div className="flex gap-2">
        <div className="relative flex-1">
          <input 
            type="text" 
            placeholder="ENTER PINCODE"
            value={pincode}
            onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            className="w-full h-12 px-4 text-[12px] font-bold tracking-widest border border-gray-200 focus:border-black outline-none transition-colors uppercase placeholder:text-gray-300"
          />
          {status === 'success' && (
            <CheckCircle2 size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-green-600" />
          )}
          {status === 'error' && (
            <XCircle size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-red-600" />
          )}
        </div>
        <button 
          onClick={handleCheck}
          disabled={status === 'checking'}
          className={cn(
            "px-6 h-12 text-[11px] font-bold uppercase tracking-widest transition-all duration-300",
            status === 'checking' ? "bg-gray-100 text-gray-400" : "bg-black text-white hover:bg-gray-800"
          )}
        >
          {status === 'checking' ? 'CHECKING...' : 'CHECK'}
        </button>
      </div>

      {status === 'success' && (
        <p className="text-[10px] font-bold text-green-700 uppercase tracking-widest">
          Delivery available by Friday, Apr 4th
        </p>
      )}
      {status === 'error' && (
        <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">
          Please enter a valid 6-digit pincode
        </p>
      )}
      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">
        Free shipping on all prepaid orders
      </p>
    </div>
  );
};
