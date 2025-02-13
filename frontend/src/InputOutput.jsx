import { useState } from "react";

import Input from './Input.jsx'

function InputOutput() {
    const [activeInput, setActiveInput] = useState("text"); // "text" or "twitter"


    return (
        <div className="input-output"> {/* Add the class here */}

            <div className="input-container">
                {activeInput === "text" ? (
                    <Input
                        placeholder="Type here to check for spam"
                    />
                ) : (
                    <Input
                        placeholder="Enter Twitter Link to check for spam"
                    />
                )}
                <button className="enter-button" type="submit">Enter</button>
            </div>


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

// function InputOutput() {

//     return (
//         <div className="input-output"> {/* Add the class here */}
//             <div className="input-container">
//                 <textarea  
//                     type="text" 
//                     className="spamText" 
//                     name="spamText" 
//                     placeholder="Type here to check for spam">
//                 </textarea>
//                 <button className="enter-button" type="submit">Enter</button>
//             </div>

//             <div className="output-container">
//                 <h2>The probability this is spam is 78%</h2>
//             </div>
//         </div>
//     )
//   }
  
// export default InputOutput;