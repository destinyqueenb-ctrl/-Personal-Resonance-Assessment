
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI, Chat, GenerateContentResponse } from '@google/genai';
import { Message, Role } from './types';
import { INITIAL_QUESTION, SYSTEM_INSTRUCTION } from './constants';
import { sendMessageToGeminiStream } from './services/geminiService';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: Role.MODEL,
      content: INITIAL_QUESTION,
      isInitial: true,
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const chatSession = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
      setChat(chatSession);
    } catch (e) {
      console.error(e);
      setError('Failed to initialize the Resonance Engine. Please check your API key and refresh.');
    }
  }, []);

  const handleSendMessage = async (userInput: string) => {
    if (!chat || isLoading) return;

    setIsLoading(true);
    setError(null);
    
    const userMessage: Message = { role: Role.USER, content: userInput };
    setMessages(prev => [...prev, userMessage]);

    // Add a placeholder for the model's response
    setMessages(prev => [...prev, { role: Role.MODEL, content: '' }]);

    try {
      const finalText = await sendMessageToGeminiStream(chat, userInput, (streamedText) => {
        setMessages(prev => {
          const lastMessage = prev[prev.length - 1];
          if (lastMessage && lastMessage.role === Role.MODEL) {
            const updatedMessages = [...prev];
            updatedMessages[prev.length - 1] = { ...lastMessage, content: streamedText, sonicScore: undefined, fourElementScan: undefined, frequencyAnalysis: undefined, sonicArchitecture: undefined, teamSymphony: undefined };
            return updatedMessages;
          }
          return prev;
        });
      });

      // After stream, check for special JSON objects
      try {
        const parsed = JSON.parse(finalText);
        if (parsed.sonic_score) {
          setMessages(prev => {
            const lastMessage = prev[prev.length - 1];
            if (lastMessage && lastMessage.role === Role.MODEL) {
              const updatedMessages = [...prev];
              updatedMessages[prev.length - 1] = { 
                ...lastMessage, 
                content: '', // Clear text content
                sonicScore: parsed.sonic_score 
              };
              return updatedMessages;
            }
            return prev;
          });
        } else if (parsed.four_elements_scan) {
           setMessages(prev => {
            const lastMessage = prev[prev.length - 1];
            if (lastMessage && lastMessage.role === Role.MODEL) {
              const updatedMessages = [...prev];
              updatedMessages[prev.length - 1] = { 
                ...lastMessage, 
                content: '', // Clear text content
                fourElementScan: parsed.four_elements_scan
              };
              return updatedMessages;
            }
            return prev;
          });
        } else if (parsed.frequency_analysis) {
           setMessages(prev => {
            const lastMessage = prev[prev.length - 1];
            if (lastMessage && lastMessage.role === Role.MODEL) {
              const updatedMessages = [...prev];
              updatedMessages[prev.length - 1] = { 
                ...lastMessage, 
                content: '', // Clear text content
                frequencyAnalysis: parsed.frequency_analysis
              };
              return updatedMessages;
            }
            return prev;
          });
        } else if (parsed.sonic_architecture) {
           setMessages(prev => {
            const lastMessage = prev[prev.length - 1];
            if (lastMessage && lastMessage.role === Role.MODEL) {
              const updatedMessages = [...prev];
              updatedMessages[prev.length - 1] = {
                ...lastMessage,
                content: '', // Clear text content
                sonicArchitecture: parsed.sonic_architecture
              };
              return updatedMessages;
            }
            return prev;
          });
        } else if (parsed.team_symphony) {
           setMessages(prev => {
            const lastMessage = prev[prev.length - 1];
            if (lastMessage && lastMessage.role === Role.MODEL) {
              const updatedMessages = [...prev];
              updatedMessages[prev.length - 1] = {
                ...lastMessage,
                content: '', // Clear text content
                teamSymphony: parsed.team_symphony
              };
              return updatedMessages;
            }
            return prev;
          });
        }
      } catch (jsonError) {
        // Not a JSON object we care about, do nothing.
      }

    } catch (e: any) {
      const errorMessage = 'A dissonance was detected. The connection was lost. Please try again.';
      setError(errorMessage);
       setMessages(prev => {
          const lastMessage = prev[prev.length - 1];
          if (lastMessage && lastMessage.role === Role.MODEL) {
            const updatedMessages = [...prev];
            updatedMessages[prev.length - 1] = { ...lastMessage, content: errorMessage, isError: true };
            return updatedMessages;
          }
          return prev;
        });
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-stone-50 text-stone-800 font-sans">
       <header className="p-4 border-b border-stone-200 bg-white/50 backdrop-blur-sm shadow-sm">
            <h1 className="text-xl md:text-2xl font-semibold text-center text-amber-900 tracking-wide">
                Resonance Engine
            </h1>
            <p className="text-center text-sm text-stone-500">Tuning Noise into Signal, Silicon into Soul</p>
        </header>
      <ChatInterface
        messages={messages}
        isLoading={isLoading}
        onSendMessage={handleSendMessage}
        error={error}
      />
    </div>
  );
};

export default App;
