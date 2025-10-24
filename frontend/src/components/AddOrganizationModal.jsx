import React from 'react';
import { X } from 'lucide-react';
import TextInput from './TextInput'; 

/**
 * A slide-over modal for adding a new organization.
 * @param {boolean} isOpen - Controls if the modal is visible.
 * @param {function} onClose - Function to call to close the modal.
 */
const AddOrganizationModal = ({ isOpen, onClose }) => {
  return (
    // Main wrapper for overlay and panel
    <div 
      className={`fixed inset-0 z-50 overflow-hidden 
                  ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      
      {/* 1. Dark Overlay */}
      <div 
        className={`absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300
                    ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose} 
      />

      {/* 2. Modal Panel (The sliding part) */}
      <div
        className={`fixed inset-y-0 right-0 w-[623px] bg-white shadow-xl 
                    transform transition-transform duration-300 ease-in-out
                    ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Modal Content */}
        <div className="flex flex-col h-full">

          {/* Header */}
          <div className="flex items-start justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">
              Add Organization
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 rounded-full p-1 hover:bg-gray-100 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Body (Form) */}
          <div className="flex-1 p-6">
            <form className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <TextInput 
                label="Name of the organization"
                name="name"
                placeholder="Text" 
              />
              <TextInput 
                label="Slug"
                name="slug"
                placeholder="Type here"
              />
              <TextInput 
                label="Organization mail"
                name="email"
                type="email"
                placeholder="Type here"
              />
              <TextInput 
                label="Contact"
                name="contact"
                type="text"
                placeholder="Type here"
              />
            </form>
          </div>

          {/* Footer (Buttons) */}
          <div className="flex-shrink-0 px-6 py-4 flex justify-end space-x-4 border-t border-gray-200">
            {/* UPDATED Cancel Button Style */}
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-purple-700 bg-purple-100 rounded-lg hover:bg-purple-200"
            >
              Cancel
            </button>
            {/* UPDATED Add Button Style (removed shadow) */}
            <button
              type="submit" 
              className="px-5 py-2.5 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700"
            >
              Add
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AddOrganizationModal;