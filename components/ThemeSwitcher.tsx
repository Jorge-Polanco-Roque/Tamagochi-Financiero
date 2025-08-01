
import React from 'react';
import { THEMES, ICONS } from '../constants';

interface ThemeSwitcherProps {
  onThemeChange: (themeIndex: number) => void;
  currentThemeIndex: number;
}

const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ onThemeChange, currentThemeIndex }) => {
  const nextTheme = () => {
    onThemeChange((currentThemeIndex + 1) % THEMES.length);
  };

  return (
    <button
      onClick={nextTheme}
      title="Change Theme"
      className="absolute top-4 right-4 p-2 rounded-full transition-colors duration-300 text-gray-500 hover:bg-gray-500/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-current"
    >
      {ICONS.palette}
    </button>
  );
};

export default ThemeSwitcher;
