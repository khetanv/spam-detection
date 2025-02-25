import PropTypes from "prop-types";  // Import PropTypes

function Input({ placeholder, value, onChange }) {
    return (
        <div className="input-container">
            <textarea  
                type="text" 
                className="spamText" 
                name="spamText" 
                placeholder={placeholder}
                value={value} 
                onChange={onChange}  // Ensure this is a function
            >
            </textarea>
        </div>
    );
}
Input.propTypes = {
    placeholder: PropTypes.string,  // Ensures placeholder is a string
    value: PropTypes.string,        // Ensures value is a string
    onChange: PropTypes.func        // Ensures onChange is a function
};

// Define default props (optional)
Input.defaultProps = {
    placeholder: "Enter text...",  // Default placeholder
    value: "",  // Default empty value
    onChange: () => {} // Default to empty function to prevent errors
};

export default Input;
