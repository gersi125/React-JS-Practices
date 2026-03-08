import { createRoot } from 'react-dom/client'
import Header from './header'
import MainBody from './mainBody'
import Footer from './footer'
import './index.css'


createRoot(document.getElementById('root')).render(
  <>
    <Header />
    <div className='div-custom'>
      <MainBody />
      <br/>
      <br/>
      <Footer />
    </div>
  </>
)
