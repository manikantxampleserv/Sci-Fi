import React from "react";

interface HolographicDisplayProps {
  title: string;
  subtitle?: string;
  imageUrl: string;
  children?: React.ReactNode;
}

export function HolographicDisplay({
  title,
  subtitle,
  imageUrl,
  children,
}: HolographicDisplayProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border-2 border-cyan-500/40 bg-gradient-to-br from-slate-900/80 to-slate-800/60 backdrop-blur-lg opacity-0 scale-90 animate-[fadeInScale_0.5s_ease-out_forwards]">
      {/* Animated border effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent animate-pulse" />

      {/* Content */}
      <div className="relative p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold text-cyan-300 tracking-wide">
              {title}
            </h3>
            {subtitle && (
              <p className="text-slate-400 text-sm mt-1">{subtitle}</p>
            )}
          </div>
          <div className="w-16 h-16 rounded-lg overflow-hidden border border-cyan-500/50">
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src =
                  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiBmaWxsPSIjMUYyOTM3Ii8+CjxwYXRoIGQ9Ik0zMiAyNEMzNS4zMTM3IDI0IDM4IDI2LjY4NjMgMzggMzBDMzggMzMuMzEzNyAzNS4zMTM3IDM2IDMyIDM2QzI4LjY4NjMgMzYgMjYgMzMuMzEzNyAyNiAzMEMyNiAyNi42ODYzIDI4LjY4NjMgMjQgMzIgMjRaIiBmaWxsPSIjMDZCNkQ0Ii8+Cjwvc3ZnPgo=";
              }}
            />
          </div>
        </div>
        {children}
      </div>

      {/* Holographic scan lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent animate-pulse"
          style={{ backgroundSize: "100% 4px" }}
        />
      </div>
    </div>
  );
}
