import { useState } from 'react'
import citas from '../TP1React/citas/citas.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <citas></citas>  
    </>
  )
}

export default App
