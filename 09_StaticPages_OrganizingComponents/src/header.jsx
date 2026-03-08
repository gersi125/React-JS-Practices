import reactLogo from './assets/react.svg'
import './index.css'

export default function Header() {
  return (
    <header className='header'>
      <img src = { reactLogo } className='nav-logo' alt="React-JS Logo"/>
      <nav className='nav-list'>
        <ol className='nav-list'>
          <li className='nav-list-item'>Home</li>
          <li className='nav-list-item'>Contracts</li>
          <li className='nav-list-item'>Pricing</li>
          <li className='nav-list-item'>About Us</li>
        </ol>
      </nav>
    </header>
  )
}
