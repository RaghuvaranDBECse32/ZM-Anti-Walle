/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Lock, 
  Cpu, 
  Radio, 
  Check, 
  X, 
  ChevronDown, 
  Terminal, 
  Zap,
  Sun,
  Moon
} from 'lucide-react';

const THEMES = {
  BLUE: { name: 'BLUE', hex: '#00e5ff', rgb: '0, 229, 255' },
  RED: { name: 'RED', hex: '#ef4444', rgb: '239, 68, 68' },
  ORANGE: { name: 'ORANGE', hex: '#f97316', rgb: '249, 115, 22' },
  GREEN: { name: 'GREEN', hex: '#22c55e', rgb: '34, 197, 94' },
} as const;

type ThemeKey = keyof typeof THEMES;

interface Plan {
  id: string;
  name: string;
  devices: string;
  price: string;
  features: string[];
  featured?: boolean;
}

const PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'BASIC DEFENSE',
    devices: '1 PC / 1 YEAR',
    price: '999',
    features: ['CORE ANTIVIRUS', 'MALWARE REMOVAL', 'EMAIL SECURITY']
  },
  {
    id: 'total',
    name: 'TOTAL PROTECTION',
    devices: '3 DEVICES / 1 YEAR',
    price: '1,499',
    features: ['ADVANCED FIREWALL', 'ANTI-PHISHING', 'SAFE BANKING', 'VPN INCLUDED'],
    featured: true
  },
  {
    id: 'family',
    name: 'FAMILY ARMOR',
    devices: '5 DEVICES / 2 YEARS',
    price: '2,999',
    features: ['PARENTAL CONTROL', 'PASSWORD MANAGER', 'PC TUNE-UP', '24/7 PRIORITY SUPPORT']
  }
];

const FAQS = [
  {
    q: 'WILL IT SLOW DOWN MY SYSTEM?',
    a: 'NO. ZMATRIX RUNS ON A LOW-LEVEL KERNEL ARCHITECTURE CONSUMING LESS THAN 2% OF CPU RESOURCES.'
  },
  {
    q: 'CAN I SWITCH PLANS LATER?',
    a: 'YES. UPGRADES ARE PRO-RATED AND CAN BE PERFORMED INSTANTLY VIA THE USER DASHBOARD.'
  },
  {
    q: 'DOES IT WORK ON MACOS?',
    a: 'TOTAL PROTECTION AND FAMILY ARMOR PLANS INCLUDE FULL COMPATIBILITY FOR MAC, ANDROID, AND IOS.'
  }
];

