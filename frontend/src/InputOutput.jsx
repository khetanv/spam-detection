import { useState } from "react";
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

function InputOutput() {
    const [activeInput, setActiveInput] = useState("text"); // "text" or "twitter"
    const [inputValue, setInputValue] = useState(""); // Store input value

    // Handle submit
    const handleSubmit = async (event) => {
        event.preventDefault(); // Prevent default form submission behavior

        // Send data to Flask using axios (or fetch)
        try {
            const response = await axios.post('/submit', { inputValue });
            console.log('Response:', response.data); // Handle the response
        } catch (error) {
            console.error('Error sending data:', error);
        }
    };

    const handleDelete = () => {
        setInputValue(""); // Clear input when delete is pressed
    };


    return (
        <div className="input-output"> {/* Add the class here */}

            <div className="input-container">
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
                <button className="enter-button" type="submit" onClick={handleSubmit}>Enter</button>
            </div>

            
            <Delete onDelete={handleDelete} />

            <div className="switch-buttons">
                <button className="text" onClick={() => setActiveInput("text")}>Text</button>
                <button className="twitter" onClick={() => setActiveInput("twitter")}>Twitter</button>
            </div>

            <div className="output-container">
                <h2>The probability this is spam is 78%</h2>
            </div>
        </div>
    )
  }
  
export default InputOutput;
>>>>>>> dd60e2991464b72f12c916c47c73ac59f00a33a0
