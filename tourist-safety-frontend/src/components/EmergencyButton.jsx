import React, { useState } from 'react';
import { AlertTriangle, Phone } from 'lucide-react';

const EmergencyButton = ({ type = 'sos', onClick }) => {
  const [isPressed, setIsPressed] = useState(false);

  const handlePress = () => {
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 200);
    if (onClick) onClick();
  };

  if (type === 'sos') {
    return (
      <button
        onClick={handlePress}
        className={`fixed bottom-6 right-6 bg-red-500 hover:bg-red-600 text-white px-6 py-4 rounded-full shadow-2xl transform transition-all duration-200 font-bold text-lg z-50 ${
          isPressed ? 'scale-95' : 'hover:scale-110'
        } animate-pulse`}
      >
        <div className="flex items-center space-x-2">
          <AlertTriangle size={24} />
          <span>SOS BUTTON</span>
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={handlePress}
      className={`bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-2xl shadow-lg transform transition-all duration-200 font-semibold ${
        isPressed ? 'scale-95' : 'hover:scale-105'
      }`}
    >
      <div className="flex items-center space-x-2">
        <Phone size={20} />
        <span>Alert</span>
      </div>
    </button>
  );
};

export default EmergencyButton;