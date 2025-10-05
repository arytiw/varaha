import React from 'react';
import { Siren, MapPinned, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { formatAlertTime } from '../../data/policeMockData';

const AlertCard = ({ alert, onAcknowledge, onRespond }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-50 border-red-200 text-red-800';
      case 'high': return 'bg-orange-50 border-orange-200 text-orange-800';
      case 'medium': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'low': return 'bg-green-50 border-green-200 text-green-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
      case 'high':
        return <Siren size={16} className="text-red-500" />;
      case 'medium':
        return <AlertTriangle size={16} className="text-orange-500" />;
      default:
        return <AlertTriangle size={16} className="text-yellow-500" />;
    }
  };

  const getAlertTypeLabel = (type) => {
    switch (type) {
      case 'sos': return 'SOS Emergency';
      case 'zone_violation': return 'Zone Violation';
      case 'device_offline': return 'Device Offline';
      case 'low_battery': return 'Low Battery';
      case 'geofence_exit': return 'Geofence Exit';
      default: return 'Alert';
    }
  };

  return (
    <div className={`p-4 rounded-xl border-2 transition-all duration-200 hover:shadow-md ${getSeverityColor(alert.severity)}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          {getSeverityIcon(alert.severity)}
          <span className="font-semibold text-sm uppercase tracking-wide">
            {getAlertTypeLabel(alert.type)}
          </span>
        </div>
        <div className="flex items-center space-x-1 text-xs">
          <Clock size={12} />
          <span>{formatAlertTime(alert.timestamp)}</span>
        </div>
      </div>

      <div className="mb-3">
        <h3 className="font-bold text-gray-900 mb-1">{alert.touristName}</h3>
        <p className="text-sm text-gray-700 leading-relaxed">{alert.message}</p>
      </div>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-1 text-xs text-gray-600">
          <MapPinned size={12} />
          <span>
            {alert.location.lat.toFixed(4)}, {alert.location.lng.toFixed(4)}
          </span>
        </div>
        
        {alert.acknowledged && (
          <div className="flex items-center space-x-1 text-xs text-green-600">
            <CheckCircle size={12} />
            <span>Acknowledged</span>
          </div>
        )}
      </div>

      <div className="flex space-x-2">
        {!alert.acknowledged ? (
          <>
            <button
              onClick={() => onAcknowledge(alert.id)}
              className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
            >
              Acknowledge
            </button>
            <button
              onClick={() => onRespond(alert.id)}
              className="flex-1 px-3 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
            >
              Respond
            </button>
          </>
        ) : (
          <button
            onClick={() => onRespond(alert.id)}
            className="w-full px-3 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
          >
            View Response
          </button>
        )}
      </div>
    </div>
  );
};

export default AlertCard;