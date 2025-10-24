import React, { useState, useEffect } from 'react';
import OrganizationsTable from '../components/OrganizationsTable';
import { Home, ChevronRight, Search, Plus } from 'lucide-react';

const MOCK_DATA = [
  { id: 1, name: "{ Organization name }", pendingRequests: 45, status: "Active" },
  { id: 2, name: "{ Organization name }", pendingRequests: 45, status: "Blocked" },
  { id: 3, name: "{ Organization name }", pendingRequests: 45, status: "Inactive" },
];

// Accept the new props 'onAddOrganizationClick' and 'onViewOrg'
const OrganizationPage = ({ onAddOrganizationClick, onViewOrg }) => {
  
  const [organizations, setOrganizations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = () => {
      try {
        setOrganizations(MOCK_DATA);
      } catch (err) {
        setError(err);
      } finally {
        setIsLoading(false);
      }
    };
    const timer = setTimeout(fetchData, 1500); 
    return () => clearTimeout(timer);
  }, []); 

  return (
    <div className="py-6 space-y-6 pb-[100px]">
      
      {/* Breadcrumbs section */}
      <div className="flex items-center justify-between">
        <nav className="flex items-center text-sm font-medium text-gray-500">
          <Home className="w-4 h-4 mr-2 text-gray-400" />
          <ChevronRight className="w-4 h-4 mr-2 text-gray-400" />
          <span>Manage B2B organizations</span>
        </nav>
        <button className="p-2 rounded-full hover:bg-gray-100">
          <Search className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Main Content Card */}
      <div className="bg-white shadow-sm rounded-lg overflow-hidden">
        
        {/* Card Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-6 space-y-2 sm:space-y-0">
          <h1 className="text-2xl font-bold text-gray-900">
            B2B organizations
          </h1>
          <button 
            onClick={onAddOrganizationClick} 
            className="flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg shadow-sm hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2">
            <Plus className="w-5 h-5 mr-1" />
            Add organization
          </button>
        </div>

        {/* Pass the onViewOrg prop down to the table */}
        <OrganizationsTable
          isLoading={isLoading}
          error={error}
          data={organizations}
          onViewOrg={onViewOrg}
        />
        
      </div>
    </div>
  );
};

export default OrganizationPage;