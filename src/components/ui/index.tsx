import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// 1. Number Ticker Component (Magic UI Animated Counter)
export const NumberTicker: React.FC<{
  value: number;
  direction?: 'up' | 'down';
  delay?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}> = ({ value, className = '', prefix = '', suffix = '' }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200; // ms
    const increment = value / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span className={cn('font-mono font-extrabold tracking-tight', className)}>
      {prefix}{displayValue.toLocaleString()}{suffix}
    </span>
  );
};

// 2. Marquee Component (Magic UI Infinite Carousel)
export const Marquee: React.FC<{
  children: React.ReactNode;
  pauseOnHover?: boolean;
  reverse?: boolean;
  className?: string;
}> = ({ children, pauseOnHover = true, reverse = false, className = '' }) => {
  return (
    <div className={cn('group flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)]', className)}>
      <div
        className={cn(
          'flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row',
          reverse && '[animation-direction:reverse]',
          pauseOnHover && 'group-hover:[animation-play-state:paused]'
        )}
      >
        {children}
        {children}
      </div>
    </div>
  );
};

// 3. Border Beam Component (Magic UI Border Beam Effect)
export const BorderBeam: React.FC<{
  className?: string;
  size?: number;
  duration?: number;
  borderWidth?: number;
  colorFrom?: string;
  colorTo?: string;
  delay?: number;
}> = ({
  className = '',
  size = 200,
  duration = 15,
  borderWidth = 1.5,
  colorFrom = '#03b5d3',
  colorTo = '#2563eb'
}) => {
  return (
    <div
      style={{
        '--size': size,
        '--duration': duration,
        '--border-width': borderWidth,
        '--color-from': colorFrom,
        '--color-to': colorTo,
      } as React.CSSProperties}
      className={cn(
        'pointer-events-none absolute inset-0 rounded-[inherit] [border:calc(var(--border-width)*1px)_solid_transparent]',
        '![mask-clip:padding-box,border-box] ![mask-composite:intersect] [mask:linear-gradient(transparent,transparent),linear-gradient(white,white)]',
        'after:absolute after:aspect-square after:w-[calc(var(--size)*1px)] after:animate-border-beam after:[background:linear-gradient(to_left,var(--color-from),var(--color-to),transparent)] after:[offset-anchor:100%_50%] after:[offset-path:rect(0_auto_auto_0_round_calc(var(--size)*1px))]',
        className
      )}
    />
  );
};

// 4. Shine Border Component (Magic UI Radiant Glowing Edge)
export const ShineBorder: React.FC<{
  children: React.ReactNode;
  className?: string;
  color?: string[];
  borderWidth?: number;
  duration?: number;
}> = ({ children, className = '', color = ['#03b5d3', '#2563eb', '#10b981'], borderWidth = 1, duration = 8 }) => {
  return (
    <div className={cn('relative rounded-xl p-[1px] overflow-hidden group', className)}>
      <div
        className="absolute inset-0 animate-spin-slow opacity-75 group-hover:opacity-100 transition-opacity"
        style={{
          background: `conic-gradient(from 0deg, ${color.join(', ')})`,
          animationDuration: `${duration}s`
        }}
      />
      <div className="relative rounded-[calc(0.75rem-1px)] bg-surface-lowest p-4 h-full w-full">
        {children}
      </div>
    </div>
  );
};

// 5. Shimmer Button Component (Magic UI Radiant CTA)
export const ShimmerButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}> = ({ children, onClick, className = '', type = 'button', disabled = false }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'relative inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-xl font-bold text-white overflow-hidden shadow-lg transition-all active:scale-95 disabled:opacity-50',
        'bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_auto] hover:bg-[position:right_center]',
        className
      )}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
};

// 6. Dot Pattern Component (Magic UI Background Dots)
export const DotPattern: React.FC<{
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  cx?: number;
  cy?: number;
  cr?: number;
  className?: string;
}> = ({
  width = 16,
  height = 16,
  x = 0,
  y = 0,
  cx = 1,
  cy = 1,
  cr = 1,
  className = '',
}) => {
  const id = React.useId();
  return (
    <svg
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 h-full w-full fill-white/10 stroke-white/10', className)}
    >
      <defs>
        <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse" x={x} y={y}>
          <circle id="pattern-circle" cx={cx} cy={cy} r={cr} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
    </svg>
  );
};

// 7. Grid Pattern Component (Magic UI Background Grid)
export const GridPattern: React.FC<{
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  className?: string;
}> = ({ width = 40, height = 40, x = -1, y = -1, className = '' }) => {
  const id = React.useId();
  return (
    <svg
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 h-full w-full stroke-white/5', className)}
    >
      <defs>
        <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse" x={x} y={y}>
          <path d={`M.5 ${height}V.5H${width}`} fill="none" strokeDasharray="0" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
    </svg>
  );
};

// 8. Bento Grid & Bento Card Components
export const BentoGrid: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  return (
    <div className={cn('grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[22rem]', className)}>
      {children}
    </div>
  );
};

// 9. Magic Card Component (Spotlight Hover)
export const MagicCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  gradientColor?: string;
}> = ({ children, className = '', gradientColor = 'rgba(3, 181, 211, 0.15)' }) => {
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouseX(e.clientX - rect.left);
    setMouseY(e.clientY - rect.top);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={cn(
        'group relative rounded-xl border border-outline-variant/30 bg-surface-lowest/70 p-5 backdrop-blur-md transition-all duration-300 hover:border-secondary/50',
        className
      )}
    >
      <div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(400px circle at ${mouseX}px ${mouseY}px, ${gradientColor}, transparent 80%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

// Standard UI Components
export const GlassCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}> = ({ children, className = '', hoverEffect = false }) => {
  return (
    <div
      className={cn(
        'glass-panel rounded-xl p-5 border border-outline-variant/30 text-on-surface shadow-lg',
        hoverEffect && 'glass-panel-hover cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
};

export const Badge: React.FC<{
  variant?: 'primary' | 'secondary' | 'tertiary' | 'error' | 'outline';
  children: React.ReactNode;
  className?: string;
}> = ({ variant = 'primary', children, className = '' }) => {
  const variantStyles = {
    primary: 'bg-primary-container/20 text-primary border border-primary-container/40',
    secondary: 'bg-secondary-container/20 text-secondary border border-secondary-container/40',
    tertiary: 'bg-tertiary-container/20 text-tertiary border border-tertiary-container/40',
    error: 'bg-error-container/20 text-error border border-error-container/40',
    outline: 'border border-outline/40 text-on-surfaceVariant',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide uppercase',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
};

export const Button: React.FC<{
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs min-h-[36px]',
    md: 'px-4 py-2 text-sm min-h-[44px]',
    lg: 'px-6 py-3 text-base font-semibold min-h-[48px]',
  };

  const variantStyles = {
    primary: 'bg-primary-container hover:bg-blue-600 text-white shadow-lg shadow-blue-600/30 border border-blue-400/30',
    secondary: 'bg-secondary-container/80 hover:bg-secondary-container text-white border border-cyan-400/30',
    ghost: 'bg-transparent hover:bg-surface-bright/40 text-on-surface border border-outline/30',
    danger: 'bg-error-container hover:bg-red-700 text-white border border-red-500/40',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed',
        sizeStyles[size],
        variantStyles[variant],
        className
      )}
    >
      {children}
    </button>
  );
};

export const Skeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={cn(
        'animate-pulse bg-surface-bright/40 rounded-lg',
        className
      )}
    />
  );
};
