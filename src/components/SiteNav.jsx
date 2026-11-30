import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import { Link, NavLink } from 'react-router-dom'

export default function SiteNav() {
  return (
    <Navbar expand="md" bg="dark" data-bs-theme="dark" sticky="top" className="site-nav">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-semibold">
          <span aria-hidden="true" className="me-2">
            ✍️
          </span>
          Sam&apos;s Doc Review
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="site-nav-collapse" />
        <Navbar.Collapse id="site-nav-collapse">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/" end>
              Posts
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about">
              About
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
