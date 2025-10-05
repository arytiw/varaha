// Police Dashboard Mock Data
// Generated from scoping requirements

export const SafetyStatus = {
  SAFE: 'safe',
  MODERATE: 'moderate', 
  HIGH_RISK: 'high_risk',
  EMERGENCY: 'emergency'
};

export const AlertType = {
  SOS: 'sos',
  ZONE_VIOLATION: 'zone_violation',
  DEVICE_OFFLINE: 'device_offline',
  LOW_BATTERY: 'low_battery',
  GEOFENCE_EXIT: 'geofence_exit'
};

export const FilterType = {
  ALL: 'all',
  SAFE: 'safe',
  MODERATE: 'moderate',
  HIGH_RISK: 'high_risk',
  ALERTS_ONLY: 'alerts_only'
};

export const formatSafetyScore = (score) => {
  if (score >= 80) return 'Safe';
  if (score >= 50) return 'Moderate Risk';
  return 'High Risk';
};

export const formatAlertTime = (timestamp) => {
  const now = new Date();
  const diff = now.getTime() - timestamp.getTime();
  const minutes = Math.floor(diff / 60000);
  
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return timestamp.toLocaleDateString();
};

export const formatTouristStatus = (status) => {
  switch (status) {
    case SafetyStatus.SAFE: return 'Safe';
    case SafetyStatus.MODERATE: return 'Moderate Risk';
    case SafetyStatus.HIGH_RISK: return 'High Risk';
    case SafetyStatus.EMERGENCY: return 'Emergency';
    default: return 'Unknown';
  }
};

export const mockPoliceStore = {
  activeAlerts: 3,
  totalTourists: 47,
  averageResponseTime: '4.2 minutes',
  highRiskZones: 5
};

export const mockPoliceQuery = {
  tourists: [
    {
      id: 'TID-001',
      name: 'John Doe',
      location: { lat: 28.6139, lng: 77.209 },
      safetyScore: 85,
      status: 'safe',
      lastUpdate: new Date('2024-01-15T10:30:00Z'),
      emergencyContact: '+91-9876543210',
      batteryLevel: 78,
      signalStrength: 'strong'
    },
    {
      id: 'TID-002', 
      name: 'Jane Smith',
      location: { lat: 28.620, lng: 77.215 },
      safetyScore: 45,
      status: 'moderate',
      lastUpdate: new Date('2024-01-15T10:25:00Z'),
      emergencyContact: '+91-9876543211',
      batteryLevel: 23,
      signalStrength: 'weak'
    },
    {
      id: 'TID-003',
      name: 'Alex Kumar', 
      location: { lat: 28.608, lng: 77.200 },
      safetyScore: 25,
      status: 'high_risk',
      lastUpdate: new Date('2024-01-15T10:20:00Z'),
      emergencyContact: '+91-9876543212',
      batteryLevel: 45,
      signalStrength: 'moderate'
    },
    {
      id: 'TID-004',
      name: 'Maria Garcia',
      location: { lat: 28.625, lng: 77.205 },
      safetyScore: 92,
      status: 'safe',
      lastUpdate: new Date('2024-01-15T10:35:00Z'),
      emergencyContact: '+91-9876543213',
      batteryLevel: 89,
      signalStrength: 'strong'
    },
    {
      id: 'TID-005',
      name: 'David Wilson',
      location: { lat: 28.615, lng: 77.225 },
      safetyScore: 15,
      status: 'emergency',
      lastUpdate: new Date('2024-01-15T10:10:00Z'),
      emergencyContact: '+91-9876543214',
      batteryLevel: 12,
      signalStrength: 'weak'
    }
  ],
  alerts: [
    {
      id: 'ALT-001',
      touristId: 'TID-002',
      touristName: 'Jane Smith',
      type: 'zone_violation',
      message: 'Entered restricted zone near Red Fort',
      timestamp: new Date('2024-01-15T10:15:00Z'),
      severity: 'medium',
      acknowledged: false,
      location: { lat: 28.620, lng: 77.215 }
    },
    {
      id: 'ALT-002',
      touristId: 'TID-003', 
      touristName: 'Alex Kumar',
      type: 'sos',
      message: 'SOS signal triggered - Emergency assistance required',
      timestamp: new Date('2024-01-15T10:00:00Z'),
      severity: 'high',
      acknowledged: true,
      location: { lat: 28.608, lng: 77.200 }
    },
    {
      id: 'ALT-003',
      touristId: 'TID-005',
      touristName: 'David Wilson',
      type: 'low_battery',
      message: 'Device battery critically low - Contact may be lost soon',
      timestamp: new Date('2024-01-15T09:45:00Z'),
      severity: 'critical',
      acknowledged: false,
      location: { lat: 28.615, lng: 77.225 }
    }
  ],
  highRiskZones: [
    {
      id: 'HRZ-001',
      name: 'Construction Zone - Connaught Place',
      coordinates: [
        [28.630, 77.220],
        [28.635, 77.225], 
        [28.632, 77.228],
        [28.628, 77.223]
      ],
      riskLevel: 'high',
      reason: 'Active construction work'
    },
    {
      id: 'HRZ-002',
      name: 'Restricted Area - Red Fort',
      coordinates: [
        [28.656, 77.241],
        [28.658, 77.243],
        [28.655, 77.245],
        [28.653, 77.242]
      ],
      riskLevel: 'critical',
      reason: 'Security restricted zone'
    }
  ]
};

export const mockPoliceRootProps = {
  currentUser: {
    id: 'POL-001',
    name: 'Officer Rajesh Kumar',
    badge: 'DCP-001',
    station: 'Central Delhi Police Station',
    shift: 'Day Shift (8 AM - 8 PM)'
  }
};