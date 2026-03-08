import React from 'react'
import reactLogo from './assets/react.svg'
import './App.css'

function App() {
  const [myFavouriteThings, setMyFavouriteThings] = React.useState([])
  const allFavouriteThings =["💦🌹", "😺", "💡🫖", "🔥🧤", "🟤🎁", 
  "🐴", "🍎🥧", "🚪🔔", "🛷🔔", "🥩🍝"]

  const thingsElements = myFavouriteThings.map(thing => <p key={thing}>{thing}</p>)

  function addFavouriteThing() {
    setMyFavouriteThings (prevFavouriteThings => [...prevFavouriteThings, "TDF"])
  }
  return (
    <>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>React JS: Complex State (Arrays)</h1>
      <div className="card">
        <button onClick={addFavouriteThing}>Add Items</button>
      </div>
      <p className="read-the-docs">
        {thingsElements}
      </p>
    </>
  )
}

export default App
