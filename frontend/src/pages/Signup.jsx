import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Signup() {

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleSignup = async (e) => {

        e.preventDefault();

        try {

            await axios.post(
                "https://mern-ese-praactice.onrender.com/api/auth/signup",
                {
                    name,
                    email,
                    password
                }
            );

            alert("Signup Successful");

            navigate("/");

        } catch (error) {

            alert("Signup Failed");
        }
    };

    return (

        <div className="container">

            <form onSubmit={handleSignup} className="form">

                <h2>Signup</h2>

                <input
                    type="text"
                    placeholder="Enter Name"
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Signup</button>

                <p>
                    Already have account?
                    <Link to="/"> Login</Link>
                </p>

            </form>

        </div>
    );
}

export default Signup;