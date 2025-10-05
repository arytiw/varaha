import React, { useState } from 'react'; 
import PoliceHeader from '../components/police/PoliceHeader'; 
import PoliceMap from '../components/police/PoliceMap'; 
import AlertsPanel from '../components/police/AlertsPanel'; 
import FilterControls from '../components/police/FilterControls'; 
import { mockPoliceQuery, mockPoliceStore, mockPoliceRootProps, FilterType } from '../data/policeMockData'; 

const PoliceDashboard = ({ onNavigate }) => { 
  const [selectedFilter, setSelectedFilter] = useState(FilterType.ALL); 
  const [showHeatmap, setShowHeatmap] = useState(false); 
  const [selectedTourist, setSelectedTourist] = useState(null); 
  const [alerts, setAlerts] = useState(mockPoliceQuery.alerts); 

  const handleFilterChange = (filter) => { 
    setSelectedFilter(filter); 
  }; 

  const handleToggleHeatmap = () => { 
    setShowHeatmap(!showHeatmap); 
  }; 

  const handleRefresh = () => { 
    // Simulate data refresh 
    console.log('Refreshing data...'); 
  }; 

  const handleTouristSelect = (tourist) => { 
    setSelectedTourist(tourist); 
  }; 

  const handleAcknowledgeAlert = (alertId) => { 
    setAlerts(prevAlerts => 
      prevAlerts.map(alert => 
        alert.id === alertId ? { ...alert, acknowledged: true } : alert 
      ) 
    ); 
  }; 

  const handleRespondToAlert = (alertId) => { 
    console.log('Responding to alert:', alertId); 
    // Handle response logic 
  }; 

  return ( 
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-gray-50 to-blue-100"> 
      <PoliceHeader currentUser={mockPoliceRootProps.currentUser} stats={mockPoliceStore} /> 
      <div className="p-6"> 
        <div className="grid grid-cols-12 gap-6 h-[calc(100vh-200px)]"> 
          {/* Filter Controls */} 
          <div className="col-span-12 lg:col-span-3 xl:col-span-2"> 
            <FilterControls 
              selectedFilter={selectedFilter} 
              onFilterChange={handleFilterChange} 
              showHeatmap={showHeatmap} 
              onToggleHeatmap={handleToggleHeatmap} 
              onRefresh={handleRefresh} 
            /> 
          </div> 

          {/* Main Map */} 
          <div className="col-span-12 lg:col-span-6 xl:col-span-7"> 
            <PoliceMap 
              tourists={mockPoliceQuery.tourists} 
              highRiskZones={mockPoliceQuery.highRiskZones} 
              selectedFilter={selectedFilter} 
              showHeatmap={showHeatmap} 
              onTouristSelect={handleTouristSelect} 
            /> 
          </div> 

          {/* Alerts Panel */} 
          <div className="col-span-12 lg:col-span-3"> 
            <AlertsPanel 
              alerts={alerts} 
              onAcknowledgeAlert={handleAcknowledgeAlert} 
              onRespondToAlert={handleRespondToAlert} 
            /> 
          </div> 
        </div> 
      </div> 
    </div> 
  ); 
}; 

export default PoliceDashboard;
