import React, { useEffect, useRef, useState } from "react";
import profiles from "../assets/profiles.json";
import ProfileDetails from "../components/ProfileDetails";
import { Modal, Spinner } from "react-bootstrap";
import "./InteractiveMap.css";

const InteractiveMap = () => {
  const mapRef = useRef(null);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadGoogleMapsScript = () => {
      if (!window.google) {
        const script = document.createElement("script");
        script.src = `https://maps.gomaps.pro/maps/api/js?key=AlzaSyOj1ymomJVIq2Hk7U4wio_swj66FDZ5qKh&libraries=places`;
        script.async = true;
        script.defer = true;
        script.onload = () => {
          initMap();
          setLoading(false);
        };
        document.head.appendChild(script);
      } else {
        initMap();
        setLoading(false);
      }
    };

    const initMap = () => {
      const map = new window.google.maps.Map(mapRef.current, {
        zoom: 5,
        center: { lat: 20.5937, lng: 78.9629 },
      });

      profiles.forEach((profile) => {
        const geocoder = new window.google.maps.Geocoder();
        geocoder.geocode({ address: profile.location }, (results, status) => {
          if (status === "OK") {
            const marker = new window.google.maps.Marker({
              position: results[0].geometry.location,
              map,
              title: profile.name,
            });

            const infoWindow = new window.google.maps.InfoWindow({
              content: `
                <div class="map-popup">
                  <img src="${profile.image}" alt="${profile.name}" class="popup-img"/>
                  <h5>${profile.name}</h5>
                  <p>${profile.location}</p>
                  <button onclick="openProfile('${profile.name}')"
                    class="btn btn-primary btn-sm">View Profile</button>
                </div>
              `,
            });

            marker.addListener("click", () => {
              infoWindow.open(map, marker);
            });
          }
        });
      });
    };

    window.openProfile = (name) => {
      const selected = profiles.find((p) => p.name === name);
      if (selected) {
        setSelectedProfile(selected);
        setShowModal(true);
      }
    };

    loadGoogleMapsScript();
  }, []);

  return (
    <div className="map-container">
      <h2 className="text-center my-3">Interactive Profile Map</h2>

      {loading && (
        <div className="spinner-container text-center my-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading Map...</span>
          </Spinner>
          <p>Loading Map...</p>
        </div>
      )}

      <div ref={mapRef} className="map"></div>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedProfile?.name}'s Profile</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedProfile && <ProfileDetails profile={selectedProfile} />}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default InteractiveMap;
