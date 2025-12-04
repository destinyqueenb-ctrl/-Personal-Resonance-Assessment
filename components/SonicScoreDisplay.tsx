
import React, { useState } from 'react';
import { SonicScoreProps } from '../types';
import FoundationIcon from './icons/FoundationIcon';
import CreativeIcon from './icons/CreativeIcon';
import RestIcon from './icons/RestIcon';
import SonicScoreVisualizer from './SonicScoreVisualizer';
import VisualizeIcon from './icons/VisualizeIcon';

const SonicScoreDisplay: React.FC<SonicScoreProps> = ({ foundation, creative, rest }) => {
  const [showVisualizer, setShowVisualizer] = useState(false);

  return (
    <div className="p-2 sm:p-4 bg-stone-50 rounded-lg border border-amber-600/50">
       <div className="flex justify-center items-center relative mb-4">
        <h3 className="text-lg font-semibold text-amber-900">Your Sonic Score</h3>
        <button 
          onClick={() => setShowVisualizer(!showVisualizer)}
          className="absolute right-0 p-2 rounded-full hover:bg-stone-200 transition-colors"
          aria-label={showVisualizer ? "Hide visualization" : "Show visualization"}
          title={showVisualizer ? "Hide visualization" : "Show visualization"}
        >
          <VisualizeIcon />
        </button>
    </div>
      <div className="grid md:grid-cols-3 gap-4 text-center">
        <div className="p-4 bg-green-50/50 rounded-lg border border-green-200">
          <div className="flex justify-center mb-2 text-green-700"><FoundationIcon /></div>
          <h4 className="font-bold text-green-800 mb-1">Foundation Tone</h4>
          <p className="text-sm text-green-900 italic">"{foundation}"</p>
        </div>
        <div className="p-4 bg-yellow-50/50 rounded-lg border border-yellow-200">
          <div className="flex justify-center mb-2 text-yellow-700"><CreativeIcon /></div>
          <h4 className="font-bold text-yellow-800 mb-1">Creative Frequency</h4>
          <p className="text-sm text-yellow-900 italic">"{creative}"</p>
        </div>
        <div className="p-4 bg-blue-50/50 rounded-lg border border-blue-200">
          <div className="flex justify-center mb-2 text-blue-700"><RestIcon /></div>
          <h4 className="font-bold text-blue-800 mb-1">Rest Resonance</h4>
          <p className="text-sm text-blue-900 italic">"{rest}"</p>
        </div>
      </div>
      {showVisualizer && (
        <div className="mt-4 pt-4 border-t border-stone-200">
           <SonicScoreVisualizer foundation={foundation} creative={creative} rest={rest} />
        </div>
      )}
    </div>
  );
};

export default SonicScoreDisplay;
