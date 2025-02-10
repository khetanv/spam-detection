//import reactLogo from './assets/react.svg'
import Title from './Title.jsx'
import DarkMode from './darkMode.jsx'
import Footer from './Footer.jsx'
import InputOutput from './InputOutput.jsx'

import './App.css'
import './index.css'

function App() {
  //const [count, setCount] = useState(0)

  return (
    <>
      <DarkMode />
      <Title />
      <InputOutput />
      <Footer />
    </>
  )
}

export default App 
