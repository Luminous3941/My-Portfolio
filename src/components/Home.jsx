import './landing.css'
import { motion } from 'framer-motion'

const Home = () => {
  const cV=()=>{
    const link=
    document.createElement("a");
    link.href="/resume.pdf";
    link.download="Abubakr-Lawal-CV.pdf";
    link.click();
  }
  return (
    <div>
      <section className=' relative w-full min-h-screen flex flex-col lg:flex-row lg:justify-between items-center justify-center gap-8 px-[6%] lg:px-[10%] pt-28 pb-10 lg:pt-20 lg:pb-0 text-white'>
        <div className='w-full max-w-[600px] lg:min-w-0'>
            <div>
                <motion.h3
                initial={{ y: "-100px", opacity: 0,}}
                animate={{ y: 0, opacity: 1, }}
                transition={{ duration: 2, ease: "easeIn" }}
                className='font-bold text-2xl sm:text-[32px]'>Hello, It&apos;s Me</motion.h3>
                <motion.h1
                initial={{ x: '-100px', opacity: 0,}}
                animate={{ x: 0, opacity: 1, }}
                transition={{ duration: 2, ease: "easeIn" }}
                className='font-bold text-[clamp(2.25rem,5vw,3.5rem)] my-1'>Abubakr Lawal</motion.h1>
                <motion.h3
                initial={{ y: "100px", opacity: 0,}}
                animate={{ y: 0, opacity: 1, }}
                transition={{ duration: 2, ease: "easeIn" }}
                className='font-bold text-2xl sm:text-[32px] mb-7'>And I&apos;m a
                    <span className='text-[#0ef]'> Frontend Developer</span>
                </motion.h3>
                <motion.p
                initial={{ x: "100px", opacity: 0,}}
                animate={{ x: 0, opacity: 1, }}
                transition={{ duration: 2, ease: "easeIn" }}
                className='text-[16px]'>I build interfaces with React and Tailwind CSS. I’m also learning cloud computing through hands-on practice with Linux, networking, and Bash.</motion.p>
            </div>
            <div>
                <motion.div
                initial={{ x: "100px", opacity: 0,}}
                animate={{ x: 0, opacity: 1, }}
                transition={{ duration: 2, ease: "easeIn" }}>
                    <a className='social-link hover:shadow-lg hover:shadow-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d]' href="https://github.com/Luminous3941" aria-label="GitHub"><i className='bx bxl-github' aria-hidden="true"></i></a>
                    <a className='social-link hover:shadow-lg hover:shadow-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d]' href="https://www.x.com/abubakrlawal" aria-label="X"><i className='bx bxl-twitter' aria-hidden="true"></i></a>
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
        <div className='w-full max-w-[18rem] sm:max-w-sm lg:max-w-md lg:basis-[42%] lg:shrink-0'>
            <motion.img
            initial={{ scale: 0, opacity: 0,}}
            animate={{ scale: 1, opacity: 1, }}
            transition={{ duration: 2, ease: "easeIn" }}
            className='rounded-full border border-[#0ef] '
            src="/img/Avatar.jpeg" alt="Illustrated portrait of Abubakr Lawal" width="646" height="632" />
        </div>
      </section>
    </div>
  )
}

export default Home
