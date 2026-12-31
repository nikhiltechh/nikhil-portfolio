import React from "react";
import { Navbar, Container, Nav } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";

function Header({ cart }) {

  const cartCount = cart.reduce(
    (total, item) =>
      total + (item.quantity || 1),
    0
  );

  return (
    <Navbar
      bg="dark"
      variant="dark"
      expand="lg"
    >
      <Container>

        <LinkContainer to="/">
          <Navbar.Brand>
            Ecommerce Layout
          </Navbar.Brand>
        </LinkContainer>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">

          <Nav className="me-auto">

            <LinkContainer to="/">
              <Nav.Link>
                Home
              </Nav.Link>
            </LinkContainer>

            <LinkContainer to="/login">
              <Nav.Link>
                Login
              </Nav.Link>
            </LinkContainer>

            <LinkContainer to="/signup">
              <Nav.Link>
                Signup
              </Nav.Link>
            </LinkContainer>

            <LinkContainer to="/cart">
              <Nav.Link>
                Cart ({cartCount})
              </Nav.Link>
            </LinkContainer>

          </Nav>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}

export default Header;