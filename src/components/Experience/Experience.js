import { useState } from 'react'
import { experience } from '../../portfolio'
import './Experience.css'

const ExperienceNode = ({ item }) => {
  const [open, setOpen] = useState(false)
  const hasDetails = item.details && item.details.length > 0

  return (
    <div className='tl-node'>
      <div className='tl-node__dot' />
      <div className='tl-node__connector' />

      <div className={`tl-card ${hasDetails ? '' : 'tl-card--compact'}`}>
        <button
          type='button'
          className={`tl-card__header ${hasDetails ? 'is-clickable' : ''}`}
          onClick={() => hasDetails && setOpen((o) => !o)}
          aria-expanded={open}
        >
          <div className='tl-card__info'>
            <span className='tl-card__title'>{item.title}</span>
            <span className='tl-card__subtitle'>{item.subtitle}</span>
          </div>
          <div className='tl-card__right'>
            <span className='tl-card__meta'>{item.meta}</span>
            {item.link && (
              <a
                href={item.link}
                target='_blank'
                rel='noreferrer'
                className='tl-card__link'
                onClick={(e) => e.stopPropagation()}
              >
                verify
                <span className='visually-hidden'>
                  {' '}
                  {item.title} certificate
                </span>
              </a>
            )}
            {hasDetails && (
              <svg
                className={`tl-card__chevron ${open ? 'is-open' : ''}`}
                width='12'
                height='12'
                viewBox='0 0 12 12'
                aria-hidden='true'
              >
                <path
                  d='M3 4.5l3 3 3-3'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            )}
          </div>
        </button>

        {hasDetails && (
          <div className={`tl-card__body ${open ? 'is-open' : ''}`}>
            <ul>
              {item.details.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

const Experience = () => (
  <section
    className='section experience'
    id='experience'
    data-nav
    aria-labelledby='experience-title'
  >
    <h2 id='experience-title' className='section__title'>
      Experience
    </h2>
    <div className='timeline'>
      <div className='tl-trunk' />
      {experience.map((group) => (
        <div key={group.category} className='tl-group'>
          <div className='tl-category'>
            <div className='tl-category__dot' />
            <span className='tl-category__label'>{group.category}</span>
          </div>
          <div className='tl-items'>
            {group.items.map((item) => (
              <ExperienceNode key={item.title} item={item} />
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
)

export default Experience
