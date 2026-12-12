import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import projects from '../data.json'

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className={`project-art ${project.visual}`} aria-hidden="true"><span>{project.metric}</span></div>
      <div className="project-body">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Technologies and skills">
          {project.tools.map(tool => <li key={tool}>{tool}</li>)}
        </ul>
      </div>
    </article>
  )
}

export default function Projects({ featured = false }) {
  const Heading = featured ? 'h2' : 'h1'
  return (
    <section className={`container ${featured ? 'featured' : 'page'}`} aria-labelledby="projects-title">
      <div className="section-heading">
        <Heading id="projects-title">{featured ? 'Selected work' : 'Projects'}</Heading>
        {featured && <Link className="text-link" to="/projects">All projects</Link>}
      </div>
      <div className="project-grid">
        {(featured ? projects.slice(0, 2) : projects).map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  )
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    visual: PropTypes.string.isRequired,
    metric: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    tools: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
}

Projects.propTypes = { featured: PropTypes.bool }
