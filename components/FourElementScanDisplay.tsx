
import React from 'react';
import { FourElementScanProps } from '../types';
import EarthIcon from './icons/EarthIcon';
import WaterIcon from './icons/WaterIcon';
import AirIcon from './icons/AirIcon';
import FireIcon from './icons/FireIcon';

const FourElementScanDisplay: React.FC<FourElementScanProps> = ({ earth, water, air, fire }) => {
  return (
    <div className="p-2 sm:p-4 bg-stone-50 rounded-lg border border-amber-600/50">
      <h3 className="text-center text-lg font-semibold text-amber-900 mb-4">Your Four Element Scan</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-green-50/50 rounded-lg border border-green-200 flex items-start space-x-3">
          <div className="text-green-700 mt-1"><EarthIcon /></div>
          <div>
            <h4 className="font-bold text-green-800">Earth Frequency</h4>
            <p className="text-sm text-green-900 italic">"{earth}"</p>
          </div>
        </div>
        <div className="p-4 bg-blue-50/50 rounded-lg border border-blue-200 flex items-start space-x-3">
          <div className="text-blue-700 mt-1"><WaterIcon /></div>
          <div>
            <h4 className="font-bold text-blue-800">Water Frequency</h4>
            <p className="text-sm text-blue-900 italic">"{water}"</p>
          </div>
        </div>
        <div className="p-4 bg-sky-50/50 rounded-lg border border-sky-200 flex items-start space-x-3">
          <div className="text-sky-700 mt-1"><AirIcon /></div>
          <div>
            <h4 className="font-bold text-sky-800">Air Frequency</h4>
            <p className="text-sm text-sky-900 italic">"{air}"</p>
          </div>
        </div>
        <div className="p-4 bg-red-50/50 rounded-lg border border-red-200 flex items-start space-x-3">
          <div className="text-red-700 mt-1"><FireIcon /></div>
          <div>
            <h4 className="font-bold text-red-800">Fire Frequency</h4>
            <p className="text-sm text-red-900 italic">"{fire}"</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FourElementScanDisplay;
