
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import ChatMessage from './ChatMessage';
import LoadingSpinner from './LoadingSpinner';
import SendIcon from './icons/SendIcon';

interface ChatInterfaceProps {
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (message: string) => void;
  error: string | null;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  isLoading,
  onSendMessage,
  error,
}) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="flex flex-col flex-grow h-full">
      <main className="flex-grow overflow-y-auto p-4 md:p-6 space-y-8">
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg} />
        ))}
        {isLoading && messages[messages.length - 1].role === 'user' && (
          <div className="flex justify-center py-4">
             <LoadingSpinner />
          </div>
        )}
        <div ref={messagesEndRef} />
      </main>
      <footer className="p-4 bg-white/80 backdrop-blur-lg border-t border-stone-200 sticky bottom-0">
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
          <div className="flex items-center p-2 rounded-full bg-stone-100 border border-stone-300 focus-within:ring-2 focus-within:ring-amber-500 transition-shadow">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              placeholder="Describe the noise..."
              className="flex-grow bg-transparent p-2 text-stone-700 placeholder-stone-500 focus:outline-none resize-none h-10 max-h-40"
              rows={1}
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="ml-2 p-2 rounded-full bg-amber-800 text-white hover:bg-amber-900 disabled:bg-stone-300 disabled:cursor-not-allowed transition-colors"
              aria-label="Send message"
            >
              <SendIcon />
            </button>
          </div>
        </form>
      </footer>
    </div>
  );
};

export default ChatInterface;
