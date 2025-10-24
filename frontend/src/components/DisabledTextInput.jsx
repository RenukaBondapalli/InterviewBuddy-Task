import React from 'react';

const DisabledTextInput = ({ label, value }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700">{label}</label>
    <div className="mt-1">
      <input
        type="text"
        value={value}
        disabled
        className="block w-full rounded-lg border-gray-200 bg-gray-100 
                   py-2.5 sm:text-sm text-gray-500 cursor-not-allowed"
      />
    </div>
  </div>
);

export default DisabledTextInput;