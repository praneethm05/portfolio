import { useContext, Suspense, lazy } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { ThemeContext } from './contexts/theme'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Waves from './components/Waves/Waves'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import Footer from './components/Footer/Footer'
import './App.css'

const Projects = lazy(() => import('./components/Projects/Projects'))
const Experience = lazy(() => import('./components/Experience/Experience'))
const Closing = lazy(() => import('./components/Closing/Closing'))

const App = () => {
  const [{ themeName }] = useContext(ThemeContext)

  return (
    <div id='top' className={`${themeName} app`}>
      <div className='backdrop' aria-hidden='true'>
        <Waves
          lineColor='#111111'
          lightMode
          spacing={18}
          lineWidth={1}
          amplitude={26}
          scale={0.9}
          twist={0.8}
          speed={0.3}
          rotation={-12}
          mouseRadius={220}
          mouseStrength={0.55}
          returnDuration={2}
          clickRipple={false}
          intro={false}
          fade={0.35}
          opacity={0.38}
        />
      </div>
      <a href='#main' className='skip-link'>
        Skip to content
      </a>
      <Header />

      <main id='main'>
        <Hero />
        <Suspense fallback={<div className='loading' />}>
          <Projects />
          <Experience />
          <Closing />
        </Suspense>
      </main>

      <ScrollToTop />
      <Footer />
      <Analytics />
    </div>
  )
}

export default App
