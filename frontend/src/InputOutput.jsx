import { useState } from "react";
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
