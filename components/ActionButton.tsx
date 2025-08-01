
import React from 'react';
import { ActionButtonProps } from '../types';
import { THEMES } from '../constants';

const ActionButton: React.FC<ActionButtonProps & { theme: typeof THEMES[0] }> = ({ onClick, disabled, children, className, title, theme }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`
        flex flex-col items-center justify-center p-3 w-20 h-20 
        rounded-2xl shadow-md
        text-white font-bold
        transition-all duration-200 ease-in-out
        transform active:scale-95
        focus:outline-none focus:ring-2 focus:ring-offset-2 
        ${theme.palette.primary} ${theme.palette.accent}
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default ActionButton;
