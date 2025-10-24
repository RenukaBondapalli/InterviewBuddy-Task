import React, { useEffect, useState } from 'react';
import { Home, ChevronRight, Mail, Phone, Link, Edit, Save, Plus } from 'lucide-react'; 
import StatusBadge from '../components/StatusBadge';
// ... (all other component imports)
import DisabledTextInput from '../components/DisabledTextInput';
import DisabledSelect from '../components/DisabledSelect';
import DisabledPhoneInput from '../components/DisabledPhoneInput';
import TextInput from '../components/TextInput';
import SelectInput from '../components/SelectInput';
import PhoneInput from '../components/PhoneInput';
import UsersTable from '../components/UsersTable'; 

// ... (orgData mock data)
const orgData = {
  name: "Massachusetts Institue of Technology",
  logo: "https://via.placeholder.com/96",
  email: "gitam@gitam.in",
  phone: "91 - 9676456543",
  website: "Gitam.edu",
  status: "Active",
  form: {
    orgName: "Gitam",
    orgSlug: "Gitam",
    adminName: "Taylor jones",
    adminEmail: "Gitam@gmail.com",
    supportEmail: "gitam@gitam.com",
    phone1_code: "+91",
    phone1_num: "93473294913",
    phone2_code: "+91",
    phone2_num: "93473294913",
    maxCoordinators: "5",
    timezoneName: "IST",
    timezoneRegion: "Asia/Colombo",
    language: "en", 
    websiteUrl: "Gitam.com"
  }
};

