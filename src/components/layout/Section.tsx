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
    <section className={cn('py-10 lg:py-16', className)}>
      <div className="container-custom">
        {(title || subtitle) && (
          <div className={cn('mb-12 lg:mb-16', centered ? 'text-center' : 'text-left')}>
            {subtitle && (
              <span className="text-gold text-sm font-bold uppercase tracking-[0.3em] mb-4 block">
                {subtitle}
              </span>
            )}
            {title && (
              <h2 className="text-3xl lg:text-5xl font-bold text-brand-dark uppercase tracking-widest leading-tight">
                {title}
              </h2>
            )}
            <div className={cn('mt-6 h-1 w-20 bg-gold', centered ? 'mx-auto' : '')} />
          </div>
        )}
        {children}
      </div>
    </section>
  );
};
