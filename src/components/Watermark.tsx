import { cn } from '@/lib/utils';

interface WatermarkProps {
  className?: string;
}

export const Watermark = ({ className }: WatermarkProps) => {
  return (
    <div 
      className={cn(
        "fixed bottom-4 left-4 z-50 flex items-center gap-2 px-3 py-2 rounded-lg bg-background/80 backdrop-blur-sm border border-border/50 shadow-lg",
        className
      )}
    >
      {/* Blockchain chain icon */}
      <svg viewBox="0 0 40 40" className="w-6 h-6">
        {/* Chain link 1 */}
        <rect x="2" y="12" width="12" height="8" rx="2" className="fill-primary" />
        {/* Chain link 2 */}
        <rect x="14" y="16" width="12" height="8" rx="2" className="fill-primary/80" />
        {/* Chain link 3 */}
        <rect x="26" y="20" width="12" height="8" rx="2" className="fill-primary/60" />
        {/* Connection lines */}
        <line x1="14" y1="16" x2="14" y2="20" className="stroke-primary" strokeWidth="2" />
        <line x1="26" y1="20" x2="26" y2="24" className="stroke-primary/80" strokeWidth="2" />
      </svg>
      <span className="text-xs font-medium text-foreground">CertChain</span>
    </div>
  );
};
