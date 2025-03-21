// //import reactLogo from './assets/react.svg'
// import Title from './Title.jsx'
// import DarkMode from './darkMode.jsx'
// import Footer from './Footer.jsx'
// import InputOutput from './InputOutput.jsx'
// import Background from './Background-Ovals.jsx'
// //import Input from './Input.jsx'

// import './App.css'
// import './index.css'

// function App() {
  
//   return (
//     <>
//       <Background />
//       <DarkMode />
//       <Title />
//       <InputOutput />
//       <Footer />
//     </>
//   )
// }

// export default App 

// import NavBar from './NavBar.jsx';
// import DarkMode from './darkMode.jsx';
// import InputOutput from './InputOutput.jsx';
// import Footer from './Footer.jsx';

// function App() {
//   return (
//     <>
//       <NavBar />
//       <DarkMode />
//       <InputOutput />
//       <Footer />
//     </>
//   );
// }

// export default App;
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './NavBar.jsx';
// import Background from './Background-Ovals.jsx'
import DarkMode from './darkMode.jsx';
import InputOutput from './InputOutput.jsx';
import Footer from './Footer.jsx';
import About from './About.jsx';
import Sustainability from './Sustainability.jsx';
import Faq from "./faq.jsx" 

function App() {
  return (
    <Router>
      {/* <Background /> */}
      <NavBar />
      <DarkMode />
      <Routes>
        <Route path="/" element={<InputOutput />} />
        <Route path="/about" element={<About />} />
        <Route path="/" element={<InputOutput />} />
        <Route path="/Sustainability" element={<Sustainability />} />
        <Route path="/" element={<InputOutput />} />
        <Route path="/faq" element={<Faq />} />
        {/* <Route path="/SpamDetection" element={<SpamDetection />} /> */}
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
