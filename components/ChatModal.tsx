
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, MessageSender } from '../types';
import { ICONS, THEMES } from '../constants';
import { getChatInstance } from '../services/geminiService';
import type { GenerateContentResponse } from '@google/genai';


interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: typeof THEMES[0];
}

const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose, theme }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);
  
  // Initialize with Gemini's welcome message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
       const chat = getChatInstance();
       const initialHistory = chat.history.filter(m => m.role === 'model').map(m => ({
           sender: MessageSender.BOT,
           text: m.parts[0].text || '',
       }));
       if(initialHistory.length > 0) {
         setMessages(initialHistory);
       }
    }
  }, [isOpen, messages.length]);


  if (!isOpen) return null;
  
  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { sender: MessageSender.USER, text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        const chat = getChatInstance();
        const result = await chat.sendMessageStream({ message: input });
        
        let currentBotMessage: ChatMessage = { sender: MessageSender.BOT, text: '', sources: [] };
        setMessages(prev => [...prev, currentBotMessage]);

        for await (const chunk of result) {
            const typedChunk = chunk as GenerateContentResponse;
            const text = typedChunk.text;
            const groundingMetadata = typedChunk.candidates?.[0]?.groundingMetadata;

            currentBotMessage.text += text;
            if (groundingMetadata?.groundingChunks) {
               currentBotMessage.sources = [...(currentBotMessage.sources || []), ...groundingMetadata.groundingChunks];
            }
            
            setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1] = { ...currentBotMessage };
                return newMessages;
            });
        }

    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage: ChatMessage = { sender: MessageSender.BOT, text: "Oops! I'm having a little trouble connecting. Please try again later." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className={`
        ${theme.palette.card} ${theme.palette.text} 
        w-full max-w-2xl h-[90vh] max-h-[700px] 
        rounded-2xl shadow-2xl flex flex-col overflow-hidden`}>
        
        <header className="flex items-center justify-between p-4 border-b border-white/10">
          <h2 className="text-xl font-bold">Chat with FinanGotchi</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-white/10 transition-colors">
            {ICONS.close}
          </button>
        </header>

        <div className="flex-1 p-4 overflow-y-auto">
          <div className="flex flex-col space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex items-end gap-2 ${msg.sender === MessageSender.USER ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-md md:max-w-lg p-3 rounded-2xl ${msg.sender === MessageSender.USER ? `${theme.palette.primary} text-white` : 'bg-white/10'}`}>
                   <p className="whitespace-pre-wrap">{msg.text}</p>
                   {msg.sender === MessageSender.BOT && msg.sources && msg.sources.length > 0 && (
                     <div className="mt-3 pt-2 border-t border-white/20">
                        <h4 className="text-xs font-bold mb-1 opacity-70">Sources:</h4>
                        <ul className="text-xs space-y-1">
                          {msg.sources.map((source, i) => (
                            <li key={i}>
                              <a href={source.web.uri} target="_blank" rel="noopener noreferrer" className={`underline ${theme.palette.accent} opacity-90`}>
                                {source.web.title || source.web.uri}
                              </a>
                            </li>
                          ))}
                        </ul>
                     </div>
                   )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                  <div className="p-3 rounded-2xl bg-white/10">
                      <div className="flex items-center space-x-1">
                          <span className="w-2 h-2 bg-current rounded-full animate-pulse"></span>
                          <span className="w-2 h-2 bg-current rounded-full animate-pulse delay-150"></span>
                          <span className="w-2 h-2 bg-current rounded-full animate-pulse delay-300"></span>
                      </div>
                  </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <form onSubmit={handleSend} className="p-4 border-t border-white/10">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about stocks, budgets, etc..."
              disabled={isLoading}
              className={`flex-1 p-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 ${theme.palette.primary.replace('bg-', 'ring-')} transition-all`}
            />
            <button type="submit" disabled={isLoading || !input.trim()} className={`p-3 rounded-xl ${theme.palette.primary} ${theme.palette.accent} text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors`}>
              {ICONS.send}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatModal;
