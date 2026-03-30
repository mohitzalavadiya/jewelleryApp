'use client';

import React from 'react';
import { cn } from '@/utils/cn';

interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className }) => {
  return (
    <div
      className={cn(
        'animate-pulse bg-beige/50 rounded-sm',
        className
      )}
    />
  );
};

export const ProductSkeleton = () => {
  return (
    <div className="space-y-4">
      <Skeleton className="aspect-4/5 w-full" />
      <div className="space-y-2 flex flex-col items-center">
        <Skeleton className="h-3 w-1/4" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
};
