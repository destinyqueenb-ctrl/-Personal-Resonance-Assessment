
import React from 'react';
import { TeamSymphonyProps } from '../types';
import ScoreIcon from './icons/ScoreIcon';
import DissonantSectionIcon from './icons/DissonantSectionIcon';
import DesiredHarmonyIcon from './icons/DesiredHarmonyIcon';
import DiagnosisIcon from './icons/DiagnosisIcon';

const TeamSymphonyDisplay: React.FC<TeamSymphonyProps> = ({ score, dissonant_section, desired_harmony, diagnosis }) => {
  return (
    <div className="p-2 sm:p-4 bg-stone-50 rounded-lg border border-amber-600/50">
      <h3 className="text-center text-lg font-semibold text-amber-900 mb-4">Team Symphony Diagnosis</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Score */}
        <div className="p-4 bg-blue-50/50 rounded-lg border border-blue-200 flex items-start space-x-3">
          <div className="text-blue-700 mt-1 flex-shrink-0"><ScoreIcon /></div>
          <div>
            <h4 className="font-bold text-blue-800">The Score (Goal)</h4>
            <p className="text-sm text-blue-900 italic">"{score}"</p>
          </div>
        </div>

        {/* Dissonant Section */}
        <div className="p-4 bg-orange-50/50 rounded-lg border border-orange-200 flex items-start space-x-3">
          <div className="text-orange-700 mt-1 flex-shrink-0"><DissonantSectionIcon /></div>
          <div>
            <h4 className="font-bold text-orange-800">Dissonant Section</h4>
            <p className="text-sm text-orange-900 italic">"{dissonant_section}"</p>
          </div>
        </div>
        
        {/* Desired Harmony */}
        <div className="p-4 bg-green-50/50 rounded-lg border border-green-200 flex items-start space-x-3">
          <div className="text-green-700 mt-1 flex-shrink-0"><DesiredHarmonyIcon /></div>
          <div>
            <h4 className="font-bold text-green-800">Desired Harmony</h4>
            <p className="text-sm text-green-900 italic">"{desired_harmony}"</p>
          </div>
        </div>

        {/* Diagnosis */}
        <div className="p-4 bg-violet-50/50 rounded-lg border border-violet-200 flex items-start space-x-3">
          <div className="text-violet-700 mt-1 flex-shrink-0"><DiagnosisIcon /></div>
          <div>
            <h4 className="font-bold text-violet-800">Diagnosis &amp; Tuning</h4>
            <p className="text-sm text-violet-900">{diagnosis}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamSymphonyDisplay;
