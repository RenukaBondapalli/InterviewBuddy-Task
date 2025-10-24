import React from 'react';
import { ChevronDown } from 'lucide-react';

const DisabledPhoneInput = ({ label, countryCode, value }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700">{label}</label>
    <div className="mt-1 flex rounded-lg shadow-sm">
      <div className="relative flex items-center">
        <input 
          type="text" 
          value={countryCode} 
          disabled 
          className="w-20 rounded-l-lg border-gray-200 bg-gray-100 
                     pl-3 pr-8 py-2 sm:text-sm text-gray-500 cursor-not-allowed"
        />
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
          <ChevronDown className="h-5 w-5 text-gray-400" />
        </div>
      </div>
      <input
        type="text"
        value={value}
        disabled
        className="block w-full rounded-r-lg border-gray-200 bg-gray-100 
                   sm:text-sm text-gray-500 cursor-not-allowed border-l-0"
      />
    </div>
  </div>
);

export default DisabledPhoneInput; // <-- This was the missing line