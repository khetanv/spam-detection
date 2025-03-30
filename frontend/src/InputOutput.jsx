import { useState } from "react";
import Input from "./Input.jsx";
import Delete from './delete.jsx';

import Stats from './Stats.jsx';

import SusBox from './Error-Box.jsx';

function InputOutput() {
  const [activeInput, setActiveInput] = useState("text");
  const [inputValue, setInputValue] = useState(""); // Store input value
  const [model, setModel] = useState("SVM");
  const [output, setOutput] = useState("");
  const [accuracy, setAccuracy] = useState(0);
  const [precision, setPrecision] = useState(0);
  const [recall, setRecall] = useState(0);
  const [f1, setF1] = useState(0);
  const [showInfo, setShowInfo] = useState(false);

  const handleDelete = () => {
    setInputValue(""); // Clear input when delete is pressed
    console.log("Delete button clicked");  // Debugging
    setInputValue("");  // Clear input
    setOutput("");  // Optional: Clear output
};


  const handleSubmit = async () => {
    setShowInfo(true); // Show the pop-up when clicking the button

    const backendUrl = "https://nice-glacier-4faaaf110eb04d14ac26b47d0a782e61.azurewebsites.net/predict";

    try {
      const response = await fetch(backendUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: inputValue,
                               model: model }),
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

  const get_model_stats = async () => {
    const backendUrl = "https://nice-glacier-4faaaf110eb04d14ac26b47d0a782e61.azurewebsites.net/get-stats";

    try {
      const response = await fetch(backendUrl, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json", 
        },
        body: JSON.stringify({model: model})
      });

      if (!response.ok) {
        throw new Error("HTTP error! status: ${response.status");
      }
      const jsonResponse = await response.json();
      setAccuracy(jsonResponse['accuracy']);
      setPrecision(jsonResponse['precision']);
      setRecall(jsonResponse['recall']);
      setF1(jsonResponse['f1']);
    } catch (error) {
      console.error("Error connecting to backend:", error);
    }
  }

  return (
    <div className="input-output"> {/* Add the class here */}

        <div className="input-container">
            
            <div className="switch-buttons">
                <button className={`text ${activeInput === "text" ? "pressed" : ""}`}  
                    onClick={() => setActiveInput("text")}>
                      Text
                </button>
                <button className={`twitter ${activeInput === "twitter" ? "pressed" : ""}`} 
                    onClick={() => setActiveInput("twitter")}>
                      Twitter
                </button>
            </div>

            {activeInput === "text" ? (
                <Input
                    placeholder="Type here to check for spam"
                    userInput={inputValue}  
                    setUserInput={setInputValue} 
                    onChange={(e) => setInputValue(e.target.value)} // Update input value
                />
            ) : (
                <Input
                    placeholder="Enter Twitter Link to check for spam"
                    userInput={inputValue}  
                    setUserInput={setInputValue} 
                    onChange={(e) => setInputValue(e.target.value)} // Update input value
                />
            )}

            <Delete onDelete={handleDelete} />

            <div>
              <button className="enter-button" type="submit" onClick={handleSubmit}>Predict</button>

              {/* Show the Info component when showInfo is true */}
              {showInfo && <SusBox onClose={() => setShowInfo(false)} />}
            </div>

        </div>

  
        <div className="output-container">
            <Stats accuracy={accuracy} precision={precision} recall={recall} f1={f1} />
            <div className="model-switcher">
                <button className={`text ${model === "SVM" ? "pressed" : ""}`} onClick={() => setModel("SVM")}>
                  SVM
                </button>
                <button className={`twitter ${model === "CNN" ? "pressed" : ""}`} onClick={() => setModel("CNN")}> 
                  CNN
                </button>
            </div>
            <h2>
                {output === 1 ? "This message is spam!" : output === 0 ? "This message is not spam" : "Waiting for input..."}
            </h2>
        </div>
    </div>
);
}


export default InputOutput;
