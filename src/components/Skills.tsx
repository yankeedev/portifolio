import { skills, type SkillIcon } from '../data'
import SectionHeading from './SectionHeading'

const iconLabels: Record<SkillIcon, string> = {
  java: 'J',
  react: 'R',
  devops: 'D',
  python: 'P',
}

export default function Skills() {
  return (
    <section className="section section--skills" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="02 / Skills"
          title="The tools I use to build."
          description="A snapshot of the technologies I am developing with every day."
        />

        <div className="skills-grid">
          {skills.map((skill) => (
            <article className="skill-card reveal" key={skill.name}>
              <div className="skill-card-top">
                <span className={`skill-icon skill-icon--${skill.icon}`} aria-hidden="true">
                  {iconLabels[skill.icon]}
                </span>
                <span className="skill-level">{skill.level}</span>
              </div>
              <h3>{skill.name}</h3>
              <p>{skill.description}</p>
              <ul className="tag-list">
                {skill.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
