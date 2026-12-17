import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../services/AuthProvider';

const NavbarComp = () => {
  const { isAuthenticated, login, logout } = useAuth();
  let navigate = useNavigate();

  let logoutUser = () => {
    logout();
    navigate("/login");
  }

  return (
    <Navbar bg="primary" data-bs-theme="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">Employee App</Navbar.Brand>
        <Nav className="d-flex align-items-center justify-content-end">
          <Link className="text-decoration-none me-3 text-light" to="/">Home</Link>
          <Link className="text-decoration-none me-3 text-light" to="/viewEmp">View Employee</Link>
          <Link className="text-decoration-none me-3 text-light" to="/register">Register</Link>
          {
            isAuthenticated == true ? (
              <button className='btn btn-danger' onClick={logoutUser}>Logout</button>
            ) : (
              <Link className="text-decoration-none me-3 text-light" to="/login">Login</Link>
            )
          }
        </Nav>
      </Container>
    </Navbar>
  )
}

export default NavbarComp;