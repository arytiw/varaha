import React, { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const MapView = () => {
  // Sample location data
  const locations = [
    { id: 1, name: 'Safe Zone', type: 'safe', lat: 28.6139, lng: 77.209 },
    { id: 2, name: 'High-Risk Area', type: 'risk', lat: 28.616, lng: 77.215 },
    { id: 3, name: 'Tourist Spot', type: 'tourist', lat: 28.618, lng: 77.220 },
    { id: 4, name: 'Safe Zone', type: 'safe', lat: 28.610, lng: 77.200 },
    { id: 5, name: 'High-Risk Area', type: 'risk', lat: 28.612, lng: 77.225 },
  ];

  // Random current location near center
  const currentLocation = {
    lat: 28.6145 + (Math.random() - 0.5) * 0.01,
    lng: 77.210 + (Math.random() - 0.5) * 0.01,
  };

  // Helper function to calculate distance in km
  const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the earth in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(2); // distance in km
  };

  useEffect(() => {
    const map = L.map('tourist-map').setView([28.6139, 77.209], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const markers = [];

    // Draw location markers
    locations.forEach((loc) => {
      let color = 'blue';
      if (loc.type === 'safe') color = 'green';
      if (loc.type === 'risk') color = 'red';
      if (loc.type === 'tourist') color = 'orange';

      const marker = L.circleMarker([loc.lat, loc.lng], {
        radius: 8,
        color: color,
        fillColor: color,
        fillOpacity: 0.6,
      })
        .addTo(map)
        .bindPopup(`<b>${loc.name}</b><br>Type: ${loc.type}`);

      markers.push(marker);

      // Draw line and distance from current location
      const line = L.polyline([[currentLocation.lat, currentLocation.lng], [loc.lat, loc.lng]], {
        color: 'purple',
        dashArray: '5,5',
      }).addTo(map);

      const distance = getDistance(currentLocation.lat, currentLocation.lng, loc.lat, loc.lng);
      line.bindPopup(`Distance to ${loc.name}: ${distance} km`);
    });

    // Current location marker
    const currentMarker = L.marker([currentLocation.lat, currentLocation.lng], {
      icon: L.icon({
        iconUrl: 'https://cdn-icons-png.flaticon.com/512/64/64113.png',
        iconSize: [30, 30],
      }),
    })
      .addTo(map)
      .bindPopup('Your Current Location');

    markers.push(currentMarker);

    // Fit map to show all markers
    const group = L.featureGroup(markers);
    map.fitBounds(group.getBounds().pad(0.2));

    return () => map.remove();
  }, []);

  return (
    <div className="w-full h-96 rounded-2xl overflow-hidden">
      <div id="tourist-map" className="w-full h-full"></div>
    </div>
  );
};

export default MapView;
