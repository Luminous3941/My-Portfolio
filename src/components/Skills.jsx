import { motion } from 'framer-motion'
import Footer from './Footer'

const groups = [
  { name: 'Frontend Development', items: ['React', 'React Router', 'Tailwind CSS', 'Framer Motion', 'Git and GitHub'] },
  { name: 'Cloud Computing Fundamentals', items: ['Ubuntu and WSL2', 'Bash scripting', 'IP addressing and CIDR', 'DNS and routing'] },
]

export default function Skills() {
  return (
    <motion.section
      className="min-h-screen px-[6%] lg:px-[10%] pt-28 pb-10 text-white"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-[32px] font-bold mb-8 text-center">My <span className="text-[#0ef]">Skills</span></h1>
      <div className="grid gap-5 sm:grid-cols-2">
        {groups.map(({ name, items }) => (
          <article key={name} className="border border-[#0ef] rounded-3xl p-6 bg-[#20252d]">
            <h2 className="font-semibold text-lg mb-3">{name}</h2>
            <ul className="list-disc pl-5 space-y-2">
              {items.map(item => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <Footer />
    </motion.section>
  )
}
