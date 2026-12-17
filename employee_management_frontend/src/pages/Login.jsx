import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../services/AuthProvider';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import axiosInstance from '../services/axiosInstance';

const Login = () => {
    const[username , setUsername] = useState("");
    const[password , setPassword] = useState("");

    const navigate = useNavigate();

    const {login} =useAuth();

   

    const handleSubmit=async e=>{
        e.preventDefault();
         const loginData ={
        username,
        password
    }
        try {
            const res = await axiosInstance.post("http://localhost:3939/login",loginData);
            if(res.status === 200)
            {
                login();
                navigate("/");
            }else{
                alert("Login failed!")
            }
        } catch (error) {
            console.log(error);
        }
    }
  return (
    <Container>
        <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Username </Form.Label>
        <Form.Control type="text" placeholder="Enter username"
        value={username}
        onChange={e=>setUsername(e.target.value)}
        />
       
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="enter Password"
         value={password}
        onChange={e=>setPassword(e.target.value)}
        />
      </Form.Group>
      
      <Button variant="primary" type="submit" value="Login">
        Submit
      </Button>
    </Form>
    </Container>
  )
}

export default Login