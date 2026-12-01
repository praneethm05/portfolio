import { about, skills, skillIcons } from '../../portfolio'
import profileImg from '../../assets/image.jpg'
import './Hero.css'

const Hero = () => {
  const { name, headline, summary } = about

  return (
    <section className='hero' aria-labelledby='hero-title'>
      <div className='hero__main'>
        <div className='hero__text'>
          <h1 id='hero-title' className='hero__title'>
            {headline.map((line) => (
              <span key={line} className='hero__line'>
                {line}
              </span>
            ))}
          </h1>
          <p className='hero__summary'>{summary}</p>
          <div className='hero__actions'>
            <a href='#projects' className='button button--solid'>
              View projects
            </a>
            <a href='#contact' className='button button--ghost'>
              Get in touch
            </a>
          </div>
        </div>

        <figure className='hero__portrait'>
          <img src={profileImg} alt={name} width='400' height='533' />
        </figure>
      </div>

      <div className='stack' aria-labelledby='stack-title'>
        <h2 id='stack-title' className='section__title'>
          Tech stack
        </h2>
        <ul className='stack__list'>
          {skills.map((skill) => {
            const slug = skillIcons[skill]
            return (
              <li key={skill} className='stack__chip'>
                {slug && (
                  <span className='stack__tile' aria-hidden='true'>
                    <img
                      src={`https://cdn.simpleicons.org/${slug}/ffffff`}
                      alt=''
                      width='14'
                      height='14'
                      loading='lazy'
                    />
                  </span>
                )}
                {skill}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default Hero
