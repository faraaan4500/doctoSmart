import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import BootstrapNavbar from 'react-bootstrap/Navbar'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <BootstrapNavbar expand bg="white" className="border-bottom">
      <Container fluid className="px-3" style={{ maxWidth: 1100 }}>
        <BootstrapNavbar.Brand as={Link} to="/" className="fw-bold">
          Patient Records
        </BootstrapNavbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={NavLink} to="/" end>
            Home
          </Nav.Link>
          <Nav.Link as={NavLink} to="/patients">
            Patients
          </Nav.Link>
        </Nav>
      </Container>
    </BootstrapNavbar>
  )
}