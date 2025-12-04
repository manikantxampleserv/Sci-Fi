import React from "react";

interface DataVisualizationProps {
  data: Array<{
    label: string;
    value: number;
    maxValue: number;
    color: string;
  }>;
}

export function DataVisualization({ data }: DataVisualizationProps) {
  return (
    <div className="space-y-4">
      {data.map((item, index) => (
        <div
          key={item.label}
          className="space-y-2 opacity-0 translate-x-[-20px] animate-[slideInLeft_0.3s_ease-out_forwards]"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="flex justify-between items-center">
            <span className="text-cyan-300 font-medium">{item.label}</span>
            <span className="text-white font-mono">
              {item.value}/{item.maxValue}
            </span>
          </div>
          <div className="relative">
            <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${(item.value / item.maxValue) * 100}%`,
                  backgroundColor: item.color,
                  boxShadow: `0 0 10px ${item.color}60`,
                }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
