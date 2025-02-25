import { useState } from "react";

import Input from './Input.jsx'

function InputOutput() {
    const [activeInput, setActiveInput] = useState("text"); // "text" or "twitter"

    const [userInput, setUserInput] = useState(""); // text input by the user
    const [output, setOutput] = useState(""); // result from the backend


     const handleSubmit = async () => {
        const backendUrl = "https://nice-glacier-4faaaf110eb04d14ac26b47d0a782e61.azurewebsites.net/process"; // Replace with your Flask endpoint

        try {
            // API call to Flask's /process endpoint
            const response = await fetch(backendUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    text: userInput, // Send the user input to the backend
                }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const jsonResponse = await response.json();

            // Assuming the backend sends a probability score (e.g., { probability: "78%" })
            setOutput(jsonResponse); // Store the result in state
        } catch (error) {
            console.error("Error connecting to backend:", error);
            setOutput({ error: "Unable to fetch result from the server" });
        }
    };


    return (
        <div className="input-output"> {/* Add the class here */}

            <div className="input-container">
                {activeInput === "text" ? (
                    <Input
                        placeholder="Type here to check for spam"
                        userInput={userInput}
                        setUserInput={setUserInput}
                    />
                ) : (
                    <Input
                        placeholder="Enter Twitter Link to check for spam"
                         userInput={userInput} // Pass userInput state
                         setUserInput={setUserInput}
                    />
                )}
                <button className="enter-button" type="submit"  onClick={handleSubmit}>Enter</button>
            </div>


            <div className="switch-buttons">
                <button className="text" onClick={() => setActiveInput("text")}>Text</button>
                <button className="twitter" onClick={() => setActiveInput("twitter")}>Twitter</button>
            </div>

            <div className="output-container">
                <h2>
                    The probability this is spam is {output || "N/A"}%
                </h2>
            </div>
        </div>
    )
}

export default InputOutput;
