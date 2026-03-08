import { createRoot } from 'react-dom/client'
import reactLogo from './react.svg'
import './index.css'

const root = createRoot(document.getElementById("root"))

root.render(temporaryRender())

function temporaryRender() {
  return (
    <main>
      <img src={reactLogo} className="logo react" alt="React logo" />
      <h1>Fun Facts about React!</h1>
      <ul>
        <li>React was first released in 2013</li>
        <li>React was originally created by Jordan Walker</li>
        <li>React is maintained by META</li>
      </ul>
    </main>
  )
}
