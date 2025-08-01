
import { ColorPalette, PetStats, Theme } from './types';

export const INITIAL_PET_STATS: PetStats = {
  hunger: 80,
  happiness: 70,
  energy: 90,
};

export const STAT_DECAY_RATE = 5; // points per interval
export const STAT_DECAY_INTERVAL = 15000; // 15 seconds

export const MAX_STAT = 100;
export const FEED_REPLENISH = 50;
export const PLAY_HAPPINESS_BOOST = 30;
export const PLAY_ENERGY_COST = 20;

const PALETTES: ColorPalette[] = [
  { name: 'Slate', bg: 'bg-slate-900', card: 'bg-slate-800', text: 'text-slate-200', primary: 'bg-sky-500', accent: 'hover:bg-sky-400', statusBar: 'bg-sky-500' },
  { name: 'Mint', bg: 'bg-emerald-50', card: 'bg-white', text: 'text-emerald-900', primary: 'bg-emerald-500', accent: 'hover:bg-emerald-400', statusBar: 'bg-emerald-500' },
  { name: 'Rose', bg: 'bg-rose-50', card: 'bg-white', text: 'text-rose-900', primary: 'bg-rose-500', accent: 'hover:bg-rose-400', statusBar: 'bg-rose-500' },
  { name: 'Indigo', bg: 'bg-indigo-950', card: 'bg-indigo-900', text: 'text-indigo-200', primary: 'bg-violet-500', accent: 'hover:bg-violet-400', statusBar: 'bg-violet-500' },
  { name: 'Amber', bg: 'bg-amber-50', card: 'bg-white', text: 'text-amber-900', primary: 'bg-amber-500', accent: 'hover:bg-amber-400', statusBar: 'bg-amber-500' },
];

export const THEMES: Theme[] = PALETTES.map(p => ({
  palette: p,
  class: `${p.bg} ${p.text}`
}));

export const ICONS = {
  feed: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" /></svg>,
  play: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  sleep: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>,
  chat: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
  send: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M3.105 3.105a6.979 6.979 0 0 1 9.899-.001 6.978 6.978 0 0 1-1.543 9.352l5.485 5.484a1 1 0 0 1-1.414 1.414l-5.485-5.485a6.978 6.978 0 0 1-8.352-3.951.75.75 0 0 1 .19-1.025l.48-.36a.75.75 0 0 1 1.026.19c.476.634.918 1.32 1.322 2.034l2.1-.233a.75.75 0 0 1 .722.822l-.233 2.1a9.51 9.51 0 0 0 2.032 1.322.75.75 0 0 1 .19 1.026l-.36.48a.75.75 0 0 1-1.025.19A6.978 6.978 0 0 1 3.105 3.105Z" /></svg>,
  close: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>,
  palette: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M4.098 19.902a3.75 3.75 0 005.304 0l6.401-6.402M6.75 21A3.75 3.75 0 013 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 003.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.781-.781 2.047-.781 2.828 0l2.828 2.828c.781.781.781 2.047 0 2.828l-2.88 2.88M10.5 8.197l-2.88 2.88A3.75 3.75 0 003.75 12h5.25" /></svg>,
};
