import { useState } from "react";
import axios from "axios";

function EmployeeForm({ fetchEmployees }) {

    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        department: "",
        skills: "",
        performanceScore: "",
        experience: ""
    });

    const handleChange = (e) => {

        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

await axios.post(
    "https://mern-ese-praactice.onrender.com/api/employees",
    {
        name: employee.name,
        email: employee.email,
        department: employee.department,
        skills: employee.skills.split(","),
        performanceScore: Number(employee.performanceScore),
        experience: Number(employee.experience)
    },
    {
        headers: {
            Authorization: token
        }
    }
);

            alert("Employee Added");

            fetchEmployees();

        } catch (error) {

            alert("Error Adding Employee");
        }
    };

    return (

        <form onSubmit={handleSubmit} className="form">

            <h2>Add Employee</h2>

            <input
    name="name"
    required
    placeholder="Employee Name"
    onChange={handleChange}
/>

<input
    name="email"
    type="email"
    required
    placeholder="Employee Email"
    onChange={handleChange}
/>

<input
    name="department"
    required
    placeholder="Department"
    onChange={handleChange}
/>

<input
    name="skills"
    required
    placeholder="Skills (comma separated)"
    onChange={handleChange}
/>

<input
    name="performanceScore"
    type="number"
    required
    placeholder="Performance Score"
    onChange={handleChange}
/>

<input
    name="experience"
    type="number"
    required
    placeholder="Years of Experience"
    onChange={handleChange}
/>

            <button type="submit">Add Employee</button>

        </form>
    );
}

export default EmployeeForm;