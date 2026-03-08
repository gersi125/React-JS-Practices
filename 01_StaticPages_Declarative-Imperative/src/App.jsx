import './App.css'

function App() {

  const h1 = document.createElement("h1")
  h1.textContent = "This is achieved through imperative coding"
  h1.className = "header"
  document.getElementById("root").appendChild(h1)
}

export default App
