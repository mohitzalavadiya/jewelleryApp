import React from 'react';
import { cn } from '@/utils/cn';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  centered?: boolean;
}

export const Section: React.FC<SectionProps> = ({
  children,
  className,
  title,
  subtitle,
  centered = true,
}) => {
  return (
    <section className={cn('py-12 lg:py-20 bg-white', className)}>
      <div className="container-custom px-4 lg:px-10">
        {(title || subtitle) && (
          <div className={cn('mb-12', centered ? 'text-center' : 'text-left')}>
            {title && (
              <h2 className="text-[20px] lg:text-[24px] font-bold text-black tracking-[0.3em] uppercase">
                {title}
              </h2>
            )}
            {title && centered && <div className="mt-4 h-[2px] w-16 bg-black mx-auto" />}
            {subtitle && (
              <span className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em] mt-2 block">
                {subtitle}
              </span>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};
