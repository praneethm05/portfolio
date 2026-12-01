import './Footer.css'

const Footer = () => (
  <footer className='footer'>
    <div className='footer__inner'>
      <p>&copy; {new Date().getFullYear()} Praneeth M</p>
      <a href='#top'>Back to top</a>
    </div>
  </footer>
)

export default Footer
