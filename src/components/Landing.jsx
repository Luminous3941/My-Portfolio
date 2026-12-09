import React from 'react'
import { motion } from 'framer-motion'
import {NavLink} from "react-router-dom"
import './landing.css'

const Landing = () => {
  return (
    <div >
      <header className='fixed top-0 left-0 w-full py-3 px-[10%] flex bg-[#1f242d] opacity-90 justify-between items-center z-50'>
        <div className='text-white text-[25px] font-semibold cursor-default'>
            <motion.p
            initial={{ x: "-100px", opacity: 0,}}
            animate={{ x: 0, opacity: 1,}}      
            transition={{ duration: 2, ease: "easeIn" }} 
            className='no-underline logo' href="#">Portfolio</motion.p>
        </div>
        <motion.div 
        initial={{ y: 0, opacity: 0,}}
        animate={{ y: 0, opacity: 1, }}      
        transition={{ duration: 2, ease: "easeIn" }}
        className='text-[18px] font-medium ml-9 text-white w-1/2 flex justify-between '>
            <NavLink to='/' className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")} href="#">Home</NavLink>
            <NavLink to='/about' className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")} href="#">About</NavLink>
            <a className='nav-link hover:text-[#0ef] active:text-[#0ef] transition ease-in duration-300 ' href="#">Skills</a>
            <NavLink to='/projects' className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")} href="#">Projects</NavLink>
            <NavLink to='/contact-me' className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")} href="#">Contact</NavLink>  
        </motion.div>
      </header>
      
    </div>
  )
}

export default Landing
