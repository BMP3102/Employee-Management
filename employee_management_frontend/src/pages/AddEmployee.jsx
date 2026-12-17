import axios from 'axios';
import React, { useState } from 'react'
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Link,useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axiosInstance from '../services/axiosInstance';

const AddEmployee = () => {
    const[formData , setFormData] = useState({
        id:"",
        name:"",
        department:"",
        salary:""
    });

    let navigate = useNavigate();
    let handleSubmit= async e=>{
        e.preventDefault();
        console.log(formData);
        try{
            await axiosInstance.post("http://localhost:3939/addEmployee",formData)
            toast.success("Employee created successfully");
            navigate("/"); 
        }catch(error)
        {
            toast.error("Employee not created");
        }
    }

    let handleInputchange =e=>{
        setFormData({...formData , [e.target.name] : e.target.value});
    }
  return (
     <Container className='mt-5 d-flex flex-column align-items-center justify-content-center'>
        <h1>Add Employee</h1>
        <Form className='w-50' onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Eployee ID : </Form.Label>
        <Form.Control type="number" placeholder="Enter employee id" readOnly
        name='id'
        value={formData.id}
        onChange={handleInputchange}
        />
      </Form.Group>

       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Eployee Name : </Form.Label>
        <Form.Control type="text" placeholder="Enter employee name" 
        name='name'
        value={formData.name}
        onChange={handleInputchange}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Employee Department : </Form.Label>
        <Form.Control type="text" placeholder="enter employee department" 
        name='department'
        value={formData.department}
        onChange={handleInputchange}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Employee Salary : </Form.Label>
        <Form.Control type="number" placeholder="enter employee salary" 
        name='salary'
        value={formData.salary}
        onChange={handleInputchange}
        />
      </Form.Group>
      <Button variant="primary" type="submit">
        Submit
      </Button>
    </Form>

<Link to="/" className="btn btn-secondary mt-3">Back to Home Page</Link>
        </Container>

  )
}

export default AddEmployee