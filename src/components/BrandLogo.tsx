import type { FC } from 'react';

export interface BrandLogoProps {
  variant?: 'full' | 'compact' | 'badge-only';
  className?: string;
  badgeSize?: 'sm' | 'md' | 'lg';
  theme?: 'dark' | 'light' | 'auto';
  textColor?: string;
}

export const BrandLogo: FC<BrandLogoProps> = ({
  variant = 'full',
  className = '',
  badgeSize = 'md',
  theme = 'auto',
  textColor = 'text-[var(--mahogany)]',
}) => {
  const badgeSizeClasses = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9 sm:w-10 sm:h-10',
    lg: 'w-12 h-12 sm:w-14 sm:h-14',
  };

  const wordmarkHeightClasses = {
    sm: 'h-5 sm:h-6',
    md: 'h-6 sm:h-7',
    lg: 'h-8 sm:h-10',
  };

  // Determine wordmark color asset based on theme or textColor
  const isDarkTheme = theme === 'dark' || textColor.includes('var(--mahogany)') || textColor.includes('gray-900') || textColor.includes('black');
  const wordmarkSrc = isDarkTheme ? '/logo_wordmark_dark.png' : '/logo_wordmark_white.png';

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 ${className}`}>
      {/* Official Circular Badge Emblem */}
      <img
        src="/logo_badge.png"
        alt="Annapoorna Mithai Emblem"
        className={`${badgeSizeClasses[badgeSize]} object-contain shrink-0 drop-shadow-2xs select-none`}
      />

      {/* Official Typography Wordmark */}
      {variant !== 'badge-only' && (
        <img
          src={wordmarkSrc}
          alt="ANNAPOORNA MITHAI"
          className={`${wordmarkHeightClasses[badgeSize]} w-auto object-contain select-none transition-all duration-200`}
        />
      )}
    </div>
  );
};
