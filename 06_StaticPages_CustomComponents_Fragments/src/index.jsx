import { createRoot } from 'react-dom/client'
import reactLogo from "./assets/react.svg"
import './index.css'


createRoot(document.getElementById('root')).render(<MyFragmentCompenent />)

// eslint-disable-next-line react-refresh/only-export-components
function MyFragmentCompenent() {
  return (
    <>
      <header>
        <h1>
          <img src={ reactLogo } alt="React-Logo"/>
          Top 5 Reasons to start coding in React
          <img src={ reactLogo } alt="React-Logo"/>
        </h1>
      </header>
      <br/>
      <ol>
        <li>It is a stable javascript framework </li>
        <li>React is declarative </li>
        <li>It receives continuous updates </li>
        <li>It is a good start for front-end programming </li>
      </ol>
      <footer>
        <small>2025 All registered Trademarks. GV-Corp.</small>
      </footer>
    </>
  )
}