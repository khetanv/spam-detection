
import { useState } from "react";
import PropTypes from "prop-types"; // Import PropTypes
import info from './assets/info_button.png';

function Stats(props) {
  const [stats, setStats] = useState(false);

  // Toggle the stats visibility on click
  const handleClick = () => {
    setStats((prevStats) => !prevStats);  // Toggle the state between true and false
  };

  const getColor = (value) => {
    if (value <= 30) return "red";
    if (value <= 70) return "orange";
    return "green";
  };

  return (
    <div>
      {stats && (
        <div className={`stats-popup ${stats ? "expand" : "collapse"}`}>
          {/* Accuracy, Precision, Recall will have the same value */}
          <p>Accuracy:  
            <span style={{ color: getColor(props.accuracy), fontWeight: "bold" }}> {props.accuracy}%</span>
          </p>
          <p>Precision:  
            <span style={{ color: getColor(props.precision), fontWeight: "bold" }}> {props.precision}%</span>
          </p>
          <p>Recall:  
            <span style={{ color: getColor(props.recall), fontWeight: "bold" }}> {props.recall}%</span>
          </p>

          {/* F1 Score - Separate value */}
          <p>F1 Score:  
            <span style={{ color: getColor(props.f1), fontWeight: "bold" }}> {props.f1}</span>
          </p>
        
        </div>
    )}


      <img
        src={info}
        alt="Info"
        className="info-button"
        onClick={handleClick}  // Handle click to toggle stats visibility
      />
    </div>
  );
}

// **PropTypes Validation**
// **PropTypes Validation**
Stats.propTypes = {
    accuracy: PropTypes.number.isRequired,
    precision: PropTypes.number.isRequired,
    recall: PropTypes.number.isRequired,
    f1: PropTypes.number.isRequired,
  };
  
  // **Default Props**
Stats.defaultProps = {
    accuracy: 50,
    precision: 50,
    recall: 50,
    f1: 60, // F1 gets a different default
};
  

export default Stats;
