import React, { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import DashboardCard from '../components/DashboardCard';
import EmergencyButton from '../components/EmergencyButton';
import ChatBot from '../components/ChatBot';
import MapView from '../components/MapView';
import { 
  Route, 
  MapPin, 
  CreditCard, 
  Shield, 
  Bell, 
  User, 
  Settings,
  AlertTriangle,
  TrendingUp,
  Clock,
  Heart
} from 'lucide-react';

const TouristDashboard = ({ onNavigate }) => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderDashboardContent = () => (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Tourist Dashboard</h2>
        <p className="text-gray-600">Welcome back! Here's your safety overview.</p>
      </div>

      {/* Top Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <DashboardCard
          title="Itinerary"
          icon={Route}
          onClick={() => setActiveSection('itinerary')}
          className="bg-gradient-to-br from-blue-400 to-blue-500"
        >
          <p className="text-blue-100">View your planned route</p>
        </DashboardCard>

        <DashboardCard
          title="Zone"
          icon={MapPin}
          onClick={() => setActiveSection('map')}
          className="bg-gradient-to-br from-cyan-400 to-cyan-500"
        >
          <p className="text-cyan-100">Current safety zone</p>
        </DashboardCard>

        <DashboardCard
          title="Digital Id"
          icon={CreditCard}
          onClick={() => setActiveSection('profile')}
          className="bg-gradient-to-br from-indigo-400 to-indigo-500"
        >
          <p className="text-indigo-100">TID-ABC123XYZ</p>
        </DashboardCard>
      </div>

      {/* Safety Score */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-green-500 p-3 rounded-full">
              <Shield className="text-white" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-green-900">Safety Score: 85%</h3>
              <p className="text-green-700">You're in a safe zone</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-green-600">85</div>
            <div className="text-sm text-green-600 flex items-center">
              <TrendingUp size={16} className="mr-1" />
              +5 from yesterday
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Your Location</h3>
        <MapView />
      </div>

      {/* Quick Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <EmergencyButton type="alert" />
        <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold">
          <Bell size={20} />
          <span>View Alerts</span>
        </button>
      </div>
    </div>
  );

  const renderProfileContent = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile & Digital ID</h2>
      
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center space-x-6 mb-6">
          <img
            src="https://i.pravatar.cc/150?img=1"
            alt="Profile avatar"
            className="w-24 h-24 rounded-full border-4 border-pink-200"
            width="96"
            height="96"
          />
          <div>
            <h3 className="text-2xl font-bold text-gray-900">John Doe</h3>
            <p className="text-gray-600">Tourist ID: TID-ABC123XYZ</p>
            <p className="text-gray-600">Nationality: Indian</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Personal Information</h4>
            <div className="space-y-2 text-sm">
              <p><span className="font-medium">Email:</span> john.doe@email.com</p>
              <p><span className="font-medium">Phone:</span> +91-9876543210</p>
              <p><span className="font-medium">Trip Duration:</span> 20-25 Sept 2024</p>
              <p><span className="font-medium">Destination:</span> Goa, India</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Emergency Contacts</h4>
            <div className="space-y-2 text-sm">
              <p><span className="font-medium">Primary:</span> Jane Doe (+91-9876543211)</p>
              <p><span className="font-medium">Local Police:</span> 100</p>
              <p><span className="font-medium">Tourist Helpline:</span> 1363</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMapContent = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Interactive Map & Zones</h2>
      
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="mb-4 flex flex-wrap gap-2">
          <button className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            Safe Zones
          </button>
          <button className="px-4 py-2 bg-red-100 text-red-800 rounded-full text-sm font-medium">
            High-Risk Areas
          </button>
          <button className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
            Tourist Spots
          </button>
        </div>
        <MapView />
      </div>
    </div>
  );

  const renderAlertsContent = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Alerts & Notifications</h2>
      
      <div className="space-y-4">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="text-red-500 mt-1" size={20} />
            <div>
              <h3 className="font-semibold text-red-900">High-Risk Area Alert</h3>
              <p className="text-red-700 text-sm">You're approaching a high-risk zone. Please stay alert.</p>
              <p className="text-red-600 text-xs mt-1">2 minutes ago</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
          <div className="flex items-start space-x-3">
            <Bell className="text-blue-500 mt-1" size={20} />
            <div>
              <h3 className="font-semibold text-blue-900">Weather Update</h3>
              <p className="text-blue-700 text-sm">Heavy rain expected in your area. Plan accordingly.</p>
              <p className="text-blue-600 text-xs mt-1">1 hour ago</p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
          <div className="flex items-start space-x-3">
            <Shield className="text-green-500 mt-1" size={20} />
            <div>
              <h3 className="font-semibold text-green-900">Safety Check Complete</h3>
              <p className="text-green-700 text-sm">Your daily safety check has been completed successfully.</p>
              <p className="text-green-600 text-xs mt-1">3 hours ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderItineraryContent = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Trip Itinerary</h2>
      
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
            <div className="flex items-center space-x-3">
              <Clock className="text-blue-500" size={20} />
              <div>
                <h3 className="font-semibold text-blue-900">Day 1 - Arrival</h3>
                <p className="text-blue-700 text-sm">Check-in at hotel, explore local markets</p>
              </div>
            </div>
            <span className="text-blue-600 font-medium">Sept 20</span>
          </div>

          <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl">
            <div className="flex items-center space-x-3">
              <MapPin className="text-green-500" size={20} />
              <div>
                <h3 className="font-semibold text-green-900">Day 2 - Beach Day</h3>
                <p className="text-green-700 text-sm">Visit Baga Beach, water sports activities</p>
              </div>
            </div>
            <span className="text-green-600 font-medium">Sept 21</span>
          </div>

          <div className="flex items-center justify-between p-4 bg-purple-50 rounded-xl">
            <div className="flex items-center space-x-3">
              <Heart className="text-purple-500" size={20} />
              <div>
                <h3 className="font-semibold text-purple-900">Day 3 - Cultural Tour</h3>
                <p className="text-purple-700 text-sm">Visit temples, local cuisine experience</p>
              </div>
            </div>
            <span className="text-purple-600 font-medium">Sept 22</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'profile':
        return renderProfileContent();
      case 'map':
        return renderMapContent();
      case 'alerts':
        return renderAlertsContent();
      case 'itinerary':
        return renderItineraryContent();
      case 'settings':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <p className="text-gray-600">Settings panel coming soon...</p>
            </div>
          </div>
        );
      case 'support':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Support & FAQ</h2>
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <p className="text-gray-600">Support section coming soon...</p>
            </div>
          </div>
        );
      case 'reports':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Reports & Analytics</h2>
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <p className="text-gray-600">Analytics dashboard coming soon...</p>
            </div>
          </div>
        );
      default:
        return renderDashboardContent();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>

      <EmergencyButton type="sos" />
      <ChatBot />
    </div>
  );
};

export default TouristDashboard;