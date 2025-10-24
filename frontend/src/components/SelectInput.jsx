import React from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * A reusable, styled select dropdown component for forms.
 */
const SelectInput = ({ label, name, value, onChange, children }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-700">
      {label}
    </label>
    <div className="mt-1 relative">
      <select
        name={name}
        id={name}
        className="block w-full rounded-lg border-gray-300 shadow-sm 
                   focus:border-purple-500 focus:ring-purple-500 sm:text-sm
                   appearance-none pl-3 pr-10 py-2" // 'appearance-none' hides default arrow
        value={value}
        onChange={onChange}
      >
        {children}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
        <ChevronDown className="h-5 w-5 text-gray-400" />
      </div>
    </div>
  </div>
);

export default SelectInput;