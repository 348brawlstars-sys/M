import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  value: string;
  expression: string;
}

const Display: React.FC<Props> = ({ value, expression }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to end when value changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0; // RTL requires 0 or scrollWidth depending on browser, for flex-row-reverse it handles itself mostly
    }
  }, [value]);

  // Helper to format numbers with commas
  const formatNumber = (numStr: string) => {
    if (!numStr) return '0';
    if (numStr === 'Error') return 'خطا';
    // Split decimal to format integer part only
    const parts = numStr.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join('.');
  };

  return (
    <div className="flex flex-col items-end justify-end p-6 mb-4 rounded-3xl bg-black/20 inner-shadow min-h-[160px] relative overflow-hidden border border-white/5">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}>
        </div>

      <AnimatePresence mode='popLayout'>
        {expression && (
          <motion.div
            key="expression"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 0.6, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-slate-400 text-sm font-light mb-1 h-6 w-full text-left dir-ltr overflow-hidden whitespace-nowrap"
          >
            {expression}
          </motion.div>
        )}
      </AnimatePresence>

      <div 
        ref={scrollRef}
        className="w-full overflow-x-auto scrollbar-hide flex flex-row-reverse items-center"
      >
        <AnimatePresence mode='wait'>
            <motion.span
                key={value} // Key change triggers animation
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="text-5xl md:text-6xl font-bold text-white tracking-wider whitespace-nowrap"
            >
                {formatNumber(value)}
            </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Display;