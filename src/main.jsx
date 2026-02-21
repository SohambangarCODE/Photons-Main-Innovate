// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import ReactGA from "react-ga4";
import "./index.css";

// ✅ Initialize Google Analytics (only once)
ReactGA.initialize("G-HSVYL0J0DJ"); // ← Replace with your GA4 Measurement ID
if (!import.meta.env.DEV) {
  ReactGA.send("pageview"); // Send initial pageview only in production
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
