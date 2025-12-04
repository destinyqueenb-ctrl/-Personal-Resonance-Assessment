
import React from 'react';
import { FrequencyAnalysisProps } from '../types';
import AmplifyIcon from './icons/AmplifyIcon';
import ReinterpretIcon from './icons/ReinterpretIcon';
import InviteIcon from './icons/InviteIcon';

const FrequencyAnalysisDisplay: React.FC<FrequencyAnalysisProps> = ({ harmony, dissonance, silence }) => {
  return (
    <div className="p-2 sm:p-4 bg-stone-50 rounded-lg border border-amber-600/50">
      <h3 className="text-center text-lg font-semibold text-amber-900 mb-4">Frequency Analysis</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Harmony */}
        <div className="p-4 bg-green-50/50 rounded-lg border border-green-200 flex flex-col">
          <div className="flex items-center space-x-3 mb-2">
            <div className="text-green-700"><AmplifyIcon /></div>
            <h4 className="font-bold text-green-800">Harmony</h4>
          </div>
          <p className="text-sm text-green-900 italic mb-3">"{harmony.area}"</p>
          <div className="mt-auto pt-3 border-t border-green-200">
            <p className="text-xs text-green-700 font-semibold uppercase mb-1">Amplify</p>
            <p className="text-sm text-green-900">{harmony.amplify}</p>
          </div>
        </div>

        {/* Dissonance */}
        <div className="p-4 bg-orange-50/50 rounded-lg border border-orange-200 flex flex-col">
          <div className="flex items-center space-x-3 mb-2">
            <div className="text-orange-700"><ReinterpretIcon /></div>
            <h4 className="font-bold text-orange-800">Dissonance</h4>
          </div>
          <p className="text-sm text-orange-900 italic mb-3">"{dissonance.area}"</p>
           <div className="mt-auto pt-3 border-t border-orange-200">
            <p className="text-xs text-orange-700 font-semibold uppercase mb-1">Reinterpret</p>
            <p className="text-sm text-orange-900">{dissonance.reinterpret}</p>
          </div>
        </div>

        {/* Silence */}
        <div className="p-4 bg-violet-50/50 rounded-lg border border-violet-200 flex flex-col">
          <div className="flex items-center space-x-3 mb-2">
            <div className="text-violet-700"><InviteIcon /></div>
            <h4 className="font-bold text-violet-800">Silence</h4>
          </div>
          <p className="text-sm text-violet-900 italic mb-3">"{silence.area}"</p>
           <div className="mt-auto pt-3 border-t border-violet-200">
            <p className="text-xs text-violet-700 font-semibold uppercase mb-1">Invite</p>
            <p className="text-sm text-violet-900">{silence.invite}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FrequencyAnalysisDisplay;
