import React from 'react';
import { Filter, RotateCcw, Eye, EyeOff } from 'lucide-react';
import { FilterType } from '../../data/policeMockData';

const FilterControls = ({ 
  selectedFilter, 
  onFilterChange, 
  showHeatmap, 
  onToggleHeatmap, 
  onRefresh 
}) => {
  const filterOptions = [
    { value: FilterType.ALL, label: 'All Tourists', count: 47 },
    { value: FilterType.SAFE, label: 'Safe', count: 32 },
    { value: FilterType.MODERATE, label: 'Moderate Risk', count: 12 },
    { value: FilterType.HIGH_RISK, label: 'High Risk', count: 3 },
    { value: FilterType.ALERTS_ONLY, label: 'Alerts Only', count: 3 },
  ];

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-4 border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Filter size={20} className="text-gray-600" />
          <h3 className="font-semibold text-gray-900">Filters</h3>
        </div>
        <button
          onClick={onRefresh}
          className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
          title="Refresh Data"
        >
          <RotateCcw size={16} />
        </button>
      </div>

      {/* Filter Buttons */}
      <div className="space-y-2 mb-4">
        {filterOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onFilterChange(option.value)}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              selectedFilter === option.value
                ? 'bg-blue-500 text-white shadow-md'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span>{option.label}</span>
            <span className={`px-2 py-1 rounded-full text-xs ${
              selectedFilter === option.value
                ? 'bg-white/20 text-white'
                : 'bg-gray-200 text-gray-600'
            }`}>
              {option.count}
            </span>
          </button>
        ))}
      </div>

      {/* Heatmap Toggle */}
      <div className="pt-3 border-t border-gray-200">
        <button
          onClick={onToggleHeatmap}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            showHeatmap
              ? 'bg-purple-500 text-white shadow-md'
              : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
          }`}
        >
          <div className="flex items-center space-x-2">
            {showHeatmap ? <EyeOff size={16} /> : <Eye size={16} />}
            <span>Heatmap</span>
          </div>
          <span className={`px-2 py-1 rounded-full text-xs ${
            showHeatmap
              ? 'bg-white/20 text-white'
              : 'bg-gray-200 text-gray-600'
          }`}>
            {showHeatmap ? 'ON' : 'OFF'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default FilterControls;