import React from 'react'
import Home from './components/Home';
import Landing from './components/Landing'
import About from './components/About'
import Projects from './components/Projects';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Contact from './components/Contact';


const App = () => {
  return (
  <Router >
    <div className='bg-[#1f242d]'>

    <Landing/>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/about' element={<About/>} ></Route>
      <Route path='/projects' element={<Projects/>}> </Route>
      <Route path='/contact-me' element={<Contact/>} ></Route>
    </Routes>
    
    </div>
  </Router>

    // <div className='bg-[#1f242d]'>
    //   <Landing/>
    //   <Home/>
    //   <About/>
    // </div>
  
  )
}

export default App
