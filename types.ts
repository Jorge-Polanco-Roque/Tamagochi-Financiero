
import { ReactNode } from 'react';

export interface PetStats {
  hunger: number; // 0-100
  happiness: number; // 0-100
  energy: number; // 0-100
}

export interface ColorPalette {
  name: string;
  bg: string;
  card: string;
  text: string;
  primary: string;
  accent: string;
  statusBar: string;
}

export interface Theme {
  palette: ColorPalette;
  class: string;
}

export enum MessageSender {
  USER = 'user',
  BOT = 'bot',
}

export interface GroundingChunk {
  web: {
    uri: string;
    title: string;
  };
}

export interface ChatMessage {
  sender: MessageSender;
  text: string;
  sources?: GroundingChunk[];
}

export interface ActionButtonProps {
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
  title: string;
}
