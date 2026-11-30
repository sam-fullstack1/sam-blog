import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import { Link, NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'

export default function SiteNav() {
  return (
    <Navbar expand="md" sticky="top" className="site-nav border-bottom">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-semibold">
          <span aria-hidden="true" className="me-2">
            ✍️
          </span>
          Sam&apos;s Doc Review
        </Navbar.Brand>
        <div className="site-nav-actions d-flex align-items-center gap-2 ms-auto order-md-last">
          <ThemeToggle />
          <Navbar.Toggle aria-controls="site-nav-collapse" />
        </div>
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
