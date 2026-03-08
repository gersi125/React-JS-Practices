import { createRoot } from 'react-dom/client'
import reactLogo from './assets/react.svg'
import './index.css'

const root = createRoot(document.getElementById('root'))

root.render(
  <>
    <Header />
    <MainBody />
    <Footer />
  </>
)

// eslint-disable-next-line react-refresh/only-export-components
function Header() {
  return (   
  <>
  <header className='header'>
    <img src= { reactLogo } alt="React-JS Logo"/>
    <nav>
      <ul className='nav-list'>
        <li className='nav-list-item'>Home</li>
        <li className='nav-list-item'>Pricing</li>
        <li className='nav-list-item'>About</li>
        <li className='nav-list-item'>Contract</li>
      </ul>
    </nav>
    </header>
  </>
  )
}


// eslint-disable-next-line react-refresh/only-export-components
function MainBody() {
  return (
    <>
    <div className='div-list'>
      <br/>
      <br/>
      <h2>Main reasons why to code in React</h2>
      <ol className="org-list">
        <li className="org-list-item">React-JS is a javasscript library maintained by META<br/></li>
        <li className="org-list-item">It is a good point to start developing for front-end<br/></li>
        <li className="org-list-item">React-JS is declarative and keeps a lot of fuzziness away<br/></li>
        <li className="org-list-item">React-JS will make your web modern and cool<br/></li>
      </ol>
    </div>
    </>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
function Footer() {
  return(
    <>
    <div className='div-list'>
      <footer>
        <small>2025. GV-Corp. All rights reserved.</small>
      </footer>
      </div>
    </>
  )
}