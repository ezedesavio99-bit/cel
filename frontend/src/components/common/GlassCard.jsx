import React from 'react';
import { cn } from '@/lib/utils';

export const GlassCard = React.forwardRef(({ className, children, hover = true, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl',
        'shadow-[0_10px_40px_rgba(0,0,0,0.45)]',
        'before:content-[""] before:absolute before:inset-0 before:rounded-2xl before:bg-[radial-gradient(700px_circle_at_20%_0%,rgba(255,255,255,0.08),transparent_40%)] before:pointer-events-none',
        hover && 'transition-[box-shadow,transform,background-color] duration-300 hover:bg-white/[0.06] hover:shadow-[0_18px_60px_rgba(0,0,0,0.55)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});
GlassCard.displayName = 'GlassCard';
