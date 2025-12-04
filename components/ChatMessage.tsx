
import React, { useMemo } from 'react';
import { Message, Role } from '../types';
import LoadingSpinner from './LoadingSpinner';
import SonicScoreDisplay from './SonicScoreDisplay';
import FourElementScanDisplay from './FourElementScanDisplay';
import FrequencyAnalysisDisplay from './FrequencyAnalysisDisplay';
import SonicArchitectureDisplay from './SonicArchitectureDisplay';
import TeamSymphonyDisplay from './TeamSymphonyDisplay';

// Make marked available globally
declare global {
  interface Window {
    marked: any;
  }
}

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const { role, content, isInitial, isError, sonicScore, fourElementScan, frequencyAnalysis, sonicArchitecture, teamSymphony } = message;
  const isUser = role === Role.USER;

  const renderedContent = useMemo(() => {
    if (isUser || !window.marked || content === '') {
      return content;
    }
    // Sanitize to prevent XSS attacks
    const sanitizedHtml = window.marked.parse(content, { gfm: true, breaks: true });
    return <div className="prose prose-stone max-w-none" dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />;
  }, [content, isUser]);

  const containerClasses = isUser
    ? 'flex justify-end'
    : 'flex justify-start';

  const bubbleClasses = isUser
    ? 'bg-amber-100 text-amber-900 rounded-2xl rounded-br-md'
    : `bg-white text-stone-800 rounded-2xl rounded-bl-md shadow-sm border border-stone-200 ${isInitial ? 'border-amber-600 border-2' : ''}`;
  
  const errorClasses = isError ? 'bg-red-100 text-red-700 border-red-300' : '';

  if (role === Role.MODEL && content === '' && !isInitial && !sonicScore && !fourElementScan && !frequencyAnalysis && !sonicArchitecture && !teamSymphony) {
    return (
        <div className="flex justify-start">
             <div className="p-4">
                <LoadingSpinner />
             </div>
        </div>
    );
  }

  const renderComponent = () => {
    if (sonicScore) {
      return <SonicScoreDisplay {...sonicScore} />;
    }
    if (fourElementScan) {
      return <FourElementScanDisplay {...fourElementScan} />;
    }
    if (frequencyAnalysis) {
      return <FrequencyAnalysisDisplay {...frequencyAnalysis} />;
    }
    if (sonicArchitecture) {
      return <SonicArchitectureDisplay {...sonicArchitecture} />;
    }
    if (teamSymphony) {
      return <TeamSymphonyDisplay {...teamSymphony} />;
    }
    return renderedContent;
  };

  return (
    <div className={containerClasses}>
      <div className={`p-4 max-w-xl md:max-w-2xl ${bubbleClasses} ${errorClasses}`}>
        {renderComponent()}
      </div>
    </div>
  );
};

export default ChatMessage;
