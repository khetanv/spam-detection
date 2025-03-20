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

import NavBar from './NavBar.jsx';
import DarkMode from './darkMode.jsx';
import InputOutput from './InputOutput.jsx';
import Footer from './Footer.jsx';

function App() {
  return (
    <>
      <NavBar />
      <DarkMode />
      <InputOutput />
      <Footer />
    </>
  );
}

export default App;
