import React from 'react';
import { Navbar, Nav } from 'react-bootstrap';
import './Navbar.css';

function AppNavbar() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" fixed="top" className="app-navbar">
      <Navbar.Brand href="#home">AI Project</Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="ml-auto">
          <Nav.Link href="#features">Features</Nav.Link>
          <Nav.Link href="#demo">Demo</Nav.Link>
          <Nav.Link href="#contact">Contact</Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}

export default AppNavbar;
