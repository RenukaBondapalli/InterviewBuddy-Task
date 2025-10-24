import React from 'react';
import { Headset, Bell, CircleUserRound } from 'lucide-react';

const Header = () => {
  const activeTab = 'manage'; 
  const logoWidth = 76; // px

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      {/* Top Bar: Logo + Icons */}
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo Section */}
        <div>
          <div className="flex items-center justify-center w-[76px] h-[38px] border border-black">
            <span className="text-2xl font-bold tracking-wider">LOGO</span>
          </div>
          <span className="text-xs text-gray-400 -mt-1 block">© 2025</span>
        </div>

        {/* Icons Section */}
        <div className="flex items-center space-x-6">
          <Headset className="w-6 h-6 text-gray-600 cursor-pointer hover:text-black" strokeWidth={1.5} />
          <Bell className="w-6 h-6 text-gray-600 cursor-pointer hover:text-black" strokeWidth={1.5} />
          <div className="p-1.5 bg-purple-100 rounded-full cursor-pointer hover:bg-purple-200">
            <CircleUserRound className="w-6 h-6 text-purple-600" strokeWidth={1.5} />
          </div>
        </div>
      </div>

      {/* Bottom Bar: Tabs aligned with middle of logo */}
      <nav
        className="flex h-14 space-x-8 border-t border-gray-200 items-center"
        style={{ marginLeft: `${logoWidth / 2}px` }} // middle of logo
      >
        <a
          href="#"
          className={`flex items-center text-sm font-medium transition-colors duration-200
            ${activeTab === 'dashboard'
              ? 'text-purple-600 border-b-2 border-purple-600'
              : 'text-gray-500 border-b-2 border-transparent hover:text-purple-600 hover:border-purple-300'
            }`}
        >
          Dashboard
        </a>

        <a
          href="#"
          className={`flex items-center text-sm font-medium transition-colors duration-200
            ${activeTab === 'manage'
              ? 'text-purple-600 border-b-2 border-purple-600'
              : 'text-gray-500 border-b-2 border-transparent hover:text-purple-600 hover:border-purple-300'
            }`}
        >
          Manage B2B organizations
        </a>
      </nav>
    </header>
  );
};

export default Header;
