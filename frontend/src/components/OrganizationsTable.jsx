import React from 'react';
import StatusBadge from './StatusBadge';
import { Eye, Trash2, Loader2, AlertTriangle, Building, Filter } from 'lucide-react';

// Accept the new 'onViewOrg' prop
const OrganizationsTable = ({ isLoading, error, data, onViewOrg }) => {

  // Loading State
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-gray-400 animate-spin" />
        <span className="ml-2 text-gray-500">Loading organizations...</span>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64 p-6 bg-red-50 border border-red-200 rounded-lg">
        <AlertTriangle className="w-10 h-10 text-red-500" />
        <h3 className="mt-2 text-lg font-semibold text-red-700">Failed to load data</h3>
        <p className="mt-1 text-red-600">{error.message || "An unknown error occurred."}</p>
      </div>
    );
  }
  
  // Empty State
  if (!data || data.length === 0) {
     return (
      <div className="flex items-center justify-center h-64 border-t border-gray-200">
        <Building className="w-8 h-8 text-gray-400" />
        <span className="ml-2 text-gray-500">No organizations found.</span>
      </div>
    );
  }

  // Data State
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        
        {/* Table Header */}
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sr. No</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Organizations</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pending requests</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              <span className="flex items-center">
                Status
                <Filter className="w-4 h-4 ml-1 cursor-pointer" />
              </span>
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
          </tr>
        </thead>
        
        {/* Table Body */}
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((org, index) => (
            <tr key={org.id} className="hover:bg-gray-50">
              
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{index + 1}</td>
              
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-8 w-8 flex items-center justify-center bg-gray-100 rounded-md">
                    <Building className="w-5 h-5 text-gray-500" />
                  </div>
                  <div className="ml-3">
                    <div className="text-sm font-medium text-gray-900">{org.name}</div>
                  </div>
                </div>
              </td>
              
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{org.pendingRequests} pending requests</td>
              
              <td className="px-6 py-4 whitespace-nowrap">
                <StatusBadge status={org.status} />
              </td>
              
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div className="flex space-x-4">
                  
                  {/* Add onClick to the Eye icon */}
                  <Eye 
                    onClick={() => onViewOrg(org.id)}
                    className="w-5 h-5 text-gray-500 cursor-pointer hover:text-blue-600" 
                  />
                  
                  <Trash2 className="w-5 h-5 text-gray-500 cursor-pointer hover:text-red-600" />
                </div>
              </td>
              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrganizationsTable;