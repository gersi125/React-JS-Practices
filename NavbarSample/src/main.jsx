
import { createRoot } from 'react-dom/client'
import'./index.css' 
import  { MyAwesomeNavbar } from './index.jsx'
import { GVSample } from './index.jsx'

const root = createRoot(document.getElementById("root"))

root.render(
  <div>
    <MyAwesomeNavbar/>
    <br></br>
    <GVSample/>
  </div>
)

