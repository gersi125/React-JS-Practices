import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [isGoingOut, setIsGoingOut] = useState(false)

  function changeMind() {
    setIsGoingOut(prev => !prev)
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
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
      <div className="card">
        <h1>Do I feel like goint out tonight?</h1>
        <button
          onClick={changeMind}
          aria-label={`Current answer is ${isGoingOut ? "Yes" : "No"}. Click to change it`}>
            {isGoingOut ? "Yes" : "No"}
          </button>
      </div>
    </>
  )
}

export default App
