/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, className = '', onClick, ...props }) => {
  return (
    <motion.div
      whileHover={onClick ? { scale: 1.01, translateY: -1 } : {}}
      onClick={onClick}
      className={`bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden ${onClick ? 'cursor-pointer hover:border-teal-400' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'teal' | 'navy' | 'slate';
}

export function Badge({ children, variant = 'slate' }: BadgeProps) {
  const styles = {
    teal: 'bg-teal-50 text-teal-700 border-teal-100',
    navy: 'bg-sky-100 text-sky-700 border-sky-200',
    slate: 'bg-slate-100 text-slate-600 border-slate-200'
  };

  return (
    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-tight border ${styles[variant]}`}>
      {children}
    </span>
  );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  icon?: LucideIcon;
};

export const Input: React.FC<InputProps> = ({ icon: Icon, className = '', ...props }) => {
  return (
    <div className="relative group">
      {Icon && (
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-teal-600 transition-colors" />
      )}
      <input
        className={`w-full bg-slate-50 border border-slate-200 rounded-full py-2.5 ${Icon ? 'pl-11' : 'px-5'} pr-5 outline-hidden focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 transition-all text-sm text-slate-700 placeholder:text-slate-400 ${className}`}
        {...props}
      />
    </div>
  );
};
