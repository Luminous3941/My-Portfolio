import Home from './components/Home';
import Landing from './components/Landing'
import About from './components/About'
import Projects from './components/Projects';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Skills from './components/Skills'
import { MotionConfig } from 'framer-motion'
import Contact from './components/Contact';


const App = () => {
  return (
  <MotionConfig reducedMotion="user">
  <Router>
    <div className='min-h-screen bg-[#1f242d]'>

    <Landing/>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/about' element={<About/>} ></Route>
      <Route path='/skills' element={<Skills/>} />
      <Route path='/projects' element={<Projects/>}> </Route>
      <Route path='/contact-me' element={<Contact/>} ></Route>
    </Routes>

    </div>
  </Router>
  </MotionConfig>

  )
}

export default App
