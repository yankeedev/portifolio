import { projects } from '../data'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section className="section section--projects" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="03 / Projects"
          title="Things I have built."
          description="A few projects that show how I think, learn and ship. Replace these samples with your own work."
        />

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card reveal" key={project.title}>
              <div className="project-visual" aria-hidden="true">
                <span className="project-number">0{index + 1}</span>
                <div className="project-lines">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="project-content">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tag-list">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="project-links">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer">
                      Live demo <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noreferrer">
                      Source code <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
