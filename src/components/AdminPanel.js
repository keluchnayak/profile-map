import React, { useState } from "react";
import { Button, Form, Col, Row } from "react-bootstrap";
import profilesData from "../assets/profiles.json";

const AdminPanel = () => {
  const [profiles, setProfiles] = useState(profilesData);
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    location: "",
    image: "",
    contact: "",
    interests: "",
    bio: "",
    skills: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleAddProfile = (e) => {
    e.preventDefault();
    const newProfile = {
      ...formData,
      id: profiles.length + 1,
    };
    setProfiles([...profiles, newProfile]);
    setFormData({
      id: "",
      name: "",
      location: "",
      image: "",
      contact: "",
      interests: "",
      bio: "",
      skills: "",
    });
  };

  const handleEditProfile = (id) => {
    const profileToEdit = profiles.find((profile) => profile.id === id);
    setFormData(profileToEdit);
  };

  const handleDeleteProfile = (id) => {
    setProfiles(profiles.filter((profile) => profile.id !== id));
  };

  return (
    <div className="container">
      <h2 className="mt-4">Admin Panel</h2>
      <Form onSubmit={handleAddProfile} className="mb-4">
        <Row>
          <Col md={6}>
            <Form.Group controlId="name">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="location">
              <Form.Label>Location</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <Form.Group controlId="image">
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Image URL"
                name="image"
                value={formData.image}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="contact">
              <Form.Label>Contact</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Contact"
                name="contact"
                value={formData.contact}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <Form.Group controlId="interests">
              <Form.Label>Interests</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Interests"
                name="interests"
                value={formData.interests}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="bio">
              <Form.Label>Bio</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Bio"
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <Form.Group controlId="skills">
              <Form.Label>Skills</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Skills"
                name="skills"
                value={formData.skills}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Col>
        </Row>
        <Button variant="primary" type="submit">
          Add Profile
        </Button>
      </Form>

      <h3>Existing Profiles</h3>
      <div className="row">
        {profiles.map((profile) => (
          <div className="col-md-4" key={profile.id}>
            <div className="card mb-3">
              <img
                className="card-img-top"
                src={profile.image}
                alt={profile.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{profile.name}</h5>
                <p className="card-text">{profile.bio}</p>
                <Button
                  variant="warning"
                  onClick={() => handleEditProfile(profile.id)}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  onClick={() => handleDeleteProfile(profile.id)}
                  className="ml-2"
                >
                  Delete
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPanel;
