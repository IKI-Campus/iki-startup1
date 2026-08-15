import React, { useEffect, useState } from 'react';
import { Rocket, Sparkles, TrendingUp, Lightbulb, Shield, Code2, Zap, Target, Compass } from 'lucide-react';

export const ParallaxBackground: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Dynamic Ambient Grid Pattern with subtle parallax shift */}
      <div
        className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:32px_32px] will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * 0.05}px, 0)`,
        }}
      />

      {/* Layer 1: Slow Deep Atmospheric Glow Orbs (Offset Parallax) */}
      <div
        className="absolute top-[-10%] right-[10%] w-[550px] h-[550px] rounded-full bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-transparent filter blur-[100px] will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * 0.12}px, 0)`,
        }}
      />
      <div
        className="absolute top-[35%] left-[-5%] w-[480px] h-[480px] rounded-full bg-gradient-to-tr from-sky-500/8 via-indigo-500/5 to-transparent filter blur-[110px] will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * -0.15}px, 0)`,
        }}
      />
      <div
        className="absolute top-[65%] right-[-5%] w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-emerald-500/8 via-teal-500/4 to-transparent filter blur-[120px] will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * 0.08}px, 0)`,
        }}
      />

      {/* Layer 2: Medium Floating High-Tech Entrepreneur Icons with Dynamic Depth & Rotation */}
      <div
        className="hidden md:flex absolute top-[18%] left-[8%] items-center justify-center p-3 rounded-2xl bg-slate-900/40 border border-orange-500/20 text-orange-400/40 shadow-lg backdrop-blur-[2px] will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * 0.22}px, 0) rotate(${scrollY * 0.03}deg)`,
        }}
      >
        <Rocket className="w-6 h-6" />
      </div>

      <div
        className="hidden lg:flex absolute top-[28%] right-[7%] items-center justify-center p-2.5 rounded-2xl bg-slate-900/40 border border-amber-500/20 text-amber-400/40 shadow-lg backdrop-blur-[2px] will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * -0.18}px, 0) rotate(${scrollY * -0.04}deg)`,
        }}
      >
        <TrendingUp className="w-5 h-5" />
      </div>

      <div
        className="hidden md:flex absolute top-[48%] left-[5%] items-center justify-center p-3 rounded-2xl bg-slate-900/40 border border-emerald-500/20 text-emerald-400/40 shadow-lg backdrop-blur-[2px] will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * 0.28}px, 0) rotate(${scrollY * 0.02}deg)`,
        }}
      >
        <Lightbulb className="w-6 h-6" />
      </div>

      <div
        className="hidden lg:flex absolute top-[58%] right-[9%] items-center justify-center p-2.5 rounded-2xl bg-slate-900/40 border border-cyan-500/20 text-cyan-400/40 shadow-lg backdrop-blur-[2px] will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * -0.22}px, 0) rotate(${scrollY * -0.03}deg)`,
        }}
      >
        <Code2 className="w-5 h-5" />
      </div>

      <div
        className="hidden md:flex absolute top-[78%] left-[10%] items-center justify-center p-2.5 rounded-2xl bg-slate-900/40 border border-purple-500/20 text-purple-400/40 shadow-lg backdrop-blur-[2px] will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * 0.16}px, 0) rotate(${scrollY * 0.05}deg)`,
        }}
      >
        <Shield className="w-5 h-5" />
      </div>

      <div
        className="hidden lg:flex absolute top-[88%] right-[6%] items-center justify-center p-3 rounded-2xl bg-slate-900/40 border border-orange-500/20 text-orange-400/40 shadow-lg backdrop-blur-[2px] will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * -0.14}px, 0) rotate(${scrollY * -0.02}deg)`,
        }}
      >
        <Zap className="w-6 h-6" />
      </div>

      {/* Layer 3: Floating Micro Tech Particles / Constellation Dots */}
      <div
        className="absolute top-[22%] left-[25%] w-2 h-2 rounded-full bg-orange-400/40 filter blur-[0.5px] will-change-transform"
        style={{ transform: `translate3d(0, ${scrollY * 0.35}px, 0)` }}
      />
      <div
        className="absolute top-[38%] right-[22%] w-2.5 h-2.5 rounded-full bg-amber-400/30 filter blur-[0.5px] will-change-transform"
        style={{ transform: `translate3d(0, ${scrollY * -0.26}px, 0)` }}
      />
      <div
        className="absolute top-[52%] left-[18%] w-1.5 h-1.5 rounded-full bg-cyan-400/40 filter blur-[0.5px] will-change-transform"
        style={{ transform: `translate3d(0, ${scrollY * 0.4}px, 0)` }}
      />
      <div
        className="absolute top-[72%] right-[30%] w-2 h-2 rounded-full bg-emerald-400/40 filter blur-[0.5px] will-change-transform"
        style={{ transform: `translate3d(0, ${scrollY * -0.3}px, 0)` }}
      />
      <div
        className="absolute top-[85%] left-[32%] w-2.5 h-2.5 rounded-full bg-purple-400/30 filter blur-[0.5px] will-change-transform"
        style={{ transform: `translate3d(0, ${scrollY * 0.25}px, 0)` }}
      />
    </div>
  );
};
