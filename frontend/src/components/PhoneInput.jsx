import React from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * A reusable, styled phone input component for forms.
 */
const PhoneInput = ({ label, nameCode, valueCode, nameNum, valueNum, onChange }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700">{label}</label>
    <div className="mt-1 flex rounded-lg shadow-sm">
      {/* Country Code Select */}
      <div className="relative flex items-center">
        <select
          name={nameCode}
          value={valueCode}
          onChange={onChange}
          className="w-20 rounded-l-lg border-gray-300 shadow-sm 
                     focus:border-purple-500 focus:ring-purple-500 sm:text-sm
                     appearance-none pl-3 pr-8 py-2.5 border-r-0"
        >
          <option>+91</option>
          <option>+1</option>
          {/* Add more country codes as needed */}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
          <ChevronDown className="h-5 w-5 text-gray-400" />
        </div>
      </div>
      
      {/* Phone Number Input */}
      <input
        type="text"
        name={nameNum}
        value={valueNum}
        onChange={onChange}
        className="block w-full rounded-r-lg border-gray-300 shadow-sm 
                   focus:border-purple-500 focus:ring-purple-500 sm:text-sm py-2.5"
      />
    </div>
  </div>
);

export default PhoneInput;