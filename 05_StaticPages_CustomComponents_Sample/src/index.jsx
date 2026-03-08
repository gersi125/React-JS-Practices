import { createRoot } from 'react-dom/client'
import reactLogo  from './assets/react.svg'
import './index.css'


const root = createRoot(document.getElementById('root'))

// eslint-disable-next-line react-refresh/only-export-components
function MyCustomComponent(){
  return (
    <main>
      <h1>
        <img src={reactLogo} alt="React-JS Logo"/> Reasons why everybody should start React</h1>
      <ol>
        <li>It is a modern framework</li>
        <li>Continous Updates from META</li>
        <li>It is easier to code with</li>
        <li>It is programmable with Vanilla JS </li>
        <li>It is a good starting point for front-end programming</li>
      </ol>
    <footer><small>2025 GV inc.</small>
    </footer>
    </main>
  )
}

root.render(<MyCustomComponent />)