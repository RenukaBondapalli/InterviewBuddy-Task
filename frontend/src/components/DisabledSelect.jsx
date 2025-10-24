import React from 'react';
import { ChevronDown } from 'lucide-react';

const DisabledSelect = ({ label, value }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700">{label}</label>
    <div className="mt-1 relative">
      <input
        type="text"
        value={value}
        disabled
        className="block w-full rounded-lg border-gray-200 bg-gray-100 
                   pl-3 pr-10 py-2 sm:text-sm text-gray-500 cursor-not-allowed"
      />
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
        <ChevronDown className="h-5 w-5 text-gray-400" />
      </div>
    </div>
  </div>
);

export default DisabledSelect;