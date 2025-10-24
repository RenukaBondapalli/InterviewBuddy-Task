import React, { useState } from 'react';
import Header from './components/Header';
import OrganizationPage from './pages/OrganizationPage';
import OrganizationDetailsPage from './pages/OrganizationDetailsPage';
import AddOrganizationModal from './components/AddOrganizationModal';
import AddUserModal from './components/AddUserModal'; // 1. Import the new modal

function App() {
  const [isOrgModalOpen, setIsOrgModalOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false); // 2. Add state for user modal

  const [currentPage, setCurrentPage] = useState('list');
  const [selectedOrgId, setSelectedOrgId] = useState(null);

  const handleViewOrganization = (orgId) => {
    setSelectedOrgId(orgId);
    setCurrentPage('details');
  };

  const handleBackToList = () => {
    setSelectedOrgId(null);
    setCurrentPage('list');
  };

  return (
    <>
      <div className="px-6 lg:px-[76px]">
        <Header />
        <main>
          {currentPage === 'list' ? (
            <OrganizationPage 
              onAddOrganizationClick={() => setIsOrgModalOpen(true)} // This one is for the Org modal
              onViewOrg={handleViewOrganization}
            />
          ) : (
            <OrganizationDetailsPage
              orgId={selectedOrgId}
              onBack={handleBackToList}
              onAddUserClick={() => setIsUserModalOpen(true)} // 3. Pass new prop
            />
          )}
        </main>
      </div>

      {/* Render both modals at the top level */}
      <AddOrganizationModal 
        isOpen={isOrgModalOpen} 
        onClose={() => setIsOrgModalOpen(false)} 
      />
      <AddUserModal 
        isOpen={isUserModalOpen} 
        onClose={() => setIsUserModalOpen(false)} 
      />
    </>
  );
}

export default App;