import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users, Activity, Sun, Moon } from 'lucide-react';

const Sidebar = ({ darkMode, setDarkMode }) => {
  return (
    <div className="w-20 md:w-64 h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col justify-between py-6 transition-colors duration-300 z-10">
      <div>
        <div className="flex items-center justify-center md:justify-start md:px-6 mb-8">
          <Activity className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          <span className="hidden md:block ml-3 font-bold text-xl tracking-wider">NBA<span className="text-blue-600 dark:text-blue-400">TRK</span></span>
        </div>
        <nav className="flex flex-col space-y-2 px-2 md:px-4">
          <NavItem to="/" icon={<Home />} label="Live Matches" />
          <NavItem to="/players" icon={<Users />} label="Players" />
        </nav>
      </div>
      <div className="px-2 md:px-4 flex justify-center md:justify-start">
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="p-3 md:px-4 md:py-3 rounded-xl flex items-center space-x-3 w-full justify-center md:justify-start bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        >
          {darkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-gray-500" />}
          <span className="hidden md:block font-medium dark:text-white">
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </span>
        </button>
      </div>
    </div>
  );
};

const NavItem = ({ to, icon, label }) => {
  return (
    <NavLink 
      to={to} 
      className={({isActive}) => `flex items-center space-x-3 p-3 md:px-4 md:py-3 rounded-xl transition ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'}`}
    >
      {React.cloneElement(icon, { className: "w-6 h-6" })}
      <span className="hidden md:block font-medium">{label}</span>
    </NavLink>
  );
};

export default Sidebar;
