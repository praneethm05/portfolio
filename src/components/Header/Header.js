import { header } from '../../portfolio'
import Navbar from '../Navbar/Navbar'
import './Header.css'

const Header = () => (
  <header className='header'>
    <div className='header__inner'>
      <a href='#top' className='header__mark' aria-label='Praneeth M, back to top'>
        {header.title}
      </a>
      <Navbar />
    </div>
  </header>
)

export default Header
