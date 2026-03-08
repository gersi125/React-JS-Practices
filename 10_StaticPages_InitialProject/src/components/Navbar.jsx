import ReactLogo from '../assets/react.svg'

export default function Navbar() {
  return (
    <header>
      <nav>
        <img src = {ReactLogo}/>
        <span>React Facts</span>
      </nav>
    </header>
  )
}