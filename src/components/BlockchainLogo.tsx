import { cn } from '@/lib/utils';

interface BlockchainLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BlockchainLogo = ({ className, size = 'md' }: BlockchainLogoProps) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };

  return (
    <div className={cn("relative", sizeClasses[size], className)}>
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Shield background */}
        <path
          d="M50 5 L90 20 L90 50 C90 75 70 90 50 95 C30 90 10 75 10 50 L10 20 Z"
          className="fill-primary/20 stroke-primary"
          strokeWidth="3"
        />
        {/* Chain block 1 */}
        <rect x="25" y="30" width="18" height="14" rx="2" className="fill-primary" />
        {/* Chain block 2 */}
        <rect x="41" y="43" width="18" height="14" rx="2" className="fill-primary" />
        {/* Chain block 3 */}
        <rect x="57" y="56" width="18" height="14" rx="2" className="fill-primary" />
        {/* Chain links */}
        <line x1="43" y1="37" x2="50" y2="43" className="stroke-primary" strokeWidth="2" strokeLinecap="round" />
        <line x1="59" y1="50" x2="66" y2="56" className="stroke-primary" strokeWidth="2" strokeLinecap="round" />
        {/* Checkmark on shield */}
        <path
          d="M35 65 L45 75 L70 45"
          className="stroke-primary"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.3"
        />
      </svg>
      <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse" />
    </div>
  );
};
