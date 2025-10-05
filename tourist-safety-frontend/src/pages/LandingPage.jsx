import React, { useState } from 'react';
import { Shield, MapPin, AlertTriangle, Users, Globe, ChevronRight, BadgeCheck, Building2 } from 'lucide-react';
import bgVideo from '../assets/bg.mp4';

export default function LandingPage({ onNavigate }) {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  const content = {
    en: {
      title: 'Yatra Doot',
      subtitle: 'Smart Tourist Safety Monitoring System',
      description: 'Stay safe while exploring new destinations with our comprehensive safety monitoring and emergency response system.',
      cta: {
        register: 'Register as Tourist',
        login: 'Tourist Login',
        police: 'Police Dashboard',
        tourism: 'Tourism Dept',
        learn: 'Learn More'
      },
      features: [
        { icon: Shield, title: 'Real-time Safety Monitoring', desc: 'Track your safety score and get instant alerts' },
        { icon: MapPin, title: 'Location Tracking', desc: 'GPS-based location monitoring with geo-fencing' },
        { icon: AlertTriangle, title: 'Emergency Response', desc: 'One-tap SOS with instant emergency contact' },
        { icon: Users, title: 'Community Safety', desc: 'Connect with other tourists and local authorities' }
      ],
      quickLinks: {
        title: 'Quick Access',
        emergency: 'Emergency Contacts',
        alerts: 'High-Risk Area Alerts',
        support: 'Support & FAQ'
      }
    },
    hi: {
      title: 'यात्रा दूत',
      subtitle: 'स्मार्ट पर्यटक सुरक्षा निगरानी प्रणाली',
      description: 'हमारी व्यापक सुरक्षा निगरानी और आपातकालीन प्रतिक्रिया प्रणाली के साथ नए गंतव्यों की खोज करते समय सुरक्षित रहें।',
      cta: {
        register: 'पर्यटक के रूप में पंजीकरण',
        login: 'पर्यटक लॉगिन',
        police: 'पुलिस डैशबोर्ड',
        tourism: 'पर्यटन विभाग',
        learn: 'और जानें'
      },
      features: [
        { icon: Shield, title: 'रियल-टाइम सुरक्षा निगरानी', desc: 'अपना सुरक्षा स्कोर ट्रैक करें और तत्काल अलर्ट प्राप्त करें' },
        { icon: MapPin, title: 'स्थान ट्रैकिंग', desc: 'जियो-फेंसिंग के साथ GPS-आधारित स्थान निगरानी' },
        { icon: AlertTriangle, title: 'आपातकालीन प्रतिक्रिया', desc: 'तत्काल आपातकालीन संपर्क के साथ वन-टैप SOS' },
        { icon: Users, title: 'सामुदायिक सुरक्षा', desc: 'अन्य पर्यटकों और स्थानीय अधिकारियों से जुड़ें' }
      ],
      quickLinks: {
        title: 'त्वरित पहुंच',
        emergency: 'आपातकालीन संपर्क',
        alerts: 'उच्च जोखिम क्षेत्र अलर्ट',
        support: 'सहायता और FAQ'
      }
    }
  };

  const currentContent = content[language];

  return (
    <div className="relative min-h-screen">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 z-0 object-cover w-full h-full"
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* Overlay (non-interactive) */}
      <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none"></div>

      {/* Page Content */}
      <div className="relative">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Shield className="text-indigo-600" size={32} />
                <h1 className="text-2xl font-bold text-gray-900">
                  {currentContent.title}
                </h1>
              </div>
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-2 px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-lg transition-all duration-200"
              >
                <Globe size={18} />
                <span className="font-medium">{language === 'en' ? 'हिं' : 'EN'}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              {currentContent.subtitle}
            </h2>
            <p className="text-xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
              {currentContent.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button
                onClick={() => onNavigate('registration')}
                className="px-8 py-4 bg-pink-600 hover:bg-pink-700 text-white rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold text-lg"
              >
                {currentContent.cta.register}
              </button>
              <button
                onClick={() => onNavigate('tourist')}
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold text-lg"
              >
                {currentContent.cta.login}
              </button>
              <button className="px-8 py-4 bg-white text-gray-700 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold text-lg border border-gray-200">
                {currentContent.cta.learn}
              </button>
            </div>

            {/* Authority Access Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button
                onClick={() => onNavigate('police')}
                className="flex items-center justify-center space-x-3 px-8 py-4 bg-blue-800 hover:bg-blue-900 text-white rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold text-lg"
              >
                <BadgeCheck size={24} />
                <span>{currentContent.cta.police}</span>
              </button>
              <button
                onClick={() => onNavigate('tourism')}
                className="flex items-center justify-center space-x-3 px-8 py-4 bg-green-700 hover:bg-green-800 text-white rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold text-lg"
              >
                <Building2 size={24} />
                <span>{currentContent.cta.tourism}</span>
              </button>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {currentContent.features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    <div className="bg-indigo-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4 mx-auto">
                      <Icon className="text-white" size={24} />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-700 text-sm">{feature.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Quick Links */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{currentContent.quickLinks.title}</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <button className="flex items-center justify-between p-4 bg-red-50 hover:bg-red-100 rounded-xl transition-colors group">
                  <span className="font-medium text-red-700">{currentContent.quickLinks.emergency}</span>
                  <ChevronRight className="text-red-500 group-hover:translate-x-1 transition-transform" size={20} />
                </button>
                <button className="flex items-center justify-between p-4 bg-orange-50 hover:bg-orange-100 rounded-xl transition-colors group">
                  <span className="font-medium text-orange-700">{currentContent.quickLinks.alerts}</span>
                  <ChevronRight className="text-orange-500 group-hover:translate-x-1 transition-transform" size={20} />
                </button>
                <button className="flex items-center justify-between p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors group">
                  <span className="font-medium text-blue-700">{currentContent.quickLinks.support}</span>
                  <ChevronRight className="text-blue-500 group-hover:translate-x-1 transition-transform" size={20} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900/90 text-white py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Shield className="text-indigo-400" size={32} />
              <h3 className="text-2xl font-bold">{currentContent.title}</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Contact Info</h4>
                <p>Emergency: 112</p>
                <p>Support: +91-1234567890</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Quick Links</h4>
                <p>Privacy Policy</p>
                <p>Terms of Service</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Support</h4>
                <p>FAQ</p>
                <p>Help Center</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
