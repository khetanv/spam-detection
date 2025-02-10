
function InputOutput() {

    return (
        <div className="input-output"> {/* Add the class here */}
            <div className="input-container">
                <textarea  
                    type="text" 
                    className="spamText" 
                    name="spamText" 
                    placeholder="Type here to check for spam">
                </textarea>
                <button className="enter-button" type="submit">Enter</button>
            </div>

            <div className="output-container">
                <h2>The probability this is spam is 78%</h2>
            </div>
        </div>
    )
  }
  
export default InputOutput;