export default function App() {
  const [activeTheme, setActiveTheme] = useState<ThemeKey>('BLUE');
  const [viewMode, setViewMode] = useState<'DARK' | 'LIGHT'>('DARK');
  const [selectedPlanModal, setSelectedPlanModal] = useState<Plan | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  
  // Laboratory Shutter Trigger State
  const [shutterKey, setShutterKey] = useState(0);
  const isInitialMount = useRef(true);

  // Trigger shutter animation whenever activeTheme or viewMode changes
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    setShutterKey((prev) => prev + 1);
  }, [activeTheme, viewMode]);

  // Interactive Scanner State
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanThreats, setScanThreats] = useState(0);
  const [scanComplete, setScanComplete] = useState(false);

  const currentAccent = THEMES[activeTheme].hex;
  const isDark = viewMode === 'DARK';

  const rootStyle = {
    '--accent-color': currentAccent,
    '--accent-rgb': THEMES[activeTheme].rgb,
    '--bg-deep': isDark ? '#080d1a' : '#f1f5f9',
    '--bg-indigo': isDark ? '#0d1526' : '#e2e8f0',
    '--bg-surface': isDark ? '#050a14' : '#ffffff',
    '--text-main': isDark ? '#ffffff' : '#0f172a',
    '--text-sub': isDark ? '#9ca3af' : '#475569',
    '--border-sub': isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.18)',
    '--shadow-color': isDark ? '#000000' : '#0f172a',
  } as React.CSSProperties;

  const runDiagnosticScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setScanProgress(0);
    setScanThreats(0);
    setScanComplete(false);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setScanComplete(true);
          return 100;
        }
        if (prev === 45 || prev === 80) {
          setScanThreats((t) => t + 1);
        }
        return prev + 5;
      });
    }, 120);
  };

  return (
    <div 
      className="min-h-screen bg-[var(--bg-deep)] text-[var(--text-main)] uppercase tracking-[0.15em] selection:bg-[var(--accent-color)] selection:text-black font-extrabold transition-colors duration-400"
      style={rootStyle}
    >
      {/* LABORATORY SHUTTER GATE OVERLAY */}
      {shutterKey > 0 && (
        <div key={shutterKey} className="fixed inset-0 z-[99999] pointer-events-none animate-shutter-container flex flex-col">
          {/* TOP SHUTTER PANEL */}
          <div className="w-full h-1/2 bg-[#050a14] border-b-4 border-[var(--accent-color)] animate-shutter-top flex items-end justify-center pb-6 hsda-shadow-lg relative overflow-hidden text-white">
            <div className="absolute inset-0 opacity-15 bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,var(--accent-color)_20px,var(--accent-color)_40px)]"></div>
            <div className="relative z-10 px-6 py-2 bg-black border-2 border-[var(--accent-color)] text-[var(--accent-color)] font-mono text-xs tracking-[0.3em] font-black hsda-shadow flex items-center gap-3">
              <Cpu className="w-4 h-4 animate-spin" />
              <span>// HSDA LABORATORY SHUTTER ENGAGED //</span>
            </div>
          </div>

          {/* BOTTOM SHUTTER PANEL */}
          <div className="w-full h-1/2 bg-[#050a14] border-t-4 border-[var(--accent-color)] animate-shutter-bottom flex items-start justify-center pt-6 hsda-shadow-lg relative overflow-hidden text-white">
            <div className="absolute inset-0 opacity-15 bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,var(--accent-color)_20px,var(--accent-color)_40px)]"></div>
            <div className="relative z-10 text-[11px] font-mono tracking-[0.3em] text-gray-300 font-bold bg-black/80 px-4 py-1.5 border border-white/20 hsda-shadow-sm">
              RECALIBRATING CORE MATRIX &amp; COLOR SPECTRUM [{activeTheme} // {viewMode}]...
            </div>
          </div>
        </div>
      )}

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-[var(--bg-surface)] px-6 py-5 border-b-2 border-[var(--accent-color)] flex flex-wrap items-center justify-between gap-4 transition-colors duration-400">
        <div className="flex items-center gap-3">
          <Terminal className="w-6 h-6 text-[var(--accent-color)]" />
          <a href="#" className="text-xl md:text-2xl font-black text-[var(--accent-color)] tracking-[0.2em]">
            ZMATRIX // TOTAL PROTECTION
          </a>
        </div>

        {/* CONTROLS AREA (MODE & THEME) */}
        <div className="flex flex-wrap items-center gap-3">
          {/* DARK / LIGHT VIEW TOGGLE */}
          <div className="flex items-center gap-1 bg-[var(--bg-deep)] p-1.5 border border-[var(--border-sub)] hsda-shadow-sm">
            <span className="text-[10px] text-[var(--text-sub)] px-2 tracking-widest hidden lg:inline">VIEW:</span>
            {(['DARK', 'LIGHT'] as const).map((mode) => {
              const isActive = viewMode === mode;
              return (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`px-3 py-1.5 text-xs font-black transition-none cursor-pointer border flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[var(--text-main)] text-[var(--bg-surface)] border-[var(--text-main)] hsda-shadow-sm'
                      : 'bg-[var(--bg-surface)] text-[var(--text-main)] border-[var(--border-sub)] hover:border-[var(--accent-color)]'
                  }`}
                >
                  {mode === 'DARK' ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
                  {mode}
                </button>
              );
            })}
          </div>

          {/* THEME SWITCHER */}
          <div className="flex items-center gap-1 bg-[var(--bg-deep)] p-1.5 border border-[var(--border-sub)] hsda-shadow-sm">
            <span className="text-[10px] text-[var(--text-sub)] px-2 tracking-widest hidden sm:inline">THEME:</span>
            {(Object.keys(THEMES) as ThemeKey[]).map((themeKey) => {
              const isActive = activeTheme === themeKey;
              return (
                <button
                  key={themeKey}
                  onClick={() => setActiveTheme(themeKey)}
                  className={`px-3 py-1.5 text-xs font-black transition-none cursor-pointer border ${
                    isActive 
                      ? 'bg-[var(--accent-color)] text-black border-[var(--accent-color)] hsda-shadow-sm' 
                      : 'bg-[var(--bg-surface)] text-[var(--text-main)] border-[var(--border-sub)] hover:border-[var(--accent-color)]'
                  }`}
                >
                  {themeKey}
                </button>
              );
            })}
          </div>
        </div>

        <a 
          href="#pricing"
          className="px-6 py-2.5 bg-[var(--accent-color)] text-black font-black text-sm border-2 border-[var(--accent-color)] hsda-shadow transition-transform active:translate-x-0.5 active:translate-y-0.5"
        >
          BUY NOW
        </a>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-16 px-6 bg-[var(--bg-indigo)] text-center border-b border-[var(--border-sub)] overflow-hidden transition-colors duration-400">
        <div className="max-w-5xl mx-auto">
          {/* DECORATOR LINE */}
          <div className="flex items-center justify-center gap-6 my-6">
            <div className="h-[1px] bg-[var(--accent-color)] flex-grow max-w-[200px]"></div>
            <span className="text-xs md:text-sm font-black text-[var(--accent-color)] px-3 py-1 border border-[var(--accent-color)] bg-[var(--bg-surface)] hsda-shadow-sm">
              CYBER SECURITY SUITE // HSDA STANDARD
            </span>
            <div className="h-[1px] bg-[var(--accent-color)] flex-grow max-w-[200px]"></div>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[var(--accent-color)] leading-[1.1] mb-6 tracking-[0.18em]">
            ELITE PROTECTION<br />FOR DIGITAL ASSETS
          </h1>

          <p className="text-sm md:text-lg text-[var(--text-main)] font-black tracking-[0.2em] mb-10 max-w-3xl mx-auto opacity-95">
            ZERO-LATENCY. ZERO-VULNERABILITY. MAXIMUM DEFENSE.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
            <a 
              href="#pricing" 
              className="px-8 py-4 bg-[var(--accent-color)] text-black font-black text-base border-2 border-[var(--accent-color)] hsda-shadow transition-transform active:translate-x-1 active:translate-y-1"
            >
              VIEW PLANS
            </a>
            <button 
              onClick={runDiagnosticScan}
              className="px-8 py-4 bg-transparent text-[var(--accent-color)] font-black text-base border-2 border-[var(--accent-color)] hsda-shadow transition-all hover:bg-[var(--accent-color)]/10 active:translate-x-1 active:translate-y-1 flex items-center gap-3 cursor-pointer"
            >
              <Radio className={`w-5 h-5 ${isScanning ? 'animate-ping' : ''}`} />
              {isScanning ? 'SCANNING SYSTEM...' : 'FREE DIAGNOSTIC SCAN'}
            </button>
          </div>

          {/* INTERACTIVE SCANNER BOX */}
          {(isScanning || scanComplete) && (
            <div className="mt-12 p-6 bg-[var(--bg-surface)] border-2 border-[var(--accent-color)] max-w-2xl mx-auto hsda-shadow text-left">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border-sub)] mb-4">
                <div className="flex items-center gap-2 text-xs text-[var(--accent-color)]">
                  <Cpu className="w-4 h-4" /> KERNEL THREAT ANALYZER V4.2
                </div>
                <span className="text-xs font-mono text-[var(--text-sub)]">STATUS: {isScanning ? 'ACTIVE' : 'COMPLETE'}</span>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-xs mb-2">
                  <span>SYSTEM MEMORY & REGISTER SCAN</span>
                  <span className="font-mono text-[var(--accent-color)]">{scanProgress}%</span>
                </div>
                <div className="w-full h-4 bg-[var(--bg-deep)] border border-[var(--border-sub)] p-0.5">
                  <div 
                    className="h-full bg-[var(--accent-color)] transition-all duration-100" 
                    style={{ width: `${scanProgress}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between text-xs font-mono gap-2 pt-2">
                <div className="flex items-center gap-2">
                  <span>NEUTRALIZED MALWARE STRAINS:</span>
                  <span className="text-[var(--accent-color)] font-black text-sm">{scanThreats}</span>
                </div>
                {scanComplete && (
                  <span className="text-xs text-black bg-[var(--accent-color)] px-2 py-0.5 font-black">
                    SYSTEM 100% SECURE
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* PRICING CARDS SECTION */}
      <section className="py-20 px-6 bg-[var(--bg-deep)] transition-colors duration-400" id="pricing">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-[var(--accent-color)] mb-3">
              SUBSCRIPTION ARSENAL
            </h2>
            <p className="text-xs md:text-sm text-[var(--text-sub)]">SELECT YOUR GEOMETRIC SHIELD LEVEL</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {PLANS.map((plan) => {
              const isRecommended = plan.featured;
              return (
                <div 
                  key={plan.id}
                  className={`bg-[var(--bg-surface)] p-8 sm:p-10 flex flex-col justify-between border-2 border-[var(--accent-color)] hsda-shadow relative transition-transform ${
                    isRecommended ? 'md:-translate-y-3 border-4 hsda-shadow-lg bg-[var(--bg-deep)]' : ''
                  }`}
                >
                  {isRecommended && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[var(--accent-color)] text-black text-[11px] font-black px-4 py-1 border border-black tracking-[0.2em] hsda-shadow-sm whitespace-nowrap">
                      RECOMMENDED SPEC
                    </div>
                  )}

                  <div>
                    <h3 className="text-2xl font-black text-[var(--accent-color)] mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-[var(--text-sub)] mb-6 pb-4 border-b border-[var(--border-sub)]">
                      {plan.devices}
                    </p>

                    <div className="text-5xl md:text-6xl font-black text-[var(--text-main)] my-6 flex items-start gap-1">
                      <span className="text-2xl md:text-3xl font-bold text-[var(--accent-color)] mt-1">₹</span>
                      {plan.price}
                    </div>

                    <ul className="space-y-4 my-8 text-xs text-left">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          <div className="w-4 h-4 bg-[var(--accent-color)] text-black flex items-center justify-center flex-shrink-0">
                            <Check className="w-3 h-3 stroke-[4]" />
                          </div>
                          <span className="text-[var(--text-main)] opacity-90">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => setSelectedPlanModal(plan)}
                    className={`w-full py-4 text-sm font-black border-2 border-[var(--accent-color)] hsda-shadow transition-all cursor-pointer text-center mt-6 ${
                      isRecommended 
                        ? 'bg-[var(--accent-color)] text-black hover:bg-[var(--text-main)] hover:text-[var(--bg-surface)] hover:border-[var(--text-main)]' 
                        : 'bg-transparent text-[var(--accent-color)] hover:bg-[var(--accent-color)] hover:text-black'
                    }`}
                  >
                    SELECT PLAN
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURES GRID SECTION */}
      <section className="py-20 px-6 bg-[var(--bg-deep)] border-t border-[var(--border-sub)] transition-colors duration-400">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-[var(--accent-color)] mb-12">
            CORE ARCHITECTURE
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-8 bg-[var(--bg-indigo)] border-t-4 border-[var(--accent-color)] border-l border-b border-r border-[var(--border-sub)] hsda-shadow-sm flex flex-col justify-between">
              <div>
                <Zap className="w-8 h-8 text-[var(--accent-color)] mb-6" />
                <h4 className="text-xl font-black text-[var(--accent-color)] mb-4">
                  REAL-TIME SCAN
                </h4>
                <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                  ULTRA-FAST SCANNING ENGINE THAT DETECTS THREATS BEFORE EXECUTION.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[var(--border-sub)] text-[10px] font-mono text-[var(--accent-color)]">
                LATENCY: &lt;0.05MS
              </div>
            </div>

            <div className="p-8 bg-[var(--bg-indigo)] border-t-4 border-[var(--accent-color)] border-l border-b border-r border-[var(--border-sub)] hsda-shadow-sm flex flex-col justify-between">
              <div>
                <ShieldAlert className="w-8 h-8 text-[var(--accent-color)] mb-6" />
                <h4 className="text-xl font-black text-[var(--accent-color)] mb-4">
                  FIREWALL+
                </h4>
                <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                  STEALTH-MODE PACKET INSPECTION PREVENTS UNAUTHORIZED NETWORK ACCESS.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[var(--border-sub)] text-[10px] font-mono text-[var(--accent-color)]">
                PORTS: BLOCKED
              </div>
            </div>

            <div className="p-8 bg-[var(--bg-indigo)] border-t-4 border-[var(--accent-color)] border-l border-b border-r border-[var(--border-sub)] hsda-shadow-sm flex flex-col justify-between">
              <div>
                <Lock className="w-8 h-8 text-[var(--accent-color)] mb-6" />
                <h4 className="text-xl font-black text-[var(--accent-color)] mb-4">
                  CRYPTO SHIELD
                </h4>
                <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                  PROTECTS WALLETS AND PREVENTS UNAUTHORIZED CRYPTO-MINING HIJACKS.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[var(--border-sub)] text-[10px] font-mono text-[var(--accent-color)]">
                ENCRYPTION: AES-256
              </div>
            </div>

            <div className="p-8 bg-[var(--bg-indigo)] border-t-4 border-[var(--accent-color)] border-l border-b border-r border-[var(--border-sub)] hsda-shadow-sm flex flex-col justify-between">
              <div>
                <ShieldCheck className="w-8 h-8 text-[var(--accent-color)] mb-6" />
                <h4 className="text-xl font-black text-[var(--accent-color)] mb-4">
                  ZERO-DAY DEFENSE
                </h4>
                <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                  HEURISTIC ANALYSIS TO BLOCK NEVER-BEFORE-SEEN MALWARE STRAINS.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[var(--border-sub)] text-[10px] font-mono text-[var(--accent-color)]">
                HEURISTICS: AI-DEEP
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PLAN COMPARISON TABLE SECTION */}
      <section className="py-20 px-6 bg-[var(--bg-indigo)] border-t border-b border-[var(--border-sub)] overflow-x-auto transition-colors duration-400">
        <div className="max-w-6xl mx-auto min-w-[700px]">
          <h2 className="text-3xl font-black text-[var(--accent-color)] mb-10">
            PLAN COMPARISON
          </h2>

          <table className="w-full border-collapse border-2 border-[var(--text-main)] text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-[var(--bg-surface)]">
                <th className="p-5 border border-[var(--border-sub)] text-[var(--accent-color)] font-black w-2/5">
                  FEATURES
                </th>
                <th className="p-5 border border-[var(--border-sub)] font-black text-center w-1/5 text-[var(--text-main)]">
                  BASIC
                </th>
                <th className="p-5 border-2 border-[var(--accent-color)] bg-[var(--accent-color)]/15 text-[var(--accent-color)] font-black text-center hsda-shadow w-1/5 relative">
                  TOTAL PROTECTION
                </th>
                <th className="p-5 border border-[var(--border-sub)] font-black text-center w-1/5 text-[var(--text-main)]">
                  FAMILY
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-sub)]">
              <tr className="bg-[var(--bg-deep)]">
                <td className="p-5 border border-[var(--border-sub)] font-bold text-[var(--text-main)]">VIRUS REMOVAL</td>
                <td className="p-5 border border-[var(--border-sub)] text-center font-black text-green-500">YES</td>
                <td className="p-5 border-2 border-[var(--accent-color)] bg-[var(--accent-color)]/5 text-center font-black text-[var(--accent-color)]">YES</td>
                <td className="p-5 border border-[var(--border-sub)] text-center font-black text-green-500">YES</td>
              </tr>
              <tr className="bg-[var(--bg-indigo)]">
                <td className="p-5 border border-[var(--border-sub)] font-bold text-[var(--text-main)]">RANSOMWARE PROTECTION</td>
                <td className="p-5 border border-[var(--border-sub)] text-center font-black text-red-500">NO</td>
                <td className="p-5 border-2 border-[var(--accent-color)] bg-[var(--accent-color)]/5 text-center font-black text-[var(--accent-color)]">YES</td>
                <td className="p-5 border border-[var(--border-sub)] text-center font-black text-green-500">YES</td>
              </tr>
              <tr className="bg-[var(--bg-deep)]">
                <td className="p-5 border border-[var(--border-sub)] font-bold text-[var(--text-main)]">SECURE VPN (LIMITED)</td>
                <td className="p-5 border border-[var(--border-sub)] text-center font-black text-red-500">NO</td>
                <td className="p-5 border-2 border-[var(--accent-color)] bg-[var(--accent-color)]/5 text-center font-black text-[var(--accent-color)]">YES</td>
                <td className="p-5 border border-[var(--border-sub)] text-center font-black text-green-500">YES</td>
              </tr>
              <tr className="bg-[var(--bg-indigo)]">
                <td className="p-5 border border-[var(--border-sub)] font-bold text-[var(--text-main)]">MULTI-DEVICE SYNC</td>
                <td className="p-5 border border-[var(--border-sub)] text-center font-black text-red-500">NO</td>
                <td className="p-5 border-2 border-[var(--accent-color)] bg-[var(--accent-color)]/5 text-center font-black text-[var(--accent-color)]">YES</td>
                <td className="p-5 border border-[var(--border-sub)] text-center font-black text-green-500">YES</td>
              </tr>
              <tr className="bg-[var(--bg-deep)]">
                <td className="p-5 border border-[var(--border-sub)] font-bold text-[var(--text-main)]">IDENTITY THEFT GUARD</td>
                <td className="p-5 border border-[var(--border-sub)] text-center font-black text-red-500">NO</td>
                <td className="p-5 border-2 border-[var(--accent-color)] bg-[var(--accent-color)]/5 text-center font-black text-[var(--text-sub)]">NO</td>
                <td className="p-5 border border-[var(--border-sub)] text-center font-black text-green-500">YES</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* GUARANTEE BANNER */}
      <section className="py-16 px-6 bg-[var(--bg-deep)] transition-colors duration-400">
        <div className="max-w-6xl mx-auto p-10 sm:p-12 border-l-8 border-[var(--accent-color)] bg-[var(--bg-surface)] hsda-shadow border-t border-r border-b border-[var(--border-sub)]">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-[var(--accent-color)] mb-3">
                30-DAY IRONCLAD GUARANTEE
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-sub)] max-w-3xl leading-relaxed">
                IF ZMATRIX DOES NOT ELIMINATE 100% OF IDENTIFIED THREATS ON YOUR SYSTEM, WE PROVIDE A FULL REFUND. NO QUESTIONS. NO RED TAPE.
              </p>
            </div>
            <ShieldCheck className="w-16 h-16 text-[var(--accent-color)] flex-shrink-0 hidden md:block" />
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 px-6 bg-[var(--bg-deep)] transition-colors duration-400">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-black text-[var(--accent-color)] mb-10">
            FREQUENTLY ASKED QUESTIONS
          </h2>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div 
                  key={idx}
                  className={`border border-[var(--text-main)] bg-[var(--bg-surface)] transition-all duration-150 cursor-pointer ${
                    isOpen ? 'border-[var(--accent-color)] hsda-shadow' : 'hover:border-[var(--accent-color)]'
                  }`}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                >
                  <div className="p-6 flex items-center justify-between gap-4">
                    <h4 className="text-sm sm:text-base font-black text-[var(--accent-color)]">
                      {faq.q}
                    </h4>
                    <ChevronDown className={`w-5 h-5 text-[var(--accent-color)] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </div>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-[var(--text-sub)] border-t border-[var(--border-sub)] leading-relaxed font-bold">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pt-16 pb-12 px-6 bg-[var(--bg-surface)] border-t-4 border-[var(--accent-color)] text-center transition-colors duration-400">
        <div className="max-w-6xl mx-auto">
          <div className="text-3xl font-black text-[var(--accent-color)] tracking-[0.25em] mb-6">
            ZMATRIX
          </div>

          <div className="p-4 bg-[var(--bg-deep)] border border-[var(--border-sub)] inline-block text-xs text-[var(--text-sub)] mb-8 hsda-shadow-sm font-mono tracking-widest">
            VISA | MASTERCARD | UPI | NET BANKING | PAYTM
          </div>

          <p className="text-[11px] text-[var(--text-sub)] mb-3 tracking-widest">
            © 2026 ZMATRIX CYBERSECURITY SOLUTIONS. ALL RIGHTS RESERVED. DARK REBUILD HSDA-STANDARD V1.0.
          </p>

          <div className="flex items-center justify-center gap-6 text-[11px] text-[var(--text-sub)] mt-4 tracking-widest opacity-80">
            <a href="#" className="hover:text-[var(--accent-color)]">PRIVACY POLICY</a>
            <span>//</span>
            <a href="#" className="hover:text-[var(--accent-color)]">TERMS OF SERVICE</a>
            <span>//</span>
            <a href="#" className="hover:text-[var(--accent-color)]">EULA</a>
          </div>
        </div>
      </footer>

      {/* SIMULATED CHECKOUT DIALOG (MODAL) */}
      {selectedPlanModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[var(--bg-surface)] border-4 border-[var(--accent-color)] max-w-lg w-full p-8 hsda-shadow-lg relative text-left text-[var(--text-main)]">
            <button 
              onClick={() => setSelectedPlanModal(null)}
              className="absolute top-4 right-4 p-1 bg-[var(--border-sub)] hover:bg-[var(--accent-color)] hover:text-black transition-none text-[var(--text-main)] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-xs text-[var(--accent-color)] font-mono mb-2">SECURE HSDA TRANSACTION GATEWAY</div>
            <h3 className="text-2xl font-black mb-1">{selectedPlanModal.name}</h3>
            <p className="text-xs text-[var(--text-sub)] mb-6 pb-4 border-b border-[var(--border-sub)]">{selectedPlanModal.devices}</p>

            <div className="bg-[var(--bg-deep)] p-4 border border-[var(--border-sub)] mb-6 flex items-center justify-between">
              <span className="text-xs">TOTAL AMOUNT DUE:</span>
              <span className="text-2xl font-black text-[var(--accent-color)]">₹{selectedPlanModal.price} INR</span>
            </div>

            <div className="space-y-3 mb-8">
              <div className="text-[10px] text-[var(--text-sub)] tracking-widest">SUPPORTED PAYMENT MODES:</div>
              <div className="grid grid-cols-3 gap-2 text-[11px] font-mono text-center">
                <div className="p-2 border border-[var(--border-sub)] bg-[var(--bg-indigo)]">UPI / QR</div>
                <div className="p-2 border border-[var(--border-sub)] bg-[var(--bg-indigo)]">CARDS</div>
                <div className="p-2 border border-[var(--border-sub)] bg-[var(--bg-indigo)]">NET BANKING</div>
              </div>
            </div>

            <button 
              onClick={() => {
                alert(`SUCCESS: ENCRYPTED LICENSE KEY FOR [${selectedPlanModal.name}] HAS BEEN GENERATED.`);
                setSelectedPlanModal(null);
              }}
              className="w-full py-4 bg-[var(--accent-color)] text-black font-black text-sm border-2 border-black hsda-shadow hover:bg-[var(--text-main)] hover:text-[var(--bg-surface)] transition-none cursor-pointer text-center"
            >
              AUTHORIZE PAYMENT & ACTIVATE
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
