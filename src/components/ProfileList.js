import React, { useState } from "react";
import { Card, Button, Col, Row, Modal, Spinner } from "react-bootstrap";
import ProfileDetails from "./ProfileDetails";
import "./ProfileList.css";

const ProfileList = ({ profiles }) => {
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [showProfileDetails, setShowProfileDetails] = useState(false);

  const handleProfileClick = (profile) => {
    setSelectedProfile(profile);
    setShowProfileDetails(true);
  };

  const handleProfileClose = () => {
    setShowProfileDetails(false);
  };

  return (
    <div className="container mt-4">
      <Row>
        {profiles.length > 0 ? (
          profiles.map((profile) => (
            <Col key={profile.id} lg={3} md={4} sm={6} xs={12} className="mb-4">
              <Card className="profile-card">
                <div className="profile-img-container">
                  <Card.Img
                    variant="top"
                    src={profile.image}
                    alt={profile.name}
                    className="profile-img"
                  />
                </div>
                <Card.Body>
                  <Card.Title>{profile.name}</Card.Title>
                  <Card.Text>{profile.location}</Card.Text>
                  <Button
                    variant="primary"
                    onClick={() => handleProfileClick(profile)}
                  >
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <div className="text-center">
            <Spinner animation="border" variant="primary" />
            <p>Loading profiles...</p>
          </div>
        )}
      </Row>

      {selectedProfile && (
        <Modal show={showProfileDetails} onHide={handleProfileClose} centered>
          <Modal.Header closeButton>
            <Modal.Title>{selectedProfile.name} - Profile Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <ProfileDetails profile={selectedProfile} />
          </Modal.Body>
        </Modal>
      )}
    </div>
  );
};

export default ProfileList;
