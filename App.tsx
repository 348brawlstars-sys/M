import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Delete, History, Moon, Sun, RotateCcw } from 'lucide-react';
import CalculatorButton from './components/CalculatorButton';
import Display from './components/Display';
import { ButtonType } from './types';
import { safeEvaluate, calculateScientific } from './utils/calculatorLogic';

const App: React.FC = () => {
  const [input, setInput] = useState<string>('0');
  const [expression, setExpression] = useState<string>('');
  const [resetNext, setResetNext] = useState<boolean>(false);
  
  // Handles number inputs
  const handleNumber = (num: string) => {
    if (resetNext) {
      setInput(num);
      setResetNext(false);
    } else {
      setInput(input === '0' ? num : input + num);
    }
  };

  // Handles decimals
  const handleDecimal = () => {
    if (resetNext) {
      setInput('0.');
      setResetNext(false);
    } else if (!input.includes('.')) {
      setInput(input + '.');
    }
  };

  // Handles basic operators
  const handleOperator = (op: string) => {
    if (expression && !resetNext) {
        // Chaining operations
        const total = safeEvaluate(expression + input);
        setExpression(total + op);
        setInput(total);
        setResetNext(true);
    } else {
        setExpression(input + op);
        setResetNext(true);
    }
  };

  // Handles Clear
  const handleClear = () => {
    setInput('0');
    setExpression('');
    setResetNext(false);
  };

  // Handles Backspace
  const handleDelete = () => {
    if (resetNext) return;
    if (input.length === 1) {
      setInput('0');
    } else {
      setInput(input.slice(0, -1));
    }
  };

  // Handles Equals
  const handleEqual = () => {
    if (!expression) return;
    const finalExpression = expression + input;
    const result = safeEvaluate(finalExpression);
    setInput(result);
    setExpression(''); // Clear expression or keep it? Clearing is standard for result view
    setResetNext(true);
  };

  // Handles Scientific Math
  const handleScientific = (func: string) => {
      const result = calculateScientific(func, input);
      setInput(result);
      setResetNext(true);
  };

  // Handles Toggle +/-
  const handleToggleSign = () => {
      if (input === '0') return;
      if (input.startsWith('-')) setInput(input.slice(1));
      else setInput('-' + input);
  };

  const handlePercentage = () => {
      const val = parseFloat(input);
      setInput(String(val / 100));
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Background Ambient Orbs */}
      <motion.div 
        animate={{ 
            x: [0, 100, 0], 
            y: [0, -50, 0], 
            scale: [1, 1.2, 1] 
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 left-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none"
      />
      <motion.div 
        animate={{ 
            x: [0, -100, 0], 
            y: [0, 100, 0], 
            scale: [1, 1.5, 1] 
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 2 }}
        className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"
      />

      {/* Main Container */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[40px] shadow-2xl overflow-hidden flex flex-col"
      >
        
        {/* Header */}
        <div className="p-6 pb-0 flex justify-between items-center text-white/50">
            <div className="flex items-center gap-2">
                <Calculator size={20} className="text-violet-400" />
                <span className="font-bold text-sm tracking-widest uppercase text-violet-400">HESAB KARAN</span>
            </div>
            <div className="flex gap-3">
               <motion.button whileTap={{ scale: 0.9 }} className="hover:text-white transition-colors">
                 <History size={18} />
               </motion.button>
               <motion.button whileTap={{ scale: 0.9 }} className="hover:text-white transition-colors">
                 <Sun size={18} />
               </motion.button>
            </div>
        </div>

        {/* Display Section */}
        <div className="p-6 pb-2">
            <Display value={input} expression={expression} />
        </div>

        {/* Keypad Section */}
        <div className="p-6 pt-2 grid grid-cols-4 gap-3">
          
          {/* Row 1 - Scientific (Hidden on small mobile? No, let's keep them small) */}
          <CalculatorButton label="AC" type={ButtonType.Action} onClick={handleClear} className="!text-red-400" />
          <CalculatorButton label="C" type={ButtonType.Action} onClick={() => setInput('0')} />
          <CalculatorButton label="%" type={ButtonType.Action} onClick={handlePercentage} />
          <CalculatorButton label="÷" type={ButtonType.Operator} onClick={() => handleOperator('/')} />

          {/* Row 2 */}
          <CalculatorButton label="7" onClick={() => handleNumber('7')} />
          <CalculatorButton label="8" onClick={() => handleNumber('8')} />
          <CalculatorButton label="9" onClick={() => handleNumber('9')} />
          <CalculatorButton label="×" type={ButtonType.Operator} onClick={() => handleOperator('*')} />

          {/* Row 3 */}
          <CalculatorButton label="4" onClick={() => handleNumber('4')} />
          <CalculatorButton label="5" onClick={() => handleNumber('5')} />
          <CalculatorButton label="6" onClick={() => handleNumber('6')} />
          <CalculatorButton label="-" type={ButtonType.Operator} onClick={() => handleOperator('-')} />

          {/* Row 4 */}
          <CalculatorButton label="1" onClick={() => handleNumber('1')} />
          <CalculatorButton label="2" onClick={() => handleNumber('2')} />
          <CalculatorButton label="3" onClick={() => handleNumber('3')} />
          <CalculatorButton label="+" type={ButtonType.Operator} onClick={() => handleOperator('+')} />

          {/* Row 5 */}
          <CalculatorButton label="0" onClick={() => handleNumber('0')} doubleWidth />
          <CalculatorButton label="." onClick={handleDecimal} />
          <CalculatorButton 
            label="=" 
            type={ButtonType.Operator} 
            onClick={handleEqual} 
            className="!bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:!from-violet-500 hover:!to-fuchsia-500 shadow-lg shadow-violet-500/40"
          />
        
          {/* Scientific Row - Extra Coolness */}
          <div className="col-span-4 grid grid-cols-4 gap-3 mt-2 border-t border-white/5 pt-4">
              <CalculatorButton label="sin" type={ButtonType.Scientific} onClick={() => handleScientific('sin')} />
              <CalculatorButton label="cos" type={ButtonType.Scientific} onClick={() => handleScientific('cos')} />
              <CalculatorButton label="√" type={ButtonType.Scientific} onClick={() => handleScientific('sqrt')} />
              <CalculatorButton label="⌫" type={ButtonType.Scientific} onClick={handleDelete} className="!text-orange-400" />
          </div>

        </div>

        {/* Decorative Bottom Bar */}
        <div className="h-1.5 w-1/3 bg-white/20 mx-auto rounded-full mb-4"></div>
      </motion.div>
    </div>
  );
};

export default App;