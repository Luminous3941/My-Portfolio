import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

const skills = [
  ['Power & renewables', ['Solar PV', 'Load analysis', 'Power distribution', 'PVsyst']],
  ['Automation & site delivery', ['Automatic transfer switches', 'Electrical troubleshooting', 'Site supervision', 'AutoCAD']],
  ['Software & cloud learning', ['React', 'Tailwind CSS', 'Linux', 'Networking fundamentals']],
]

export default function About({ skillsOnly = false }) {
  const SkillsHeading = skillsOnly ? 'h1' : 'h2'
  return (
    <section className="container page">
      {!skillsOnly && (
        <div className="about-copy">
          <h1>About me</h1>
          <p>I’m Abubakr Lawal, a Telecommunications Engineering graduate with hands-on experience in solar power, electrical installations and automation. At CrimEng, I’ve worked on ATS panels for telecom sites and solar distribution for university buildings.</p>
          <p>I’ve also facilitated solar installation and maintenance training for young people and ATS troubleshooting sessions for field service engineers. Alongside my engineering work, I’m building skills in Linux, networking and cloud computing.</p>
          <Link className="text-link" to="/projects">See my projects</Link>
        </div>
      )}
      <SkillsHeading>Skills</SkillsHeading>
      <div className="skill-grid">
        {skills.map(([title, items]) => (
          <article className="panel" key={title}>
            <h3>{title}</h3>
            <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}

About.propTypes = { skillsOnly: PropTypes.bool }
