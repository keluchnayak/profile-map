import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavbarComponent from "./components/Navbar";
import ProfileList from "./components/ProfileList";
import profilesData from "../src/assets/profiles.json";
import AdminPanel from "./components/AdminPanel";
import Footer from "./components/Footer";
import InteractiveMap from "./components/InteractiveMap";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [profiles, setProfiles] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setProfiles(profilesData);
  }, []);

  const filteredProfiles = profiles.filter((profile) =>
    profile.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Router>
      <NavbarComponent
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <div className="container mt-4">
        <Routes>
          <Route
            path="/"
            element={<ProfileList profiles={filteredProfiles} />}
          />
          <Route
            path="/home"
            element={<ProfileList profiles={filteredProfiles} />}
          />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/in-map" element={<InteractiveMap />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
