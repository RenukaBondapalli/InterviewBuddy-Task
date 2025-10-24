import React, { useState } from 'react';
import { X } from 'lucide-react';
import TextInput from './TextInput';
import SelectInput from './SelectInput';

const AddUserModal = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');

  const handleAdd = () => {
    console.log("Adding user:", { name, role });
    onClose();
  };

  const handleCancel = () => {
    setName('');
    setRole('');
    onClose();
  };

  return (
    <div className={`fixed inset-0 z-50 overflow-hidden ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      
      {/* Dark Overlay */}
      <div 
        className={`absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={handleCancel} 
      />

      {/* Modal Panel */}
      <div
        className={`fixed inset-y-0 right-0 w-[623px] bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">

          {/* Header */}
          <div className="flex items-start justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Add User</h2>
            <button
              onClick={handleCancel}
              className="text-gray-400 rounded-full p-1 hover:bg-gray-100 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 p-6">
            <form className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <TextInput 
                label="Name of the user"
                name="name"
                placeholder="Type here"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <SelectInput 
                label="Choose user role"
                name="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="">Select an option</option>
                <option value="admin">Admin</option>
                <option value="coordinator">Co-ordinator</option>
              </SelectInput>
            </form>
          </div>

          {/* Footer */}
          <div className="flex-shrink-0 px-6 py-4 flex justify-end space-x-4 border-t border-gray-200">
            <button
              type="button"
              onClick={handleCancel}
              className="px-5 py-2.5 text-sm font-medium text-purple-700 bg-purple-100 rounded-lg hover:bg-purple-200"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleAdd}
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

export default AddUserModal;