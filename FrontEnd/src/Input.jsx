import PropTypes from "prop-types";  // Import PropTypes

function Input(props) {

    return (
        <div className="input-container">
                <textarea  
                    type="text" 
                    className="spamText" 
                    name="spamText" 
                    placeholder= {props.placeholder}>
                </textarea>
        </div>
    )
}


Input.propTypes = {
    placeholder: PropTypes.string  // Ensures placeholder is a string
};

// Define default props (optional)
Input.defaultProps = {
    placeholder: "Enter text..."  // Sets a default value if none is provided
};



export default Input;
