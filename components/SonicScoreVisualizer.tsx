
import React from 'react';
import { SonicScoreProps } from '../types';

const SonicScoreVisualizer: React.FC<SonicScoreProps> = ({ foundation, creative, rest }) => {
  return (
    <div className="w-full">
        <h4 className="text-center text-md font-semibold text-amber-800 mb-3">Resonance Pattern</h4>
        <div className="bg-white p-4 rounded-lg border border-stone-200">
            <svg viewBox="0 0 300 100" className="w-full h-auto" aria-labelledby="viz-title" role="img">
                <title id="viz-title">A visualization of your sonic score's resonance patterns.</title>
                <defs>
                    <linearGradient id="gradRest" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style={{stopColor: 'rgb(59, 130, 246, 0.1)'}} />
                        <stop offset="100%" style={{stopColor: 'rgb(59, 130, 246, 0.4)'}} />
                    </linearGradient>
                     <linearGradient id="gradCreative" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style={{stopColor: 'rgb(234, 179, 8, 0.1)'}} />
                        <stop offset="100%" style={{stopColor: 'rgb(234, 179, 8, 0.4)'}} />
                    </linearGradient>
                     <linearGradient id="gradFoundation" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style={{stopColor: 'rgb(22, 163, 74, 0.1)'}} />
                        <stop offset="100%" style={{stopColor: 'rgb(22, 163, 74, 0.4)'}} />
                    </linearGradient>
                </defs>
                
                {/* Rest Wave */}
                <path d="M 0 25 Q 75 20, 150 25 T 300 25" stroke="#3b82f6" fill="url(#gradRest)" strokeWidth="1.5" />
                <text x="5" y="15" fill="#3b82f6" fontSize="8" fontWeight="bold">Rest Resonance</text>

                {/* Creative Wave */}
                <path d="M 0 50 C 50 30, 80 70, 150 50 S 250 70, 300 50" stroke="#eab308" fill="url(#gradCreative)" strokeWidth="1.5" />
                <text x="5" y="45" fill="#eab308" fontSize="8" fontWeight="bold">Creative Frequency</text>


                {/* Foundation Wave */}
                <path d="M 0 75 Q 75 85, 150 75 T 300 75" stroke="#16a34a" fill="url(#gradFoundation)" strokeWidth="2" />
                <text x="5" y="70" fill="#16a34a" fontSize="8" fontWeight="bold">Foundation Tone</text>
            </svg>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-3 text-xs p-2">
            <div className="text-green-800"><strong className="font-semibold">Foundation:</strong> <span className="italic">{foundation}</span></div>
            <div className="text-yellow-800"><strong className="font-semibold">Creative:</strong> <span className="italic">{creative}</span></div>
            <div className="text-blue-800"><strong className="font-semibold">Rest:</strong> <span className="italic">{rest}</span></div>
        </div>
    </div>
  );
};

export default SonicScoreVisualizer;
