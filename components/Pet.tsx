
import React from 'react';
import { PetStats } from '../types';

interface PetProps {
  stats: PetStats;
  isSleeping: boolean;
  themeClass: string;
}

const Pet: React.FC<PetProps> = ({ stats, isSleeping, themeClass }) => {
  const getEyePath = () => {
    if (isSleeping) return "M 8 12 L 12 12 M 18 12 L 22 12"; // Horizontal lines for sleeping
    if (stats.energy < 30) return "M 8 13 C 10 11, 10 11, 12 13 M 18 13 C 20 11, 20 11, 22 13"; // Droopy eyes
    if (stats.happiness < 40) return "M 8 11 L 12 13 M 12 13 L 8 15 M 18 11 L 22 13 M 22 13 L 18 15"; // Worried eyes
    return "M 10 12 A 2 2 0 1 1 10 12.01 M 20 12 A 2 2 0 1 1 20 12.01"; // Default happy eyes (dots)
  };

  const getMouthPath = () => {
    if (isSleeping) return "M 13 18 Q 15 20, 17 18"; // Neutral sleeping mouth
    if (stats.hunger < 40) return "M 13 18 Q 15 17, 17 18"; // Sad mouth
    if (stats.happiness < 40) return "M 13 19 L 17 19"; // Straight line mouth
    if (stats.happiness > 80) return "M 12 18 C 12 21, 18 21, 18 18"; // Big smile
    return "M 13 18 Q 15 20, 17 18"; // Default happy mouth
  };

  return (
    <div className={`relative w-48 h-48 rounded-full shadow-lg flex items-center justify-center transition-colors duration-300 ${themeClass}`}>
      <svg viewBox="0 0 30 30" className="w-full h-full">
        {/* Eyes */}
        <path d={getEyePath()} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" className="transition-all duration-300" />
        {/* Mouth */}
        <path d={getMouthPath()} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" className="transition-all duration-300" />
      </svg>
      {isSleeping && (
        <div className="absolute top-1/4 left-full ml-2 flex flex-col space-y-1">
            <span className="font-mono text-lg animate-pulse">Z</span>
            <span className="font-mono text-base animate-pulse delay-150">z</span>
            <span className="font-mono text-sm animate-pulse delay-300">z</span>
        </div>
      )}
    </div>
  );
};

export default Pet;
