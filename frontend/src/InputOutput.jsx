import { useState } from "react";

import Input from './Input.jsx'
import Delete from './delete.jsx'

function InputOutput() {
    const [activeInput, setActiveInput] = useState("text"); // "text" or "twitter"
    const [inputValue, setInputValue] = useState(""); // Store input value
    const [output, setOutput] = useState("");

    // Handle submit
    const handleSubmit = async () => {
        const backendUrl = "http://127.0.0.1:5000/predict";

        try {
            const response = await fetch(backendUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ text: inputValue }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const jsonResponse = await response.json();
            setOutput(jsonResponse);
        } catch (error) {
            console.error("Error connecting to backend:", error);
            setOutput("Error: Unable to fetch result from the server");
        }
    };


    const handleDelete = () => {
        setInputValue(""); // Clear input when delete is pressed
    };


    return (
        <div className="input-output"> {/* Add the class here */}

            <div className="input-container">
                
                <div className="switch-buttons">
                    <button className={`text ${activeInput === "text" ? "pressed" : ""}`}  
                        onClick={() => setActiveInput("text")}>Text
                    </button>
                    <button className={`twitter ${activeInput === "twitter" ? "pressed" : ""}`} 
                        onClick={() => setActiveInput("twitter")}>Twitter
                    </button>
                </div>

                {activeInput === "text" ? (
                    <Input
                        placeholder="Type here to check for spam"
                        value = {inputValue}
                        onChange={(e) => setInputValue(e.target.value)} // Update input value
                    />
                ) : (
                    <Input
                        placeholder="Enter Twitter Link to check for spam"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)} // Update input value
                    />
                )}

                <Delete onDelete={handleDelete} />

                <button className="enter-button" type="submit" onClick={handleSubmit}>Predict</button>

            </div>

            
            {/* <Delete onDelete={handleDelete} />

            <div className="switch-buttons">
                <button className="text" onClick={() => setActiveInput("text")}>Text</button>
                <button className="twitter" onClick={() => setActiveInput("twitter")}>Twitter</button>
            </div> */}

            <div className="output-container">
                <h2>
                    {output === 1 ? "This message is spam!" : output === 0 ? "This message is not spam" : "Waiting for input..."}
                </h2>
            </div>
        </div>
    );
  }
  
export default InputOutput;
