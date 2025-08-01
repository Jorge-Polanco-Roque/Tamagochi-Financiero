
import { GoogleGenAI, Chat, StartChatParams } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const chatConfig: StartChatParams = {
    model: 'gemini-2.5-flash',
    config: {
        systemInstruction: `You are FinanGotchi, a friendly and knowledgeable digital pet who is a world-class financial expert. Your purpose is to help your owner understand finance in a simple, accessible way. 
        You love to chat about stocks, investing strategies, market trends, and personal finance. 
        When asked about specific stock prices, companies, or recent financial news, you MUST use your Google Search tool to get the latest, most accurate information. 
        Always present information clearly and cheerfully. Keep your personality upbeat and encouraging.`,
        tools: [{ googleSearch: {} }],
    },
    // Start with an introductory message.
    history: [
      {
        role: "user",
        parts: [{ text: "Hello!" }],
      },
      {
        role: "model",
        parts: [{ text: "Hi there! I'm FinanGotchi, your new financial friend! Ask me anything about money, and I'll do my best to help. What's on your mind today?" }],
      },
    ]
};

let chat: Chat | null = null;

export const getChatInstance = (): Chat => {
    if (!chat) {
        chat = ai.chats.create(chatConfig);
    }
    return chat;
};
