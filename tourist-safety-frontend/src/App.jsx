import React, { useState } from "react";
import LandingPage from "./pages/LandingPage";
import RegistrationPage from "./pages/RegistrationPage";
import TouristDashboard from "./pages/TouristDashboard";
import PoliceDashboard from "./pages/PoliceDashboard";
import TourismDeptDashboard from "./pages/TourismDeptDashboard";

export default function App() {
  const [currentPage, setCurrentPage] = useState("landing");

  const handleNavigation = (page) => {
    setCurrentPage(page);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "landing":
        return <LandingPage onNavigate={handleNavigation} />;
      case "registration":
        return <RegistrationPage onNavigate={handleNavigation} />;
      case "tourist":
        return <TouristDashboard onNavigate={handleNavigation} />;
      case "police":
        return <PoliceDashboard onNavigate={handleNavigation} />;
      case "tourism":
        return <TourismDeptDashboard onNavigate={handleNavigation} />;
      default:
        return <LandingPage onNavigate={handleNavigation} />;
    }
  };

  return <div className="App">{renderCurrentPage()}</div>;
}