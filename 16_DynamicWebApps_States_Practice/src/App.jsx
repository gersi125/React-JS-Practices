import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [stateCount, setStateCount] = useState(0)

  function handleIncrease() {
    setStateCount (stateCount + 1)
  }
  
  function handleDecrease() {
    setStateCount(stateCount - 1)
  }


  return (
    <>
      <main className="Container">
        <div>
          <a href="https://vite.dev" target="_blank">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>
        <h1>How many times will Bob mention the word "state" in this section?</h1>
        <div className="counter">
          <button className='minus' aria-label="Decrease Count" onClick={handleDecrease}>-</button>
          <h2 className="count">{stateCount}</h2>
          <button className="plus" aria-label="Increase Count" onClick={handleIncrease}>+</button>
        </div>
      </main>
    </>
  )
}

export default App
