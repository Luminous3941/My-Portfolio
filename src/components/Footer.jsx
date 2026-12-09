import React from 'react'

const Footer = () => {
  return (
    <div className='mt-5 flex justify-center items-center bottom-0' >
        <div> 
            <a className='social-link hover:shadow-lg hover:shadow-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d]' href="#"><i class='bx bxl-github'></i></a>
            <a className='social-link hover:shadow-lg hover:shadow-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d]' href="#"><i class='bx bxl-linkedin' ></i></a>
            <a className='social-link hover:shadow-lg hover:shadow-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d] target:placeholder:' href="https://www.x.com/abubakrlawal"><i class='bx bxl-twitter'></i></a>
            <a className='social-link hover:shadow-lg hover:shadow-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d]' href="#"><i class='bx bxl-facebook'></i></a>
            <a className='social-link hover:shadow-lg hover:shadow-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d]' href="#"><i class='bx bxl-instagram-alt' ></i></a>
        </div>
    </div>
  )
}

export default Footer
