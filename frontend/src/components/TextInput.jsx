import React from 'react';

/**
 * A reusable, styled text input component for forms.
 */
const TextInput = ({ label, name, placeholder, type = 'text', value, onChange }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-700">
      {label}
    </label>
    <div className="mt-1">
      <input
        type={type}
        name={name}
        id={name}
        className="block w-full rounded-lg border-gray-300 shadow-sm 
                   focus:border-purple-500 focus:ring-purple-500 sm:text-sm py-2.5"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  </div>
);

export default TextInput;