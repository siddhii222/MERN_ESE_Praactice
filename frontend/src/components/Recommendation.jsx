import { useState } from "react";
import axios from "axios";

function Recommendation() {

    const [data, setData] = useState("");

    const [result, setResult] = useState("");

    const handleAI = async () => {

        try {

            const res = await axios.post(
                "https://mern-ese-praactice.onrender.com/api/ai/recommend",
                {
                    employeeData: {
                        info: data
                    }
                }
            );

            setResult(res.data.reply);

        } catch (error) {

            alert("AI Error");
        }
    };

    return (

        <div className="chatbox">

            <h2>AI Recommendation</h2>

            <textarea
                rows="4"
                placeholder="Enter Employee Details"
                onChange={(e) => setData(e.target.value)}
            />

            <button onClick={handleAI}>
                Generate Recommendation
            </button>

            <p>{result}</p>

        </div>
    );
}

export default Recommendation;