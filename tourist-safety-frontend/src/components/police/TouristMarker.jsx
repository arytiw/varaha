import React from 'react';
import { MapPinned, User, Battery, Signal } from 'lucide-react';

const TouristMarker = ({ tourist, onClick, isSelected }) => {
  const getMarkerColor = (status) => {
    switch (status) {
      case 'safe': return '#10b981';
      case 'moderate': return '#f59e0b';
      case 'high_risk': return '#ef4444';
      case 'emergency': return '#dc2626';
      default: return '#6b7280';
    }
  };

  const getBatteryColor = (level) => {
    if (level > 50) return '#10b981';
    if (level > 20) return '#f59e0b';
    return '#ef4444';
  };

  const getSignalStrength = (strength) => {
    switch (strength) {
      case 'strong': return 3;
      case 'moderate': return 2;
      case 'weak': return 1;
      default: return 0;
    }
  };

  return (
    <div
      className={`relative cursor-pointer transform transition-all duration-200 ${
        isSelected ? 'scale-110 z-50' : 'hover:scale-105 z-10'
      }`}
      onClick={() => onClick(tourist)}
    >
      {/* Main Marker */}
      <div
        className="w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center"
        style={{ backgroundColor: getMarkerColor(tourist.status) }}
      >
        <User size={16} className="text-white" />
      </div>

      {/* Pulse Animation for Emergency */}
      {tourist.status === 'emergency' && (
        <div
          className="absolute top-0 left-0 w-8 h-8 rounded-full animate-ping opacity-75"
          style={{ backgroundColor: getMarkerColor(tourist.status) }}
        />
      )}

      {/* Tourist Info Popup */}
      {isSelected && (
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-white rounded-xl shadow-2xl p-4 min-w-64 z-50 border border-gray-200">
          {/* Arrow */}
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-r border-b border-gray-200 rotate-45"></div>
          
          {/* Content */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900">{tourist.name}</h3>
              <span
                className="px-2 py-1 rounded-full text-xs font-medium text-white"
                style={{ backgroundColor: getMarkerColor(tourist.status) }}
              >
                {tourist.status.toUpperCase()}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-gray-600">Tourist ID</p>
                <p className="font-medium text-gray-900">{tourist.id}</p>
              </div>
              <div>
                <p className="text-gray-600">Safety Score</p>
                <p className="font-medium text-gray-900">{tourist.safetyScore}%</p>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Battery Level</span>
                <div className="flex items-center space-x-2">
                  <Battery 
                    size={16} 
                    style={{ color: getBatteryColor(tourist.batteryLevel) }}
                  />
                  <span className="font-medium">{tourist.batteryLevel}%</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-600">Signal Strength</span>
                <div className="flex items-center space-x-2">
                  <Signal size={16} className="text-gray-600" />
                  <div className="flex space-x-1">
                    {[1, 2, 3].map((bar) => (
                      <div
                        key={bar}
                        className={`w-1 h-3 rounded-full ${
                          bar <= getSignalStrength(tourist.signalStrength)
                            ? 'bg-green-500'
                            : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <p className="text-gray-600">Emergency Contact</p>
                <p className="font-medium text-gray-900">{tourist.emergencyContact}</p>
              </div>

              <div>
                <p className="text-gray-600">Last Update</p>
                <p className="font-medium text-gray-900">
                  {new Date(tourist.lastUpdate).toLocaleTimeString()}
                </p>
              </div>
            </div>

            <div className="flex space-x-2 pt-2">
              <button className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                Contact
              </button>
              <button className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                Track
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TouristMarker;