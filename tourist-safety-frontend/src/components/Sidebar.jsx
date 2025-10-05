import React from 'react';
import { 
  LayoutDashboard, 
  User, 
  Map, 
  AlertTriangle, 
  Route, 
  BarChart3, 
  HelpCircle, 
  Settings 
} from 'lucide-react';

const Sidebar = ({ activeSection, onSectionChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'map', label: 'Map', icon: Map },
    { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
    { id: 'itinerary', label: 'Itinerary', icon: Route },
    { id: 'reports', label: 'Reports/Analytics', icon: BarChart3 },
    { id: 'support', label: 'Support/FAQ', icon: HelpCircle },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="w-64 bg-gray-100 min-h-screen p-4">
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-800">Sidebar</h2>
      </div>
      
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                activeSection === item.id
                  ? 'bg-pink-100 text-pink-800 border-l-4 border-pink-500'
                  : 'text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;