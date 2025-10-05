import React from 'react';

const DashboardCard = ({ title, icon: Icon, onClick, className = '', children }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-gradient-to-br from-blue-400 to-blue-500 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 cursor-pointer backdrop-blur-sm ${className}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold">{title}</h3>
        {Icon && <Icon size={32} className="opacity-80" />}
      </div>
      {children}
    </div>
  );
};

export default DashboardCard;