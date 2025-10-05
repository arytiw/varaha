import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Circle, Polygon, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import TouristMarker from './TouristMarker';

const PoliceMap = ({ tourists, highRiskZones, selectedFilter, showHeatmap, onTouristSelect }) => {
  const [selectedTourist, setSelectedTourist] = useState(null);
  const [mapCenter, setMapCenter] = useState([28.6139, 77.209]); // Delhi as default
  const [mapZoom, setMapZoom] = useState(13);

  // Filter tourists based on selected filter
  const filteredTourists = tourists.filter((tourist) => {
    switch (selectedFilter) {
      case 'safe': return tourist.status === 'safe';
      case 'moderate': return tourist.status === 'moderate';
      case 'high_risk': return tourist.status === 'high_risk';
      case 'alerts_only': return tourist.status === 'high_risk' || tourist.status === 'emergency';
      default: return true;
    }
  });

  const handleTouristClick = (tourist) => {
    setSelectedTourist(selectedTourist?.id === tourist.id ? null : tourist);
    if (onTouristSelect) onTouristSelect(tourist);
  };

  // Optionally center map on filtered tourists
  useEffect(() => {
    if (filteredTourists.length === 0) return;
    const lats = filteredTourists.map(t => t.location.lat);
    const lngs = filteredTourists.map(t => t.location.lng);
    const centerLat = (Math.max(...lats) + Math.min(...lats)) / 2;
    const centerLng = (Math.max(...lngs) + Math.min(...lngs)) / 2;
    setMapCenter([centerLat, centerLng]);
  }, [filteredTourists]);

  return (
    <MapContainer center={mapCenter} zoom={mapZoom} style={{ height: '100%', width: '100%' }}>
      {/* OpenStreetMap Tiles */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />

      {/* Tourist Markers */}
      {filteredTourists.map((tourist) => (
        <Marker
          key={tourist.id}
          position={[tourist.location.lat, tourist.location.lng]}
          eventHandlers={{ click: () => handleTouristClick(tourist) }}
          icon={L.divIcon({
            className: 'custom-marker',
            html: `<div class="w-5 h-5 rounded-full ${tourist.status === 'safe' ? 'bg-green-500' : tourist.status === 'moderate' ? 'bg-yellow-500' : 'bg-red-500'} border-2 border-white"></div>`
          })}
        >
          <Popup>
            <div>
              <strong>{tourist.name}</strong><br />
              Status: {tourist.status}
            </div>
          </Popup>
        </Marker>
      ))}

      {/* High-Risk Zones */}
      {highRiskZones.map((zone) => (
        <Polygon
          key={zone.id}
          positions={zone.coordinates}
          pathOptions={{
            color: zone.riskLevel === 'critical' ? 'red' : 'orange',
            fillColor: zone.riskLevel === 'critical' ? 'rgba(220,38,38,0.3)' : 'rgba(239,68,68,0.2)',
            weight: 2,
          }}
        >
          <Popup>{zone.name}</Popup>
        </Polygon>
      ))}

      {/* Optional Heatmap Layer */}
      {showHeatmap && filteredTourists.map((tourist) => (
        <Circle
          key={`heatmap-${tourist.id}`}
          center={[tourist.location.lat, tourist.location.lng]}
          radius={500} // radius in meters
          pathOptions={{ color: 'pink', fillColor: 'pink', fillOpacity: 0.3, stroke: false }}
        />
      ))}
    </MapContainer>
  );
};

export default PoliceMap;