// 1. Accept the 'onAddUserClick' prop
const OrganizationDetailsPage = ({ orgId, onBack, onAddUserClick}) => {
  const [activeTab, setActiveTab] = useState('details'); 
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(orgData.form);

  // ... (all handlers: handleFormChange, handleSave, handleCancel)
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({ ...prevData, [name]: value }));
  };
  const handleSave = () => {
    console.log("Saving data:", formData);
    setIsEditing(false);
  };
  const handleCancel = () => {
    setFormData(orgData.form);
    setIsEditing(false);
  };
  
  useEffect(() => {
    console.log("This page is for Organization ID:", orgId);
  }, [orgId]);

  return (
    <div className="px-6 lg:px-[70px] py-6 space-y-6 pb-[100px]">

      {/* 1. BREADCRUMBS (no change) */}
      <nav className="flex items-center text-sm font-medium text-gray-500">
        <Home className="w-4 h-4 mr-2 text-gray-400" />
        <ChevronRight className="w-4 h-4 mr-2 text-gray-400" />
        <span onClick={onBack} className="cursor-pointer hover:text-gray-700">
          Manage B2B organizations
        </span>
        <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
        <span className="text-gray-700">Organization details</span>
      </nav>

     {/* 2. ORGANIZATION HEADER (Final Responsiveness Fix) */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 sm:p-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4"> {/* Use gap for spacing */}
        {/* Left Side: Logo and Details */}
        <div className="flex items-center space-x-4 min-w-0 flex-grow"> {/* Use flex-grow */}
          <img className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-white object-cover flex-shrink-0" src={orgData.logo} alt="Organization Logo" />
          <div className="min-w-0"> {/* Keep min-w-0 */}
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 truncate">{orgData.name}</h1>
            <div className="flex flex-col space-y-1 text-sm text-gray-600 mt-1">
              <span className="flex items-center"><Mail className="w-4 h-4 mr-1.5 flex-shrink-0" /> <span className="truncate">{orgData.email}</span></span>
              <span className="flex items-center"><Phone className="w-4 h-4 mr-1.5 flex-shrink-0" /> {orgData.phone}</span>
              <span className="flex items-center"><Link className="w-4 h-4 mr-1.5 flex-shrink-0" /> <span className="truncate">{orgData.website}</span></span>
            </div>
          </div>
        </div>
        {/* Right Side: Status and Change Status Link */}
        <div className="flex items-center space-x-3 flex-shrink-0"> {/* Keep flex-shrink-0 */}
          <StatusBadge status={orgData.status} />
          <a href="#" className="text-sm font-medium text-purple-600 hover:text-purple-800 whitespace-nowrap">Change status</a>
        </div>
      </div>

      {/* 3. TABS (no change) */}
      <nav className="flex space-x-2">
        <button
          onClick={() => setActiveTab('details')}
          className={`px-4 py-2 text-sm font-medium rounded-lg ${activeTab === 'details' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
        >
          Basic details
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 text-sm font-medium rounded-lg ${activeTab === 'users' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
        >
          Users
        </button>
      </nav>

      {/* 4. CONDITIONAL CONTENT */}
      {activeTab === 'details' ? (
        
        // --- PROFILE FORM (no changes) ---
        <div className="bg-white shadow-sm rounded-lg">
          {/* ... (all profile form content) ... */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Profile</h2>
            {isEditing ? (
              <div className="flex space-x-3">
                <button onClick={handleCancel} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50">
                  Cancel
                </button>
                <button onClick={handleSave} className="flex items-center px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg shadow-sm hover:bg-purple-700">
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </button>
              </div>
            ) : (
              <button onClick={() => setIsEditing(true)} className="p-2 rounded-full bg-purple-100 text-purple-600 hover:bg-purple-200">
                <Edit className="w-5 h-5" />
              </button>
            )}
          </div>
          <div className="p-6 space-y-8">
            <section>
              <h3 className="text-base font-semibold text-gray-900">Organization details</h3>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                {isEditing ? (
                  <TextInput label="Organization name" name="orgName" value={formData.orgName} onChange={handleFormChange} />
                ) : (
                  <DisabledTextInput label="Organization name" value={formData.orgName} />
                )}
                {isEditing ? (
                  <TextInput label="Organization SLUG" name="orgSlug" value={formData.orgSlug} onChange={handleFormChange} />
                ) : (
                  <DisabledTextInput label="Organization SLUG" value={formData.orgSlug} />
                )}
              </div>
            </section>
            <section>
              <h3 className="text-base font-semibold text-gray-900">Contact details</h3>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                {isEditing ? (
                  <TextInput label="Primary Admin name" name="adminName" value={formData.adminName} onChange={handleFormChange} />
                ) : (
                  <DisabledTextInput label="Primary Admin name" value={formData.adminName} />
                )}
                {isEditing ? (
                  <TextInput label="Primary Admin Mail-id" name="adminEmail" type="email" value={formData.adminEmail} onChange={handleFormChange} />
                ) : (
                  <DisabledTextInput label="Primary Admin Mail-id" value={formData.adminEmail} />
                )}
                {isEditing ? (
                  <TextInput label="Support Email ID" name="supportEmail" type="email" value={formData.supportEmail} onChange={handleFormChange} />
                ) : (
                  <DisabledTextInput label="Support Email ID" value={formData.supportEmail} />
                )}
                <div></div>
                {isEditing ? (
                  <PhoneInput label="Phone no" nameCode="phone1_code" valueCode={formData.phone1_code} nameNum="phone1_num" valueNum={formData.phone1_num} onChange={handleFormChange} />
                ) : (
                  <DisabledPhoneInput label="Phone no" countryCode={formData.phone1_code} value={formData.phone1_num} />
                )}
                {isEditing ? (
                  <PhoneInput label="Alternative phone no" nameCode="phone2_code" valueCode={formData.phone2_code} nameNum="phone2_num" valueNum={formData.phone2_num} onChange={handleFormChange} />
                ) : (
                  <DisabledPhoneInput label="Alternative phone no" countryCode={formData.phone2_code} value={formData.phone2_num} />
                )}
              </div>
            </section>
            <section>
              <h3 className="text-base font-semibold text-gray-900">Maximum Allowed Coordinators</h3>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                {isEditing ? (
                  <SelectInput label="Max active Coordinators allowed" name="maxCoordinators" value={formData.maxCoordinators} onChange={handleFormChange}>
                    <option value="5">Upto 5 Coordinators</option>
                    <option value="10">Upto 10 Coordinators</option>
                    <option value="20">Upto 20 Coordinators</option>
                  </SelectInput>
                ) : (
                  <DisabledSelect label="Max active Coordinators allowed" value={`Upto ${formData.maxCoordinators} Coordinators`} />
                )}
              </div>
            </section>
            <section>
              <h3 className="text-base font-semibold text-gray-900">Timezone</h3>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                {isEditing ? (
                  <SelectInput label="Common name" name="timezoneName" value={formData.timezoneName} onChange={handleFormChange}>
                    <option value="IST">India Standard Time</option>
                    <option value="PST">Pacific Standard Time</option>
                  </SelectInput>
                ) : (
                  <DisabledSelect label="Common name" value={formData.timezoneName === 'IST' ? 'India Standard Time' : '...'} />
                )}
                {isEditing ? (
                  <SelectInput label="Region" name="timezoneRegion" value={formData.timezoneRegion} onChange={handleFormChange}>
                    <option value="Asia/Colombo">Asia/Colombo</option>
                    <option value="Asia/Kolkata">Asia/Kolkata</option>
                    <option value="America/Los_Angeles">America/Los_Angeles</option>
                  </SelectInput>
                ) : (
                  <DisabledSelect label="Region" value={formData.timezoneRegion} />
                )}
              </div>
            </section>
            <section>
              <h3 className="text-base font-semibold text-gray-900">Language</h3>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                {isEditing ? (
                  <SelectInput label="Choose the language for organization" name="language" value={formData.language} onChange={handleFormChange}>
                    <option value="en">English</option>
                    <option value="es">Español</option>
                  </SelectInput>
                ) : (
                  <DisabledSelect label="Choose the language for organization" value={formData.language === 'en' ? 'English' : '...'} />
                )}
              </div>
            </section>
            <section>
              <h3 className="text-base font-semibold text-gray-900">Official website URL</h3>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                {isEditing ? (
                  <TextInput label="website URL" name="websiteUrl" value={formData.websiteUrl} onChange={handleFormChange} />
                ) : (
                  <DisabledTextInput label="website URL" value={formData.websiteUrl} />
                )}
              </div>
            </section>
          </div>
        </div>

      ) : (

        
          // --- USERS TABLE ---
        <div className="bg-white shadow-sm rounded-lg">
          {/* Users Header (RESPONSIVE) */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between px-4 sm:px-6 py-4 gap-4 border-b border-gray-200">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex-shrink-0">Users</h2>
            
            {/* THIS BUTTON's className IS FIXED */}
            <button 
              onClick={onAddUserClick}
              className="flex items-center self-start sm:self-center px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg shadow-sm hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 flex-shrink-0" 
            >
              <Plus className="w-5 h-5 mr-1" />
              Add user
            </button>
          </div>
          
          {/* Users Table Component */}
          <div className="p-4 sm:p-6"> 
             <UsersTable />
          </div>
        </div>

      )}
      
    </div>
  );
};

export default OrganizationDetailsPage;