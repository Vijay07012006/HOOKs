import { useState } from 'react'
import './App.css'
// import Home from './Pages/Home'
// import Fome from './Pages/Fome'
import UseEffect from './Pages/UseEffect'
import Form from './Pages/Form'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <Home/> */}
     {/* <Fome/> */}
     <Form/>
     {/* <UseEffect/> */}
    </>
  )
}

export default App
