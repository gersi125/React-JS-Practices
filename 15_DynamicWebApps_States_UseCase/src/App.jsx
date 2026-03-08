import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [isImportant, setIsImportant] = useState("Yes")
  
  function handleClick() {
    setIsImportant("Definitely")
  }
  
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Is state important to know when programming in React JS?</h1>
      <div className="card">
        <button onClick={handleClick}>{isImportant}</button>
      </div>
    </>
  )
}

export default App
