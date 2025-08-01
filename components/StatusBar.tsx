
import React from 'react';

interface StatusBarProps {
  label: string;
  value: number;
  color: string;
}

const StatusBar: React.FC<StatusBarProps> = ({ label, value, color }) => {
  const percentage = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1 text-sm font-medium">
        <span>{label}</span>
        <span>{Math.round(percentage)}%</span>
      </div>
      <div className="w-full bg-gray-200/50 rounded-full h-3">
        <div
          className={`h-3 rounded-full transition-all duration-500 ease-out ${color}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default StatusBar;
