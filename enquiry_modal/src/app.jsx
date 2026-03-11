import { useState } from 'preact/hooks'
import preactLogo from './assets/preact.svg'
import viteLogo from '/vite.svg'
import './app.css'
import './index.css'

export function App() {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
    <div>
      <h1 className="bg-amber-300">Frequently Asked Questions</h1>
      <div className='faqOuter'>
        
      </div>
    </div>
      <div className='modalOverlay' style={{display: showModal ? 'flex' : 'none'}}></div>
    
      <div className={`modal ${showModal ? 'showModal' : ''}`}><h1>Enquiry Form<span onClick={()=>setShowModal(false)}>&times;</span></h1>
      
      </div>
      <button className='modalBtn'onClick={()=>setShowModal(!showModal)}>Open Modal</button>
    </>
  )
}
