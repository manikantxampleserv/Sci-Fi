import React from "react";
interface StatusIndicatorProps {
  status: "online" | "offline" | "warning" | "critical";
  label: string;
  value?: string | number;
}

function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function StatusIndicator({
  status,
  label,
  value,
}: StatusIndicatorProps) {
  const statusStyles = {
    online: "bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]",
    offline: "bg-gray-400 shadow-[0_0_10px_rgba(156,163,175,0.5)]",
    warning: "bg-yellow-400 shadow-[0_0_10px_rgba(251,191,36,0.8)]",
    critical: "bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.8)]",
  };

  return (
    <div className="flex items-center space-x-3">
      <div
        className={cn(
          "w-3 h-3 rounded-full animate-pulse",
          statusStyles[status]
        )}
      />
      <div className="flex-1">
        <div className="text-cyan-300 text-sm font-medium">{label}</div>
        {value && <div className="text-white font-mono text-lg">{value}</div>}
      </div>
    </div>
  );
}
