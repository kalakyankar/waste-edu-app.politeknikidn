import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  animate = true,
  onClick 
}) => {
  return (
    <div 
      onClick={onClick}
      className={cn(
        'bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-all duration-300',
        animate && 'hover:shadow-2xl hover:-translate-y-1',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
};