import { projects } from '../../portfolio'
import ProjectContainer from '../ProjectContainer/ProjectContainer'
import './Projects.css'

const FEATURED = 1

const Projects = () => {
  if (!projects.length) return null

  return (
    <section
      id='projects'
      data-nav
      className='section projects'
      aria-labelledby='projects-title'
    >
      <h2 id='projects-title' className='section__title'>
        Featured projects
      </h2>
      <div className='projects__grid'>
        {projects.map((project, index) => {
          const featured = index < FEATURED
          const rest = projects.length - FEATURED
          // when the last grid row would hold two cards, let them share it
          const wide =
            !featured && rest % 3 === 2 && index >= projects.length - 2
          return (
            <ProjectContainer
              key={project.name}
              project={project}
              index={index}
              featured={featured}
              mirrored={featured && index % 2 === 1}
              wide={wide}
            />
          )
        })}
      </div>
    </section>
  )
}

export default Projects
