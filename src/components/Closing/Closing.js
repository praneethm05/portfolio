import EmailIcon from '@material-ui/icons/MailOutline'
import GitHubIcon from '@material-ui/icons/GitHub'
import LinkedInIcon from '@material-ui/icons/LinkedIn'
import { about, contact } from '../../portfolio'
import profileImg from '../../assets/image.jpg'
import './Closing.css'

const Closing = () => (
  <div className='closing'>
    <section
      id='about'
      data-nav
      className='closing__col'
      aria-labelledby='about-title'
    >
      <h2 id='about-title' className='section__title'>
        About
      </h2>
      <div className='closing__about'>
        <img
          src={profileImg}
          alt=''
          className='closing__avatar'
          width='56'
          height='56'
          loading='lazy'
        />
        <p>{about.bio}</p>
      </div>
    </section>

    <section
      id='contact'
      data-nav
      className='closing__col closing__contact'
      aria-labelledby='contact-title'
    >
      <h2 id='contact-title' className='section__title'>
        Contact
      </h2>
      <p className='closing__pitch'>Let’s build something useful.</p>
      <a
        href={`mailto:${contact.email}`}
        className='button button--solid button--wide'
      >
        <EmailIcon style={{ fontSize: 18 }} /> {contact.email}
      </a>
      <div className='closing__socials'>
        <a href={about.social.github} target='_blank' rel='noreferrer'>
          <GitHubIcon style={{ fontSize: 17 }} /> GitHub
        </a>
        <a href={about.social.linkedin} target='_blank' rel='noreferrer'>
          <LinkedInIcon style={{ fontSize: 17 }} /> LinkedIn
        </a>
      </div>
    </section>
  </div>
)

export default Closing
