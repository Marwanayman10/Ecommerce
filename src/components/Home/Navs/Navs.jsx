import React from "react";
import "./Navs.css";
import { Navbar, Nav, Container } from "react-bootstrap";
import logo from './../../../assets/logo.png'

const Navs = () => {
  return (
    <Navbar expand="lg" className="">
      <Container>
        <Navbar.Brand href="#home">
            <img src={logo} alt="logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#Explore Food">Explore Food</Nav.Link>
            <Nav.Link href="#contact">Contct me</Nav.Link>
            <Nav.Link href="#faq">Faq</Nav.Link>
            <Nav.Link href="#reserve">Reserve now</Nav.Link>
          </Nav>
          <Nav>
             <Nav.Link id="lastnav" href="#home">19281783</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navs;
