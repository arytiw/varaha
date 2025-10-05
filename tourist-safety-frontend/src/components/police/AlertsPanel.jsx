import React, { useState } from 'react';
import { Bell, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import AlertCard from './AlertCard';

const AlertsPanel = ({ alerts, onAcknowledgeAlert, onRespondToAlert }) => {
  const [filter, setFilter] = useState('all');

  const filteredAlerts = alerts.filter(alert => {
    switch (filter) {
      case 'unacknowledged':
        return !alert.acknowledged;
      case 'acknowledged':
        return alert.acknowledged;
      case 'critical':
        return alert.severity === 'critical';
      case 'high':
        return alert.severity === 'high';
      default:
        return true;
    }
  });

  const getAlertStats = () => {
    const total = alerts.length;
    const unacknowledged = alerts.filter(a => !a.acknowledged).length;
    const critical = alerts.filter(a => a.severity === 'critical').length;
    const high = alerts.filter(a => a.severity === 'high').length;

    return { total, unacknowledged, critical, high };
  };

  const stats = getAlertStats();

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-red-100 rounded-lg">
            <Bell className="text-red-600" size={20} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Live Alerts</h2>
            <p className="text-sm text-gray-600">Real-time safety notifications</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-red-600">{stats.unacknowledged}</div>
          <div className="text-xs text-gray-600">Pending</div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-red-50 border border-red-200 rounded-xl p-3">
          <div className="flex items-center space-x-2">
            <AlertTriangle size={16} className="text-red-500" />
            <span className="text-sm font-medium text-red-800">Critical</span>
          </div>
          <div className="text-xl font-bold text-red-600">{stats.critical}</div>
        </div>
        
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-3">
          <div className="flex items-center space-x-2">
            <Clock size={16} className="text-orange-500" />
            <span className="text-sm font-medium text-orange-800">High Priority</span>
          </div>
          <div className="text-xl font-bold text-orange-600">{stats.high}</div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-1 mb-4 bg-gray-100 rounded-lg p-1">
        {[
          { key: 'all', label: 'All', count: stats.total },
          { key: 'unacknowledged', label: 'Pending', count: stats.unacknowledged },
          { key: 'critical', label: 'Critical', count: stats.critical },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              filter === tab.key
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Alerts List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-8">
            <CheckCircle2 size={48} className="text-green-500 mx-auto mb-3" />
            <h3 className="font-medium text-gray-900 mb-1">No alerts found</h3>
            <p className="text-sm text-gray-600">
              {filter === 'all' 
                ? 'All systems are running smoothly'
                : `No ${filter} alerts at the moment`
              }
            </p>
          </div>
        ) : (
          filteredAlerts
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .map((alert) => (
              <AlertCard
                key={alert.id}
                alert={alert}
                onAcknowledge={onAcknowledgeAlert}
                onRespond={onRespondToAlert}
              />
            ))
        )}
      </div>

      {/* Quick Actions */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <button className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
            Acknowledge All
          </button>
          <button className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
            Export Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlertsPanel;