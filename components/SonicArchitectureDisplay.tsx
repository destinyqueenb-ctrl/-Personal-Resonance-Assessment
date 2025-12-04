
import React from 'react';
import { SonicArchitectureProps } from '../types';
import ProblemIcon from './icons/ProblemIcon';
import CoreFrequencyIcon from './icons/CoreFrequencyIcon';
import ConversationIcon from './icons/ConversationIcon';
import HarmonyMetricIcon from './icons/HarmonyMetricIcon';

const SonicArchitectureDisplay: React.FC<SonicArchitectureProps> = ({ core_problem, foundation_frequency, conversation_flow, harmony_metric }) => {
  return (
    <div className="p-2 sm:p-4 bg-stone-50 rounded-lg border border-amber-600/50">
      <h3 className="text-center text-lg font-semibold text-amber-900 mb-4">Sonic Architecture Blueprint</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Core Problem */}
        <div className="p-4 bg-orange-50/50 rounded-lg border border-orange-200 flex items-start space-x-3">
          <div className="text-orange-700 mt-1 flex-shrink-0"><ProblemIcon /></div>
          <div>
            <h4 className="font-bold text-orange-800">Core Problem</h4>
            <p className="text-sm text-orange-900 italic">"{core_problem}"</p>
          </div>
        </div>

        {/* Foundation Frequency */}
        <div className="p-4 bg-green-50/50 rounded-lg border border-green-200 flex items-start space-x-3">
          <div className="text-green-700 mt-1 flex-shrink-0"><CoreFrequencyIcon /></div>
          <div>
            <h4 className="font-bold text-green-800">Foundation Frequency</h4>
            <p className="text-sm text-green-900 italic">"{foundation_frequency}"</p>
          </div>
        </div>
        
        {/* Conversation Flow */}
        <div className="p-4 bg-blue-50/50 rounded-lg border border-blue-200 flex items-start space-x-3">
          <div className="text-blue-700 mt-1 flex-shrink-0"><ConversationIcon /></div>
          <div>
            <h4 className="font-bold text-blue-800">Conversation</h4>
            <p className="text-sm text-blue-900 italic">"{conversation_flow}"</p>
          </div>
        </div>

        {/* Harmony Metric */}
        <div className="p-4 bg-violet-50/50 rounded-lg border border-violet-200 flex items-start space-x-3">
          <div className="text-violet-700 mt-1 flex-shrink-0"><HarmonyMetricIcon /></div>
          <div>
            <h4 className="font-bold text-violet-800">Harmony Metric</h4>
            <p className="text-sm text-violet-900 italic">"{harmony_metric}"</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SonicArchitectureDisplay;
