// App.js
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import ReactGA from "react-ga4";
import Navbar from "./components/Navbar";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ConsultancyPage from "./pages/ConsultancyPage";
import ScannerPage from "./pages/ScannerPage";
import DicomPage from "./pages/DicomPage";
import Homedicom from "./pages/Homedicom";
import Homecons from "./pages/Homecons";
import Homescanner from "./pages/Homescanner";
import GeminiChatbot from "./GeminiChatbot";

// import SignInPage from "./pages/SignInPage";
// import LoginPage from "./pages/LoginPage";

// This component tracks page views when route changes
function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    if (!import.meta.env.DEV) {
      ReactGA.send({ hitType: "pageview", page: location.pathname });
    }
  }, [location]);

  return null; // This component doesn't render anything visible
}

function App() {
  return (
    <Router>
      {/* Tracker should be inside Router so it can access location */}
      <AnalyticsTracker />

      <Navbar />
      <div className="App min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/consultancy" element={<ConsultancyPage />} />
          <Route path="/scanner" element={<ScannerPage />} />
          <Route path="/dicom" element={<DicomPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/homedicom" element={<Homedicom />} />
          <Route path="/homecons" element={<Homecons />} />
          <Route path="/homescanner" element={<Homescanner />} />
        </Routes>
        <GeminiChatbot />
      </div>
    </Router>
  );
}

export default App;
