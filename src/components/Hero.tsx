import type { FC } from 'react';
import { useState, useEffect } from 'react';
import { MapPin, Truck, ShieldAlert } from 'lucide-react';
import { Container } from './Container';
import { BrandLogo } from './BrandLogo';
import { SpotlightSquareCard } from './SpotlightSquareCard';
import type { MenuItem } from '../types/menu';

export interface HeroProps {
  spotlightItem: MenuItem;
  slotTime?: string;
  spotsLeft?: number;
  initialMinutes?: number;
  onNavigateToAdmin?: () => void;
  onNavigateToTrack?: () => void;
}

export const Hero: FC<HeroProps> = ({
  spotlightItem,
  slotTime = '4:00 PM – 6:00 PM',
  spotsLeft = 4,
  initialMinutes = 42,
  onNavigateToAdmin,
  onNavigateToTrack,
}) => {
  const [minutesRemaining, setMinutesRemaining] = useState<number>(initialMinutes);

  useEffect(() => {
    const timer = setInterval(() => {
      setMinutesRemaining((prev) => (prev > 1 ? prev - 1 : 45));
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const totalSlotDuration = 60;
  const percentRemaining = Math.min(100, Math.max(0, (minutesRemaining / totalSlotDuration) * 100));
  const strokeDashoffset = circumference - (percentRemaining / 100) * circumference;

  return (
    <section className="w-full relative overflow-hidden bg-gradient-to-br from-[var(--red-dark)] via-[var(--crimson)] to-[var(--crimson-dark)] text-[var(--ivory)] py-6 sm:py-8 lg:py-10 transition-all duration-300">
      <style>{`
        @keyframes pulseDot {
          0% { box-shadow: 0 0 0 0 rgba(240, 160, 32, 0.7); }
          70% { box-shadow: 0 0 0 8px rgba(240, 160, 32, 0); }
          100% { box-shadow: 0 0 0 0 rgba(240, 160, 32, 0); }
        }
        .animate-pulse-dot { animation: pulseDot 1.8s infinite ease-in-out; }
      `}</style>

      <div
        aria-hidden="true"
        className="absolute -top-[60px] -right-[60px] w-[300px] h-[300px] rounded-full pointer-events-none z-0 opacity-75"
        style={{ background: 'radial-gradient(circle, rgba(240,160,32,0.25) 0%, rgba(240,160,32,0) 70%)' }}
      />

      <Container className="flex flex-col gap-6 relative z-10">
        {/* Top Header Row: Logo Lockup + Action Buttons + Location Chip */}
        <div className="flex items-center justify-between gap-3">
          <BrandLogo variant="full" badgeSize="md" />

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Track Order Button */}
            {onNavigateToTrack && (
              <button
                type="button"
                onClick={onNavigateToTrack}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-sans font-semibold text-white hover:bg-white/25 transition-all cursor-pointer"
              >
                <Truck className="w-3.5 h-3.5 text-[var(--gold)]" />
                <span className="hidden sm:inline">Track Order</span>
              </button>
            )}

            {/* Admin Panel Switcher */}
            {onNavigateToAdmin && (
              <button
                type="button"
                onClick={onNavigateToAdmin}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--gold)] text-[var(--mahogany)] font-sans font-bold text-xs hover:bg-[var(--gold-dark)] transition-all cursor-pointer shadow-sm"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Admin Panel</span>
              </button>
            )}

            {/* Location Chip */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.14] border border-white/20 backdrop-blur-md text-xs font-sans font-medium text-white/95 shadow-sm shrink-0">
              <MapPin className="w-3.5 h-3.5 text-[var(--gold)] stroke-[2.2]" />
              <span>Madurai</span>
            </div>
          </div>
        </div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] animate-pulse-dot" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                HYPERLOCAL DELIVERY · MADURAI ONLY
              </span>
            </div>

            <h1 className="font-display font-bold text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.08] text-[var(--ivory)] tracking-tight">
              Handcrafted in Madurai.<br />
              Delivered only in <em className="italic font-semibold text-[var(--gold)] not-italic-override">Madurai</em>.
            </h1>

            <p className="font-sans text-[13.5px] sm:text-sm text-[var(--ivory)]/82 leading-snug max-w-[460px] font-normal">
              Same-day mithai from our Bypass Road kitchen — fresh batches, four delivery windows, straight to your door.
            </p>

            <div className="mt-1 bg-white/[0.10] border border-white/[0.18] backdrop-blur-md rounded-[14px] p-3.5 sm:p-4 flex items-center gap-4 shadow-md max-w-md">
              <div className="relative w-[52px] h-[52px] flex items-center justify-center shrink-0">
                <svg className="w-[52px] h-[52px] transform -rotate-90" viewBox="0 0 52 52">
                  <circle cx="26" cy="26" r={radius} stroke="rgba(255,255,255,0.15)" strokeWidth="4" fill="none" />
                  <circle
                    cx="26"
                    cy="26"
                    r={radius}
                    stroke="var(--gold)"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                <span className="absolute font-mono font-bold text-[12px] text-[var(--gold)]">
                  {minutesRemaining}m
                </span>
              </div>

              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-white/70">
                  Next Slot Closes Soon
                </span>
                <span className="font-display font-semibold text-[19px] text-[var(--ivory)] leading-none truncate">
                  {slotTime}
                </span>
                <span className="font-sans text-xs font-semibold text-[var(--gold)]">
                  Only {spotsLeft} delivery spots left
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center w-full">
            <SpotlightSquareCard
              item={spotlightItem}
              className="w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[380px]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};
