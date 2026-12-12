import { Link } from 'react-router-dom'
import Projects from './Projects'

export default function Home() {
  return (
    <>
      <section className="container hero">
        <div>
          <p className="eyebrow">Engineering · Nigeria</p>
          <h1>Abubakr Lawal</h1>
          <p className="hero-role">Power systems &amp; electrical automation</p>
          <p className="intro">I work on solar power distribution and automatic transfer systems, from control panels to field troubleshooting. I also build React applications and I’m training in cloud computing.</p>
          <div className="actions">
            <Link className="button primary" to="/projects">Explore my work</Link>
            <a className="button" href="/resume.pdf" download="Abubakr-Lawal-CV.pdf">Download CV</a>
          </div>
        </div>
        <figure className="portrait">
          <img src="/img/Avatar.jpeg" width="646" height="632" alt="Illustrated portrait of Abubakr Lawal" />
        </figure>
      </section>
      <Projects featured />
    </>
  )
}
