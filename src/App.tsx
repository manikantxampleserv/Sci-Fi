import { useState, useEffect } from "react";
import { SciFiCard } from "./components/SciFiCard";
import { StatusIndicator } from "./components/StatusIndicator";
import { HolographicDisplay } from "./components/HolographicDisplay";
import { DataVisualization } from "./components/DataVisualization";
import { SciFiNavigation } from "./components/SciFiNavigation";
import { SimpleButton } from "./components/SimpleButton";
import { SimpleBadge } from "./components/SimpleBadge";
import { WeylandYutaniLogo } from "./components/WeylandYutaniLogo";
import {
  Cpu,
  Wifi,
  Battery,
  AlertTriangle,
  Star,
  Rocket,
  Zap,
  Shield,
  Radio,
} from "lucide-react";
import React from "react";

export default function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [blinkingAlert, setBlinkingAlert] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    const blinkTimer = setInterval(
      () => setBlinkingAlert((prev) => !prev),
      800
    );
    return () => {
      clearInterval(timer);
      clearInterval(blinkTimer);
    };
  }, []);

  const systemData = [
    { label: "POWER CORE", value: 73, maxValue: 100, color: "#00ff41" },
    { label: "LIFE SUPPORT", value: 12.4, maxValue: 16, color: "#ffaa00" },
    { label: "COMMS ARRAY", value: 89, maxValue: 100, color: "#00ff41" },
    { label: "HULL INTEGRITY", value: 2.1, maxValue: 4, color: "#ff4400" },
  ];

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono overflow-hidden relative nostromo-interface">
      {/* CRT Scan Lines Effect */}
      <div className="fixed inset-0 pointer-events-none z-50">
        <div
          className="w-full h-full opacity-10"
          style={{
            background: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              #00ff41 2px,
              #00ff41 4px
            )`,
          }}
        />
      </div>

      {/* CRT Screen Flicker */}
      <div className="fixed inset-0 bg-green-400/5 pointer-events-none animate-pulse z-40" />

      {/* Background Grid */}
      <div
        className="fixed inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,65,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,65,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative z-10 p-4">
        {/* Header */}
        <header className="mb-6 border-2 border-green-400 bg-black/80 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              {/* Logo and Company Info */}
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <WeylandYutaniLogo
                    size={56}
                    className="text-green-400 animate-pulse filter drop-shadow-lg"
                    style={{
                      filter:
                        "drop-shadow(0 0 8px #00ff41) drop-shadow(0 0 16px rgba(0,255,65,0.5))",
                    }}
                  />
                  {/* Glow effect behind logo */}
                  <div className="absolute inset-0 rounded-full bg-green-400/20 blur-md -z-10" />
                </div>
                <div className="text-center">
                  <div className="text-green-400 text-xl tracking-wider">
                    ║ MKX Industries Pvt. Ltd. ║
                  </div>
                  <div className="text-green-300 text-sm tracking-widest mt-1">
                    COMMERCIAL VESSEL :: NOSTROMO
                  </div>
                  <div className="text-green-400 text-xs tracking-widest mt-1 opacity-70">
                    BUILDING BETTER WORLDS
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div
                className={`px-3 py-1 border ${
                  blinkingAlert
                    ? "border-orange-400 bg-orange-400/20 text-orange-300"
                    : "border-green-400 bg-green-400/10 text-green-300"
                } transition-all duration-200`}
              >
                <div className="flex items-center space-x-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      blinkingAlert ? "bg-orange-400" : "bg-green-400"
                    } animate-pulse`}
                  />
                  <span className="text-xs tracking-wider">
                    {blinkingAlert ? "ALERT STATUS" : "ALL SYSTEMS NOMINAL"}
                  </span>
                </div>
              </div>
              <div className="text-right border border-green-400 p-2 bg-black/60">
                <div className="text-green-300 text-lg tracking-wider">
                  {currentTime.toLocaleTimeString("en-US", { hour12: false })}
                </div>
                <div className="text-green-400 text-xs tracking-widest">
                  SHIP TIME [GMT]
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-12 gap-4">
          {/* Navigation Terminal */}
          <aside className="col-span-3">
            <div className="border-2 border-green-400 bg-black/60 p-4 h-full">
              <div className="text-green-400 text-sm tracking-wider mb-4 border-b border-green-400 pb-2">
                ╔══ NAVIGATION TERMINAL ══╗
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 px-3 border border-green-400/50 hover:bg-green-400/10 cursor-pointer transition-colors">
                  <span className="text-xs tracking-wider">BRIDGE</span>
                  <span className="text-green-300">●</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 border border-green-400/50 hover:bg-green-400/10 cursor-pointer transition-colors">
                  <span className="text-xs tracking-wider">ENGINE ROOM</span>
                  <span className="text-orange-400">●</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 border border-green-400/50 hover:bg-green-400/10 cursor-pointer transition-colors">
                  <span className="text-xs tracking-wider">LIFE SUPPORT</span>
                  <span className="text-green-300">●</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 border border-green-400/50 hover:bg-green-400/10 cursor-pointer transition-colors">
                  <span className="text-xs tracking-wider">HYPERSLEEP</span>
                  <span className="text-blue-400">●</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 border border-green-400/50 hover:bg-green-400/10 cursor-pointer transition-colors">
                  <span className="text-xs tracking-wider">CARGO BAY</span>
                  <span className="text-green-300">●</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 border border-red-400/50 hover:bg-red-400/10 cursor-pointer transition-colors">
                  <span className="text-xs tracking-wider text-red-400">
                    QUARANTINE
                  </span>
                  <span className="text-red-400">●</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Terminal */}
          <main className="col-span-9 space-y-4">
            {/* System Status Grid */}
            <div className="grid grid-cols-4 gap-4">
              <div className="border-2 border-green-400 bg-black/60 p-3">
                <div className="text-xs tracking-wider text-green-400 mb-2">
                  MAIN POWER
                </div>
                <div className="text-2xl text-green-300 font-mono">98%</div>
                <div className="text-xs text-green-400 mt-1">ONLINE</div>
              </div>

              <div className="border-2 border-orange-400 bg-black/60 p-3">
                <div className="text-xs tracking-wider text-orange-400 mb-2">
                  LIFE SUPPORT
                </div>
                <div className="text-2xl text-orange-300 font-mono">87%</div>
                <div className="text-xs text-orange-400 mt-1">CAUTION</div>
              </div>

              <div className="border-2 border-green-400 bg-black/60 p-3">
                <div className="text-xs tracking-wider text-green-400 mb-2">
                  COMMUNICATIONS
                </div>
                <div className="text-2xl text-green-300 font-mono">100%</div>
                <div className="text-xs text-green-400 mt-1">ACTIVE</div>
              </div>

              <div className="border-2 border-red-400 bg-black/60 p-3">
                <div className="text-xs tracking-wider text-red-400 mb-2">
                  HULL INTEGRITY
                </div>
                <div className="text-2xl text-red-300 font-mono">72%</div>
                <div className="text-xs text-red-400 mt-1 animate-pulse">
                  CRITICAL
                </div>
              </div>
            </div>

            {/* Main Display Terminals */}
            <div className="grid grid-cols-2 gap-4">
              <div className="border-2 border-green-400 bg-black/60 p-4">
                <div className="text-green-400 text-sm tracking-wider mb-4 border-b border-green-400 pb-2">
                  ╔══ SHIP STATUS DISPLAY ══╗
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center border border-green-400/50 p-2">
                      <Zap className="w-6 h-6 text-green-400 mx-auto mb-1" />
                      <div className="text-green-300 text-xs">REACTOR</div>
                      <div className="text-green-400 text-sm font-mono">
                        NOMINAL
                      </div>
                    </div>
                    <div className="text-center border border-green-400/50 p-2">
                      <Radio className="w-6 h-6 text-green-400 mx-auto mb-1" />
                      <div className="text-green-300 text-xs">BEACON</div>
                      <div className="text-green-400 text-sm font-mono">
                        ACTIVE
                      </div>
                    </div>
                    <div className="text-center border border-orange-400/50 p-2">
                      <Shield className="w-6 h-6 text-orange-400 mx-auto mb-1" />
                      <div className="text-orange-300 text-xs">SHIELDS</div>
                      <div className="text-orange-400 text-sm font-mono">
                        STANDBY
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-2 border-green-400 bg-black/60 p-4">
                <div className="text-green-400 text-sm tracking-wider mb-4 border-b border-green-400 pb-2">
                  ╔══ RESOURCE MONITOR ══╗
                </div>
                <div className="space-y-3">
                  {systemData.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <span className="text-xs whitespace-nowrap tracking-wider text-green-400 w-24">
                        {item.label}
                      </span>
                      <div className="flex-1 mx-3 border border-green-400/50 h-4 relative">
                        <div
                          className="h-full transition-all duration-1000"
                          style={{
                            width: `${(item.value / item.maxValue) * 100}%`,
                            backgroundColor: item.color,
                            boxShadow: `0 0 10px ${item.color}`,
                          }}
                        />
                      </div>
                      <span
                        className="text-xs font-mono w-16 text-right"
                        style={{ color: item.color }}
                      >
                        {item.value.toFixed(1)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* External View Terminal */}
            <div className="border-2 border-green-400 bg-black/60 p-4">
              <div className="text-green-400 text-sm tracking-wider mb-4 border-b border-green-400 pb-2">
                ╔══ EXTERNAL SENSOR ARRAY ══╗
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="border border-green-400/50 p-3">
                  <div className="text-green-400 text-xs tracking-wider mb-2">
                    SECTOR SCAN
                  </div>
                  <div className="relative aspect-video bg-black border border-green-400/30 mb-2 overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMHN0YXJzfGVufDB8fHx8MTc1NjA1NjAzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Space scan"
                      className="w-full h-full object-cover opacity-70 filter sepia-0 hue-rotate-90"
                    />
                    <div className="absolute inset-0 bg-green-400/10" />
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="text-center">
                      <div className="text-green-300 font-mono">847</div>
                      <div className="text-green-400">CONTACTS</div>
                    </div>
                    <div className="text-center">
                      <div className="text-green-300 font-mono">0</div>
                      <div className="text-green-400">THREATS</div>
                    </div>
                    <div className="text-center">
                      <div className="text-green-300 font-mono">∞</div>
                      <div className="text-green-400">RANGE</div>
                    </div>
                  </div>
                </div>

                <div className="border border-green-400/50 p-3">
                  <div className="text-green-400 text-xs tracking-wider mb-2">
                    SHIP DIAGNOSTICS
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between border-b border-green-400/30 pb-1">
                      <span className="text-xs text-green-400">
                        CREW STATUS
                      </span>
                      <span className="text-xs text-green-300 font-mono">
                        7 ACTIVE
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-green-400/30 pb-1">
                      <span className="text-xs text-green-400">HYPERSLEEP</span>
                      <span className="text-xs text-blue-300 font-mono">
                        0 PODS
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-green-400/30 pb-1">
                      <span className="text-xs text-green-400">CARGO LOAD</span>
                      <span className="text-xs text-green-300 font-mono">
                        89.7%
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-green-400/30 pb-1">
                      <span className="text-xs text-green-400">FUEL CELLS</span>
                      <span className="text-xs text-orange-300 font-mono">
                        67.2%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs text-green-400">
                        ETA TO EARTH
                      </span>
                      <span className="text-xs text-green-300 font-mono">
                        10 MONTHS
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Protocol Terminal */}
            <div className="border-2 border-red-400 bg-black/60 p-4">
              <div className="text-red-400 text-sm tracking-wider mb-4 border-b border-red-400 pb-2">
                ╔══ EMERGENCY PROTOCOLS ══╗
              </div>
              <div className="grid grid-cols-4 gap-3">
                <button className="border-2 border-red-400 bg-red-400/10 text-red-300 p-3 hover:bg-red-400/20 transition-colors tracking-wider text-xs">
                  INITIATE
                  <br />
                  LOCKDOWN
                </button>
                <button className="border-2 border-orange-400 bg-orange-400/10 text-orange-300 p-3 hover:bg-orange-400/20 transition-colors tracking-wider text-xs">
                  QUARANTINE
                  <br />
                  PROTOCOL
                </button>
                <button className="border-2 border-blue-400 bg-blue-400/10 text-blue-300 p-3 hover:bg-blue-400/20 transition-colors tracking-wider text-xs">
                  DISTRESS
                  <br />
                  BEACON
                </button>
                <button className="border-2 border-green-400 bg-green-400/10 text-green-300 p-3 hover:bg-green-400/20 transition-colors tracking-wider text-xs">
                  ALL SYSTEMS
                  <br />
                  NOMINAL
                </button>
              </div>
            </div>

            {/* Mother Computer Terminal */}
            <div className="border-2 border-green-400 bg-black/60 p-4">
              <div className="text-green-400 text-sm tracking-wider mb-4 border-b border-green-400 pb-2">
                ╔══ MOTHER COMPUTER INTERFACE ══╗
              </div>
              <div className="bg-black border border-green-400/50 p-3 font-mono text-xs">
                <div className="text-green-400 mb-2">READY_</div>
                <div className="text-green-300">
                  &gt; QUERY: SHIP STATUS
                  <br />
                  &gt; ALL SYSTEMS FUNCTIONING WITHIN NORMAL PARAMETERS
                  <br />
                  &gt; WARNING: HULL BREACH DETECTED - SECTION C CORRIDOR
                  <br />
                  &gt; RECOMMEND IMMEDIATE INSPECTION
                  <br />
                  &gt; <span className="animate-pulse">_</span>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Ambient CRT Glow */}
      <div className="fixed inset-0 bg-gradient-radial from-green-400/10 via-transparent to-transparent pointer-events-none" />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono:wght@400&display=swap');
        
        .nostromo-interface .font-mono {
          font-family: 'Share Tech Mono', 'Courier New', monospace !important;
        }

        @keyframes flicker {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }

        .animate-flicker {
          animation: flicker 0.15s infinite linear;
        }

        .bg-gradient-radial {
          background: radial-gradient(circle at center, var(--tw-gradient-stops));
        }

        /* Custom scrollbar for terminals */
        .nostromo-interface ::-webkit-scrollbar {
          width: 8px;
        }

        .nostromo-interface ::-webkit-scrollbar-track {
          background: #000;
          border: 1px solid #00ff41;
        }

        .nostromo-interface ::-webkit-scrollbar-thumb {
          background: #00ff41;
          border: 1px solid #000;
        }

        .nostromo-interface ::-webkit-scrollbar-thumb:hover {
          background: #00cc33;
        }
      `}</style>
    </div>
  );
}
