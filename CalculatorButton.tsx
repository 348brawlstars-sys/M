import React from 'react';
import { motion } from 'framer-motion';
import { ButtonType } from '../types';

interface Props {
  label: string;
  onClick: () => void;
  type?: ButtonType;
  doubleWidth?: boolean;
  className?: string;
}

const CalculatorButton: React.FC<Props> = ({ label, onClick, type = ButtonType.Number, doubleWidth = false, className = '' }) => {
  
  // Determine base styles based on button type
  const getBaseStyles = () => {
    switch (type) {
      case ButtonType.Operator:
        return 'bg-violet-500 text-white shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:bg-violet-400';
      case ButtonType.Action:
        return 'bg-slate-600/50 text-cyan-300 hover:bg-slate-500/50';
      case ButtonType.Scientific:
        return 'bg-slate-800/30 text-xs text-slate-400 hover:bg-slate-700/50';
      case ButtonType.Number:
      default:
        return 'bg-white/5 text-white hover:bg-white/10';
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.9, borderRadius: "100%" }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      onClick={onClick}
      className={`
        ${doubleWidth ? 'col-span-2 aspect-[2.1/1]' : 'aspect-square'}
        ${getBaseStyles()}
        rounded-2xl flex items-center justify-center text-xl font-bold backdrop-blur-md border border-white/5 transition-colors relative overflow-hidden group
        ${className}
      `}
    >
      <span className="relative z-10">{label}</span>
      
      {/* Subtle glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.button>
  );
};

export default CalculatorButton;