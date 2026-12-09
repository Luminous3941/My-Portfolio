import React from 'react'
import './landing.css'
import { motion } from 'framer-motion'

const Home = () => {
  const cV=()=>{
    const link=
    document.createElement("a");
    link.href="/resume.pdf";
    link.download="LawalAbubakr_CV";
    link.click();
  }
  return (
    <div>
      <section className=' relative w-full h-screen flex justify-between items-center px-[10%] pt-20 text-white'>
        <div className='max-w-[600px]'>
            <div>
                <motion.h3 
                initial={{ y: "-100px", opacity: 0,}}
                animate={{ y: 0, opacity: 1, }}      
                transition={{ duration: 2, ease: "easeIn" }}
                className='font-bold text-[32px]'>Hello, It's Me</motion.h3>
                <motion.h1
                initial={{ x: '-100px', opacity: 0,}}
                animate={{ x: 0, opacity: 1, }}      
                transition={{ duration: 2, ease: "easeIn" }}
                className='font-bold text-[56px] my-1'>Abubakr Lawal</motion.h1>
                <motion.h3
                initial={{ y: "100px", opacity: 0,}}
                animate={{ y: 0, opacity: 1, }}      
                transition={{ duration: 2, ease: "easeIn" }}
                className='font-bold text-[32px] mb-7'>And I'm a 
                    <span className='text-[#0ef]'> FrontEnd Developer</span>
                </motion.h3>
                <motion.p
                initial={{ x: "100px", opacity: 0,}}
                animate={{ x: 0, opacity: 1, }}      
                transition={{ duration: 2, ease: "easeIn" }}
                className='text-[16px]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit dolore consequuntur dicta sit eos hic atque laudantium incidunt ad assumenda alias, aut, totam, dolor quasi corrupti! Reprehenderit velit sint minima.</motion.p>
            </div>
            <div>
                <motion.div 
                initial={{ x: "100px", opacity: 0,}}
                animate={{ x: 0, opacity: 1, }}      
                transition={{ duration: 2, ease: "easeIn" }}>
                    <a className='social-link hover:shadow-lg hover:shadow-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d]' href="#"><i class='bx bxl-github'></i></a>
                    <a className='social-link hover:shadow-lg hover:shadow-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d]' href="#"><i class='bx bxl-linkedin' ></i></a>
                    <a className='social-link hover:shadow-lg hover:shadow-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d]' href="#"><i class='bx bxl-twitter'></i></a>
                    <a className='social-link hover:shadow-lg hover:shadow-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d]' href="#"><i class='bx bxl-facebook'></i></a>
                    <a className='social-link hover:shadow-lg hover:shadow-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d]' href="#"><i class='bx bxl-instagram-alt' ></i></a>
                </motion.div>
                <div>
                    <motion.button 
                    initial={{ y: "100px", opacity: 0,}}
                    animate={{ y: 0, opacity: 1, }}      
                    transition={{ duration: 2, ease: "easeIn" }}
                    className='py-3 px-7 bg-[#0ef] rounded-[40px] font-semibold transition ease-in duration-300 shadow-md shadow-[#0ef] text-sm text-[#1f242d] tracking-[1px] no-underline' onClick={cV} >Download CV</motion.button>
                </div>
            </div>
        </div>
        <div className='max-w-md '>
            <motion.img 
            initial={{ scale: 0, opacity: 0,}}
            animate={{ scale: 1, opacity: 1, }}      
            transition={{ duration: 2, ease: "easeIn" }}
            className='rounded-full border border-[#0ef] '
            src="/img/Avatar.jpeg" alt="My-Image" />
        </div>
      </section>
    </div>
  )
}

export default Home
