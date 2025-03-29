import { useState } from "react";
import Input from "./Input.jsx";
import Delete from './delete.jsx';

//import SusBox from './Error-Box.jsx';
import info from './assets/info_button.png';

function InputOutput() {
  const [activeInput, setActiveInput] = useState("text");
  const [inputValue, setInputValue] = useState(""); // Store input value
  const [output, setOutput] = useState("");
  const [stats, setStats] = useState(false);

  //const [showInfo, setShowInfo] = useState(false);

  const handleDelete = () => {
    // setInputValue(""); // Clear input when delete is pressed
    console.log("Delete button clicked");  // Debugging
    setInputValue("");  // Clear input
    setOutput("");  // Optional: Clear output
};


  const handleSubmit = async () => {
    //setShowInfo(true); // Show the pop-up when clicking the button

    const backendUrl = "https://nice-glacier-4faaaf110eb04d14ac26b47d0a782e61.azurewebsites.net/predict";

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
              {/* {showInfo && <SusBox onClose={() => setShowInfo(false)} />} */}
            </div>

        </div>

        
        {/* <Delete onDelete={handleDelete} />

        <div className="switch-buttons">
            <button className="text" onClick={() => setActiveInput("text")}>Text</button>
            <button className="twitter" onClick={() => setActiveInput("twitter")}>Twitter</button>
        </div> */}

        <div className="output-container">
            {stats ? (<div className="stats-popup">
                        <h2>
                          Model Stats
                        </h2>
                        <p>
                          Accuracy:
                        </p>
                        <p>
                          Precision:
                        </p>
                        <p>
                          Recall:
                        </p>
                        <p>
                          F1:
                        </p>
                      </div>) : null}
            <img src={info}
                  alt='Info'
                  className='info-button'
                  onMouseOver={() => setStats(true)}
                  onMouseOut={() => setStats(false)}>
            </img>
            <h2>
                {output === 1 ? "This message is spam!" : output === 0 ? "This message is not spam" : "Waiting for input..."}
            </h2>
        </div>
    </div>
);
}


export default InputOutput;
