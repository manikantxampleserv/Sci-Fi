import { SimpleCard } from "./SimpleCard";

interface SciFiCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "glow" | "alert";
}

function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

export function SciFiCard({ children, className, variant = "default" }: SciFiCardProps) {
  const variants = {
    default: "border-cyan-500/30 bg-slate-900/50 backdrop-blur-sm",
    glow: "border-cyan-400 bg-slate-900/70 backdrop-blur-sm shadow-[0_0_20px_rgba(6,182,212,0.3)]",
    alert: "border-red-400 bg-red-900/20 backdrop-blur-sm shadow-[0_0_20px_rgba(239,68,68,0.3)]"
  };

  return (
    <SimpleCard className={cn(
      "border-2 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]",
      variants[variant],
      className
    )}>
      {children}
    </SimpleCard>
  );
}