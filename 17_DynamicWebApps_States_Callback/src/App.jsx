import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  /*
    If you would need the old value of the statue, 
    in-order-to help you determine the new value of the state,
    you should pass a callback function to your state setter function.
  */

  /*the function below will add 3 at every click of the mouse */
  function addCount() {
    setCount(prevCount=> prevCount + 1)
    setCount(prevCount=> prevCount + 1)
    setCount(prevCount=> prevCount + 1)
  }

  /*the function below will subtract 1 at every click of the mouse */
  function subtractCount() {
    setCount(count - 1)
    setCount(count - 1)
    setCount(count - 1)
  }
  return (
    <>
      <div className="container">
        <h1>React Practices</h1>
        <h2>How many did Bob mention the word "state"?</h2>
        <h3>{count}</h3>
        <div>
          <td><button onClick={addCount}>+ </button></td>
          <td><button onClick={subtractCount}>-</button></td>
        </div>
      </div>
    </>
  )
}

export default App
