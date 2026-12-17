import React from 'react'
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useAuth } from '../services/AuthProvider';
import './Home.css';

const features = [
  { icon: "👥", title: "View Employees", text: "See everyone in your organization in one clean table." },
  { icon: "➕", title: "Add Employees", text: "Add new team members with their department and salary." },
  { icon: "✏️", title: "Update & Delete", text: "Keep records accurate by editing or removing entries." },
];

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <>
      {/* Hero banner */}
      <div className="home-hero text-center text-white">
        <Container>
          <h1 className="display-4 fw-bold">Welcome to Employee Management App</h1>
          <p className="lead mt-3">
            Manage your team in one place: add, view, update and delete employee records easily.
          </p>

          <div className="mt-4 d-flex gap-3 justify-content-center">
            {isAuthenticated ? (
              <>
                <Button as={Link} to="/viewEmp" variant="light" size="lg">View Employees</Button>
                <Button as={Link} to="/addEmp" variant="outline-light" size="lg">Add Employee</Button>
              </>
            ) : (
              <>
                <Button as={Link} to="/login" variant="light" size="lg">Login</Button>
                <Button as={Link} to="/register" variant="outline-light" size="lg">Register</Button>
              </>
            )}
          </div>
        </Container>
      </div>

      {/* Feature cards */}
      <Container className="my-5">
        <h2 className="text-center mb-4">What you can do</h2>
        <Row className="g-4">
          {features.map((f) => (
            <Col md={4} key={f.title}>
              <Card className="feature-card h-100 text-center shadow-sm border-0">
                <Card.Body className="p-4">
                  <div className="feature-icon">{f.icon}</div>
                  <Card.Title className="mt-3">{f.title}</Card.Title>
                  <Card.Text>{f.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      <footer className="text-center text-muted py-3 border-top">
        © 2026 Employee App
      </footer>
    </>
  )
}

export default Home