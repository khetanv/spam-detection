import { useState } from "react";
<<<<<<< HEAD
<<<<<<< HEAD
import Input from "./Input.jsx";

function InputOutput() {
  const [activeInput, setActiveInput] = useState("text");

  return (
    <div className="input-output">
      <div className="input-container">
        {activeInput === "text" ? (
          <Input placeholder="Type here to check for spam" />
        ) : (
          <Input placeholder="Enter Twitter Link to check for spam" />
        )}
        
        {/* Container for the Enter button and the GIF */}
        <div className="gif-button-container">
          
          <img
            src="/giphy.gif"  // Ensure giphy.gif is in your public folder
            alt="Hover Animation"
            className="hover-gif"
          />
          <button className="enter-button" type="submit">
            Enter
          </button>
        </div>
      </div>

      <div className="switch-buttons">
        <button className="text" onClick={() => setActiveInput("text")}>
          Text
        </button>
        <button className="twitter" onClick={() => setActiveInput("twitter")}>
          Twitter
        </button>
      </div>

      <div className="output-container">
        <h2>The probability this is spam is 78%</h2>
      </div>
    </div>
  );
}

export default InputOutput;
=======
import axios from 'axios';

import Input from './Input.jsx'
import Delete from './delete.jsx'
=======
import Input from './Input.jsx';
>>>>>>> fe1d849d56e44cedcf6dfaa57f2b6d488fc51a5d

function InputOutput() {
    const [activeInput, setActiveInput] = useState("text");
    const [userInput, setUserInput] = useState("");
    const [output, setOutput] = useState("");

    const handleSubmit = async () => {
        const backendUrl = "http://127.0.0.1:5000/predict";

        try {
            const response = await fetch(backendUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ text: userInput }),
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

    return (
        <div className="input-output">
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
                        userInput={userInput}
                        setUserInput={setUserInput}
                    />
                )}
                <button className="enter-button" type="submit" onClick={handleSubmit}>Predict</button>
            </div>

            <div className="switch-buttons">
                <button className="text" onClick={() => setActiveInput("text")}>Text</button>
                <button className="twitter" onClick={() => setActiveInput("twitter")}>Twitter</button>
            </div>

            <div className="output-container">
                <h2>
                    {output === 1 ? "This message is spam!" : output === 0 ? "This message is not spam" : "Waiting for input..."}
                </h2>
            </div>
        </div>
<<<<<<< HEAD
    )
  }
  
export default InputOutput;
>>>>>>> dd60e2991464b72f12c916c47c73ac59f00a33a0
=======
    );
}

export default InputOutput;
>>>>>>> fe1d849d56e44cedcf6dfaa57f2b6d488fc51a5d
