import React from "react";
import { Container } from "react-bootstrap";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer bg-dark text-light py-3">
      <Container className="text-center">
        <p className="mb-0">
          &copy; {new Date().getFullYear()} Profile Finder. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
