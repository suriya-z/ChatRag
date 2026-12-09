'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface WelcomeHeroProps {
  title?: string;
  titleStyle?: React.CSSProperties;
  subtitle?: string;
  className?: string;
}

export function WelcomeHero({
  title = "Where should we begin?",
  titleStyle,
  subtitle = "Answers come from your documents, with the sources listed.",
  className = ""
}: WelcomeHeroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`w-full px-4 sm:px-8 pb-8 sm:pb-10 ${className}`}
    >
      <h1
        className="text-[2rem] leading-[1.1] sm:text-[2.75rem] lg:text-[3.25rem] font-medium tracking-[-0.035em] text-foreground text-balance"
        style={titleStyle}
      >
        {title}
      </h1>
      <p className="mt-3 text-base leading-relaxed text-muted-foreground max-w-[34rem]">
        {subtitle}
      </p>
    </motion.div>
  );
}
