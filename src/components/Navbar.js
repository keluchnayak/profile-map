import React from "react";
import { Link } from "react-router-dom";
import { Button, Form, FormControl, Nav, Navbar } from "react-bootstrap";
import "./Navbar.css";

const NavbarComponent = ({ searchQuery, setSearchQuery }) => {
  return (
    <Navbar expand="lg" className="custom-navbar">
      <div className="container">
        <Navbar.Brand as={Link} to="/">
          Profile Finder
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="me-auto nav-links">
            <Nav.Link as={Link} to="/home">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/admin">
              Admin
            </Nav.Link>
            <Nav.Link href="/in-map">In Map</Nav.Link>
            <Nav.Link as={Link} to="/help">
              Help
            </Nav.Link>
          </Nav>
          <Form className="d-flex search-form">
            <FormControl
              type="text"
              placeholder="Search Profiles"
              className="me-2"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button
              variant="outline-light"
              type="submit"
              onClick={(e) => e.preventDefault()}
            >
              Search
            </Button>
          </Form>
        </Navbar.Collapse>
      </div>
    </Navbar>
  );
};

export default NavbarComponent;
