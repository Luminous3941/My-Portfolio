

function Button = (link, name) => {
    
  return(
   <button 
   className='py-3 px-7 bg-[#0ef] rounded-[40px] font-semibold transition ease-in duration-300 shadow-md shadow-[#0ef] text-sm text-[#1f242d] tracking-[1px] no-underline hover:bg-[#1f242d] hover:text-[#0ef] hover:shadow-none hover:border-[#0ef] hover:border ' href={link} value={name}/>
  ) 
}

export default Button;
