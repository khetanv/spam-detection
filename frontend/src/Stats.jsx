// import { useState } from "react";
// import info from './assets/info_button.png';

// function Stats() {
//     const [stats, setStats] = useState(false);
  
//     // Handle mouse-out without relying on a prop function
//     const handleMouseOut = () => {
//       setStats(false);
//     };
  
//     return (
//       <div>
//         {stats ? (
//           <div className="stats-popup">
//             <h2>Model Stats</h2>
//             <p>Accuracy:</p>
//             <p>Precision:</p>
//             <p>Recall:</p>
//             <p>F1:</p>
//           </div>
//         ) : null}
  
//         <img
//           src={info}
//           alt="Info"
//           className="info-button"
//           onMouseOver={() => setStats(true)}
//           onMouseOut={handleMouseOut} // Use the internal handler
//         />
//       </div>
//     );
//   }
  
//   export default Stats;


import { useState } from "react";
import info from './assets/info_button.png';

function Stats() {
  const [stats, setStats] = useState(false);

  // Toggle the stats visibility on click
  const handleClick = () => {
    setStats((prevStats) => !prevStats);  // Toggle the state between true and false
  };

  return (
    <div>
      {stats && (
        <div className={`stats-popup ${stats ? "expand" : "collapse"}`}>
        <h2>Model Stats</h2>
        <p>Accuracy:</p>
        <p>Precision:</p>
        <p>Recall:</p>
        <p>F1:</p>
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

export default Stats;