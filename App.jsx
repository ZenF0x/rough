import { useState } from 'react'

import { InterestCalc } from './components/interest'
import { Tax } from './components/tax'
import {EBBill} from './components/ebbill'
import Volume from './components/volume'
import './App.css'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import { BrowserRouter ,Link,Route,Routes} from 'react-router-dom'

function App() {

  return (
    <>
    <BrowserRouter>
    <header className='bg-primary text-white p-2'>
      <h1>React Routing Demo</h1>
      <nav className='bg-info p-2 '>
        <Link to="/simplecomp" className='text-white m-2'>Interest</Link>
        <Link to="/volume" className='text-white m-2'>Volume</Link>
        <Link to="/tax" className='text-white m-2'>Tax</Link>
        <Link to="/ebill" className='text-white m-2'>EB Bill</Link>

      </nav>
      <article>
        <center>
        <Routes>
          <Route path='/simplecomp' Component={InterestCalc}/>
          <Route path='/volume' Component={Volume}/>
          <Route path='/tax' Component={Tax}/>
          <Route path='/ebill' Component={EBBill}/>
         </Routes>
         </center>  
      </article>
    </header>
    </BrowserRouter>
      
    </>
  )
}

export default App
