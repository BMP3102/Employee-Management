import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import { Button, Container } from 'react-bootstrap';
import { toast } from 'react-toastify';
import axiosInstance from '../services/axiosInstance';

const UpdateEmployee = () => {
    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [department, setDepartment] = useState("");
    const [salary, setSalary] = useState("");

    const navigate = useNavigate();
    const { eid } = useParams();

    useEffect(() => {
        axiosInstance.get(`/getEmp/${eid}`)
            .then(res => {
                const data = res.data;
                setId(data.id);
                setName(data.name);
                setDepartment(data.department);
                setSalary(data.salary);
            })
            .catch(err => {
                console.log(err);
                toast.error("Could not load employee");
            });
    }, [eid]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = {
            id,
            name,
            department,
            salary: Number(salary)
        };

        try {
            await axiosInstance.put("/updateEmp", data);
            toast.success("Employee updated");
            navigate("/viewEmp");
        } catch (error) {
            console.log(error);
            toast.error("Employee not updated");
        }
    };

    return (
        <Container className='mt-5 d-flex flex-column align-items-center justify-content-center'>
            <h1>Update Employee</h1>
            <Form className='w-50' onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="empId">
                    <Form.Label>Employee ID :</Form.Label>
                    <Form.Control type="number" readOnly
                        name='id'
                        value={id}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="empName">
                    <Form.Label>Employee Name :</Form.Label>
                    <Form.Control type="text" placeholder="Enter employee name"
                        name='name'
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="empDepartment">
                    <Form.Label>Employee Department :</Form.Label>
                    <Form.Control type="text" placeholder="Enter employee department"
                        name='department'
                        value={department}
                        onChange={e => setDepartment(e.target.value)}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="empSalary">
                    <Form.Label>Employee Salary :</Form.Label>
                    <Form.Control type="number" placeholder="Enter employee salary"
                        name='salary'
                        value={salary}
                        onChange={e => setSalary(e.target.value)}
                    />
                </Form.Group>

                <Button variant="primary" type="submit">
                    Update
                </Button>
            </Form>
        </Container>
    )
}

export default UpdateEmployee