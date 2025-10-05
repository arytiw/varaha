import React from 'react';
import { Shield, Bell, Users, MapPin, Activity } from 'lucide-react';

const PoliceHeader = ({ currentUser, stats }) => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 shadow-lg">
      <div className="flex items-center justify-between">
        {/* Logo and Title */}
        <div className="flex items-center space-x-4">
          <div className="p-2 bg-white/20 rounded-lg">
            <Shield size={32} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Police Dashboard</h1>
            <p className="text-blue-100 text-sm">Tourist Safety Monitoring System</p>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="hidden md:flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Users size={20} className="text-blue-200" />
            <div>
              <div className="text-lg font-bold">{stats.totalTourists}</div>
              <div className="text-xs text-blue-200">Total Tourists</div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Bell size={20} className="text-blue-200" />
            <div>
              <div className="text-lg font-bold">{stats.activeAlerts}</div>
              <div className="text-xs text-blue-200">Active Alerts</div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <MapPin size={20} className="text-blue-200" />
            <div>
              <div className="text-lg font-bold">{stats.highRiskZones}</div>
              <div className="text-xs text-blue-200">Risk Zones</div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Activity size={20} className="text-blue-200" />
            <div>
              <div className="text-lg font-bold">{stats.averageResponseTime}</div>
              <div className="text-xs text-blue-200">Avg Response</div>
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <div className="font-semibold">{currentUser.name}</div>
            <div className="text-xs text-blue-200">{currentUser.badge} • {currentUser.station}</div>
          </div>
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Shield size={20} />
          </div>
        </div>
      </div>

      {/* Status Indicator */}
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-blue-100">System Online</span>
          </div>
          <div className="text-sm text-blue-200">
            Last Updated: {new Date().toLocaleTimeString()}
          </div>
        </div>
        
        <div className="text-sm text-blue-200">
          {currentUser.shift}
        </div>
      </div>
    </header>
  );
};

export default PoliceHeader;