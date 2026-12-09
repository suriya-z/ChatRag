'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/theme-provider';
import { useLanguage } from '@/components/providers/language-provider';
import { PortalTooltip } from './portal-tooltip';
import { nextTheme } from '@/lib/theme-toggle';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <PortalTooltip content={t('themeToggle')}>
      <button
        onClick={() => setTheme(nextTheme(resolvedTheme))}
        className="flex items-center justify-center w-9 h-9 rounded-lg text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] active:bg-foreground/[0.1] transition-colors"
      >
        {resolvedTheme === 'light' ? (
          <Moon className="h-[18px] w-[18px]" />
        ) : (
          <Sun className="h-[18px] w-[18px]" />
        )}
        <span className="sr-only">Toggle theme</span>
      </button>
    </PortalTooltip>
  );
}