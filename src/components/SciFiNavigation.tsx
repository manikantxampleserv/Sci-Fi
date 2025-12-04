import { SimpleButton } from "./SimpleButton";
import { Home, Settings, Database, Zap, Shield, Radio } from "lucide-react";

const navItems = [
  { icon: Home, label: "Command Center", active: true },
  { icon: Database, label: "Data Core", active: false },
  { icon: Shield, label: "Security", active: false },
  { icon: Zap, label: "Power Grid", active: false },
  { icon: Radio, label: "Communications", active: false },
  { icon: Settings, label: "System Config", active: false },
];

export function SciFiNavigation() {
  return (
    <nav className="space-y-2">
      {navItems.map((item, index) => (
        <div
          key={item.label}
          className="opacity-0 translate-x-[-20px] animate-[slideInLeft_0.3s_ease-out_forwards]"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <SimpleButton
            variant={item.active ? "default" : "ghost"}
            className={`w-full justify-start space-x-3 h-12 transition-all duration-300 ${
              item.active 
                ? "bg-cyan-600/20 border border-cyan-500/50 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]" 
                : "text-slate-400 hover:text-cyan-300 hover:bg-slate-800/50"
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </SimpleButton>
        </div>
      ))}
    </nav>
  );
}