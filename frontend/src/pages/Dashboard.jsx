import { useEffect, useState } from "react";
import axios from "axios";

import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";
import SearchFilter from "../components/SearchFilter";
import Recommendation from "../components/Recommendation";
import Chatbot from "../components/Chatbot";

function Dashboard() {

    const [employees, setEmployees] = useState([]);

    const token = localStorage.getItem("token");

    useEffect(() => {

        fetchEmployees();

    }, []);

    const fetchEmployees = async () => {

        try {

            const res = await axios.get(
                "https://mern-ese-praactice.onrender.com/api/employees",
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setEmployees(res.data);

        } catch (error) {

            console.log(error);
        }
    };

    const deleteEmployee = async (id) => {

        try {

            await axios.delete(
                `https://mern-ese-praactice.onrender.com/api/employees/${id}`,
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            fetchEmployees();

        } catch (error) {

            console.log(error);
        }
    };

    const searchEmployee = async (department) => {

        try {

            const res = await axios.get(
                `https://mern-ese-praactice.onrender.com/api/employees/search?department=${department}`,
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setEmployees(res.data);

        } catch (error) {

            console.log(error);
        }
    };

    return (

        <div className="dashboard">

            <h1>AI Employee Performance System</h1>

            <EmployeeForm fetchEmployees={fetchEmployees} />

            <SearchFilter searchEmployee={searchEmployee} />

            <EmployeeList
                employees={employees}
                deleteEmployee={deleteEmployee}
            />

            <Recommendation />

            <Chatbot />

        </div>
    );
}

export default Dashboard;