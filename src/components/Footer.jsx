const socialClass = 'social-link hover:shadow-lg hover:shadow-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d]'

export default function Footer() {
  return (
    <footer className="mt-5 flex justify-center items-center">
      <a className={socialClass} href="https://github.com/Luminous3941" aria-label="GitHub"><i aria-hidden="true" className="bx bxl-github"></i></a>
      <a className={socialClass} href="https://www.x.com/abubakrlawal" aria-label="X"><i aria-hidden="true" className="bx bxl-twitter"></i></a>
    </footer>
  )
}
