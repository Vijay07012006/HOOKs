import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { ThContext } from './Pages/ThemeContext.jsx'
const person = {
  name : "Vijay",
  age : "25",
}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThContext.Provider value={person}>
    <App />
    </ThContext.Provider>
  </StrictMode>,
)
