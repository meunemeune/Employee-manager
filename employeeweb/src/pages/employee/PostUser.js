import "./PostUser.css";
import { Button, Form, FormControl } from "react-bootstrap";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const PostUser = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        department: ""
    })
    
    const HandleInputChange = (event) => {
        const { name, value } = event.target;
        setFormData({
            ...formData,
            [name]: value
        })
        }

    const navigate = useNavigate();
        
    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log(formData);
        try {
            const response = await fetch("http://localhost:8080/api/employee", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });
            const data = await response.json();
            console.log("Employee created:", data);
            navigate("/");
        } catch (error) {
            console.log("Error creating employee:", error.message);
        }
    }
    return (
        <>
        <div className= "center-form">
        <h2>Post Employee</h2>
        
        <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formBasicName">
                <FormControl type="text" name="name" value={formData.name} onChange={HandleInputChange } placeholder="Enter name" >
                </FormControl>
            </Form.Group>

            <Form.Group controlId="formBasicName">
                <FormControl type="email" name="email" value={formData.email} onChange={HandleInputChange } placeholder="Enter email" >
                </FormControl>
            </Form.Group>

            <Form.Group controlId="formBasicName">
                <FormControl type="text" name="phone" value={formData.phone} onChange={HandleInputChange } placeholder="Enter phone" >
                </FormControl>
            </Form.Group>

            <Form.Group controlId="formBasicName">
                <FormControl type="text" name="department" value={formData.department} onChange={HandleInputChange } placeholder="Enter department" >
                </FormControl>
            </Form.Group>

            <Button variant="primary" type="submit" className = "w-100">
                Post Employee
            </Button>
        </Form>

        </div>
        
        </>
    )
}

export default PostUser;