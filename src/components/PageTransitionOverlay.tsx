import React from 'react';
import { motion } from 'motion/react';
import { Logo } from './Logo';

interface PageTransitionOverlayProps {
  isTransitioning: boolean;
}

export const PageTransitionOverlay: React.FC<PageTransitionOverlayProps> = ({ isTransitioning }) => {
  if (!isTransitioning) return null;

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none flex flex-col justify-between">
      {/* Top Orange Loader Line */}
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: '0%' }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="h-1 bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 shadow-[0_0_15px_#f97316]"
      />

      {/* Navy Curtain Overlay with Logo Reveal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.02 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className="fixed inset-0 bg-slate-950/95 backdrop-blur-2xl flex flex-col items-center justify-center z-[99] pointer-events-auto"
      >
        <div className="relative flex flex-col items-center gap-4">
          <motion.div
            animate={{ y: [0, -10, 0], scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
          >
            <Logo size="lg" />
          </motion.div>

          <div className="flex items-center gap-1.5 pt-2">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
            <span className="text-xs font-semibold text-slate-400 tracking-wider">
              جاري تجهيز الصفحة...
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
