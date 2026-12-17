import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { toast } from 'react-toastify';
import axiosInstance from '../services/axiosInstance';

const Registration = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    password: "",
    confirmPassword: ""
  });

  const navigate = useNavigate();

  // one handler for every input: uses the input's name attribute as the key
  const handleInputchange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    // confirmPassword is only for checking, so it is not sent to the backend
    const { confirmPassword, ...userData } = formData;

    try {
      await axiosInstance.post("/register", userData);
      toast.success("Registered successfully. Please login.");
      navigate("/login");
    } catch (error) {
      console.log(error);
      toast.error("Registration failed");
    }
  };

  return (
    <Container className='mt-5 d-flex flex-column align-items-center justify-content-center'>
      <h1>Register</h1>
      <Form className='w-50' onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="regFirstName">
          <Form.Label>First Name :</Form.Label>
          <Form.Control type="text" placeholder="Enter first name"
            name='firstName'
            value={formData.firstName}
            onChange={handleInputchange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="regLastName">
          <Form.Label>Last Name :</Form.Label>
          <Form.Control type="text" placeholder="Enter last name"
            name='lastName'
            value={formData.lastName}
            onChange={handleInputchange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="regUsername">
          <Form.Label>Username :</Form.Label>
          <Form.Control type="text" placeholder="Enter username"
            name='username'
            value={formData.username}
            onChange={handleInputchange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="regPassword">
          <Form.Label>Password :</Form.Label>
          <Form.Control type="password" placeholder="Enter password"
            name='password'
            value={formData.password}
            onChange={handleInputchange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="regConfirmPassword">
          <Form.Label>Confirm Password :</Form.Label>
          <Form.Control type="password" placeholder="Confirm password"
            name='confirmPassword'
            value={formData.confirmPassword}
            onChange={handleInputchange}
            required
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Register
        </Button>
      </Form>
    </Container>
  )
}

export default Registration