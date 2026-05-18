import { useState } from "react";
import axios from "axios";

function Chatbot() {

    const [message, setMessage] = useState("");

    const [reply, setReply] = useState("");

    const handleChat = async () => {

        try {

            const res = await axios.post(
                "https://mern-ese-praactice.onrender.com/api/ai/chat",
                {
                    message
                }
            );

            setReply(res.data.reply);

        } catch (error) {

            alert("Chatbot Error");
        }
    };

    return (

        <div className="chatbox">

            <h2>AI Chatbot</h2>

            <textarea
                rows="4"
                placeholder="Ask Anything..."
                onChange={(e) => setMessage(e.target.value)}
            />

            <button onClick={handleChat}>
                Ask AI
            </button>

            <p>{reply}</p>

        </div>
    );
}

export default Chatbot;