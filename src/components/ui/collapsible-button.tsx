'use client';

import React, { useState } from 'react';
import { LazyMotion, m } from 'framer-motion';
import { cn } from '@/lib/utils';

// Dynamically import features to reduce initial bundle size
const loadFeatures = () => import('@/lib/framer-motion/features').then(res => res.default);

interface CollapsibleButtonProps {
  icon: React.ReactNode;
  text: string;
  onClick: (e: React.MouseEvent) => void;
  isActive?: boolean;
  disabled?: boolean;
  className?: string;
  alwaysShowText?: boolean;
  /** Optional tooltip text (currently unused by this component, kept for compatibility) */
  tooltipText?: string;
}

export function CollapsibleButton({
  icon,
  text,
  onClick,
  isActive = false,
  disabled = false,
  className,
  alwaysShowText = false,
}: CollapsibleButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const showText = alwaysShowText || isHovered;

  return (
    <LazyMotion features={loadFeatures} strict>
      <m.button
      type="button"
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative inline-flex h-9 items-center justify-center rounded-lg transition-colors group border",
        isActive ? "bg-primary/15 border-primary/40 text-white hover:bg-primary/20" : "bg-transparent border-transparent text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] active:bg-foreground/[0.1]",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
        {/* Icon container - always visible */}
        <m.div
          className="flex items-center justify-center"
          initial={{ paddingLeft: "0.5rem", paddingRight: "0.5rem" }}
          animate={{
            paddingLeft: showText ? "0.5rem" : "0.5rem",
            paddingRight: showText ? "0.25rem" : "0.5rem"
          }}
          transition={{ duration: 0.15, ease: "easeInOut" }}
        >
          <span className={cn(
            "flex items-center justify-center",
            isActive ? "text-white" : "text-muted-foreground group-hover:text-foreground"
          )}>
            {icon}
          </span>
        </m.div>

        {/* Text container - visible on hover or when alwaysShowText is true */}
        <m.div
          className="overflow-hidden"
          initial={{ width: alwaysShowText ? "auto" : 0, opacity: alwaysShowText ? 1 : 0 }}
          animate={{
            width: showText ? "auto" : 0,
            opacity: showText ? 1 : 0
          }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <span className={cn(
            "text-sm font-medium whitespace-nowrap pr-3",
            isActive ? "text-white font-medium" : "text-muted-foreground group-hover:text-foreground"
          )}>
            {text}
          </span>
        </m.div>
      </m.button>
    </LazyMotion>
  );
} 