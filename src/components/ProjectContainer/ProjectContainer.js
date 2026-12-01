import GitHubIcon from '@material-ui/icons/GitHub'
import './ProjectContainer.css'

const Arrow = () => (
  <svg
    className='project__arrow'
    width='12'
    height='12'
    viewBox='0 0 12 12'
    aria-hidden='true'
  >
    <path
      d='M3.5 8.5l5-5M4.5 3.5h4v4'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
)

const ProjectContainer = ({ project, index, featured, mirrored, wide }) => {
  const num = String(index + 1).padStart(2, '0')
  const primaryHref = project.livePreview || project.sourceCode

  return (
    <article
      className={[
        'project',
        featured && 'project--featured',
        mirrored && 'project--mirrored',
        wide && 'project--wide',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <a
        href={primaryHref}
        className='project__media'
        target='_blank'
        rel='noreferrer'
        tabIndex='-1'
        aria-hidden='true'
      >
        {project.image && (
          <img
            src={project.image}
            alt=''
            width='1600'
            height='1000'
            loading={featured ? 'eager' : 'lazy'}
          />
        )}
        <span className='project__number'>{num}</span>
      </a>

      <div className='project__body'>
        <h3 className='project__name'>
          {primaryHref ? (
            // stretched link: the whole card opens the live site, else the repo
            <a
              href={primaryHref}
              className='project__card-link'
              target='_blank'
              rel='noreferrer'
            >
              {project.name}
            </a>
          ) : (
            project.name
          )}
        </h3>
        <p className='project__description'>{project.description}</p>

        {project.stack && (
          <ul className='project__stack' aria-label='Built with'>
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        <div className='project__links'>
          {project.livePreview && (
            <a
              href={project.livePreview}
              className='project__link project__link--primary'
              target='_blank'
              rel='noreferrer'
            >
              View live <Arrow />
              <span className='visually-hidden'> ({project.name})</span>
            </a>
          )}
          {project.sourceCode && (
            <a
              href={project.sourceCode}
              className='project__link'
              target='_blank'
              rel='noreferrer'
            >
              <GitHubIcon style={{ fontSize: 15 }} /> Code
              <span className='visually-hidden'> for {project.name}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectContainer
