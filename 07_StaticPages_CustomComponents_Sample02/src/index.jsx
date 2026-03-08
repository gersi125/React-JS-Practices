import { createRoot } from 'react-dom/client'
import './index.css'
import reactLogo from './assets/react.svg'

const root = createRoot(document.getElementById('root'))

root.render(
  <>
    <Header />
    <Body />
    <Footer />
  </>
)


// eslint-disable-next-line react-refresh/only-export-components
function Header() {
  return (
    <>
      <h1>
        <img src = { reactLogo } /> This is my Custom header in React <img src = { reactLogo }/>
      </h1>
      <h2>We will discuss main reasons why React is cool</h2>
    </>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
function Body() {
 return(
 <>
    <ol>
      <li>React-JS is a javascript library maintained by META</li>
      <li>React-JS is declarative</li>
      <li>React-JS is a good basis to start front-end programming</li>
    </ol>
    <br/>
  </>
 ) 
}

// eslint-disable-next-line react-refresh/only-export-components
function Footer() {
  return(
    <footer>
      <small>2025 GV-Corp. All Trademarks reserved.</small>
    </footer>
  )
}