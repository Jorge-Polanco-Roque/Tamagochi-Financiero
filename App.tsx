
import React, { useState, useEffect, useCallback } from 'react';
import { PetStats, Theme } from './types';
import {
  THEMES,
  INITIAL_PET_STATS,
  STAT_DECAY_RATE,
  STAT_DECAY_INTERVAL,
  MAX_STAT,
  FEED_REPLENISH,
  PLAY_HAPPINESS_BOOST,
  PLAY_ENERGY_COST,
  ICONS
} from './constants';
import Pet from './components/Pet';
import StatusBar from './components/StatusBar';
import ActionButton from './components/ActionButton';
import ThemeSwitcher from './components/ThemeSwitcher';
import ChatModal from './components/ChatModal';

const App: React.FC = () => {
  const [petStats, setPetStats] = useState<PetStats>(INITIAL_PET_STATS);
  const [isSleeping, setIsSleeping] = useState(false);
  const [isChatting, setIsChatting] = useState(false);
  const [themeIndex, setThemeIndex] = useState(0);
  const [message, setMessage] = useState<string>("Hello, I'm FinanGotchi!");

  const currentTheme: Theme = THEMES[themeIndex];

  const displayMessage = (msg: string, duration: number = 3000) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), duration);
  };

  const decayStats = useCallback(() => {
    if (isSleeping) return;
    setPetStats(prev => ({
      ...prev,
      hunger: Math.max(0, prev.hunger - STAT_DECAY_RATE),
      happiness: Math.max(0, prev.happiness - STAT_DECAY_RATE / 2),
    }));
  }, [isSleeping]);

  useEffect(() => {
    const decayInterval = setInterval(decayStats, STAT_DECAY_INTERVAL);
    return () => clearInterval(decayInterval);
  }, [decayStats]);

  const handleFeed = () => {
    if(petStats.hunger >= MAX_STAT) {
      displayMessage("I'm already full!");
      return;
    }
    setPetStats(prev => ({
      ...prev,
      hunger: Math.min(MAX_STAT, prev.hunger + FEED_REPLENISH),
    }));
    displayMessage('Yummy! That was delicious.');
  };

  const handlePlay = () => {
    if(petStats.energy < PLAY_ENERGY_COST) {
        displayMessage("I'm too tired to play...");
        return;
    }
    setPetStats(prev => ({
      ...prev,
      happiness: Math.min(MAX_STAT, prev.happiness + PLAY_HAPPINESS_BOOST),
      energy: Math.max(0, prev.energy - PLAY_ENERGY_COST),
    }));
    displayMessage('That was so much fun!');
  };

  const handleSleep = () => {
    setIsSleeping(true);
    displayMessage('Zzz... time for a nap.', 5000);
    setTimeout(() => {
      setIsSleeping(false);
      setPetStats(prev => ({ ...prev, energy: MAX_STAT }));
      displayMessage('I feel so refreshed!', 3000);
    }, 5000);
  };
  
  const handleThemeChange = (index: number) => {
    setThemeIndex(index);
  };

  return (
    <div className={`min-h-screen ${currentTheme.class} font-sans transition-colors duration-500`}>
      <ThemeSwitcher onThemeChange={handleThemeChange} currentThemeIndex={themeIndex} />
      <main className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
        <div className={`${currentTheme.palette.card} w-full max-w-sm p-8 rounded-3xl shadow-2xl transition-colors duration-500`}>
          <div className="flex flex-col items-center space-y-6">
            <Pet stats={petStats} isSleeping={isSleeping} themeClass={currentTheme.palette.bg} />
            
            <div className="w-full h-8 flex items-center justify-center">
              <p className="text-lg font-medium transition-opacity duration-300">{message || `What should we do?`}</p>
            </div>

            <div className="w-full space-y-3">
              <StatusBar label="Hunger" value={petStats.hunger} color={currentTheme.palette.statusBar} />
              <StatusBar label="Happiness" value={petStats.happiness} color={currentTheme.palette.statusBar} />
              <StatusBar label="Energy" value={petStats.energy} color={currentTheme.palette.statusBar} />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
               <ActionButton onClick={handleFeed} disabled={isSleeping} title="Feed" theme={currentTheme}>
                {ICONS.feed}
                <span className="text-xs mt-1">Feed</span>
              </ActionButton>
              <ActionButton onClick={handlePlay} disabled={isSleeping || petStats.energy < PLAY_ENERGY_COST} title="Play" theme={currentTheme}>
                {ICONS.play}
                 <span className="text-xs mt-1">Play</span>
              </ActionButton>
              <ActionButton onClick={handleSleep} disabled={isSleeping} title="Sleep" theme={currentTheme}>
                {ICONS.sleep}
                 <span className="text-xs mt-1">Sleep</span>
              </ActionButton>
              <ActionButton onClick={() => setIsChatting(true)} disabled={isSleeping} title="Talk with FinanGotchi" theme={currentTheme}>
                {ICONS.chat}
                 <span className="text-xs mt-1">Talk</span>
              </ActionButton>
            </div>
          </div>
        </div>
        <footer className="mt-8 text-sm opacity-60">
          <p>Created by a World-Class React Engineer</p>
        </footer>
      </main>
      {isChatting && <ChatModal isOpen={isChatting} onClose={() => setIsChatting(false)} theme={currentTheme}/>}
    </div>
  );
};

export default App;
