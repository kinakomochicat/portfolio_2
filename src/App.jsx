import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Header from './components//Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import Top from './pages/Top/Top.jsx'
import Works from './pages/Works/Works.jsx'
import Profile from './pages/Profile/Profile.jsx'
import OtherWorkDetail from './pages/WorkDetail/OtherWorkDetail.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function SmoothScroll({ pathname }) {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    // WORKS一覧は作品リストだけをスクロールするため、通常操作を保つ。
    if (reduceMotion.matches || pathname === '/works') return undefined

    let currentY = window.scrollY
    let targetY = window.scrollY
    let animationFrameId = 0
    let isAnimating = false

    const getMaxScroll = () => Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      0,
    )

    const animate = () => {
      const distance = targetY - currentY
      currentY += distance * 0.09

      if (Math.abs(distance) < 0.5) {
        currentY = targetY
        window.scrollTo(0, currentY)
        isAnimating = false
        animationFrameId = 0
        return
      }

      window.scrollTo(0, currentY)
      animationFrameId = window.requestAnimationFrame(animate)
    }

    const handleWheel = (event) => {
      if (
        event.defaultPrevented
        || event.ctrlKey
        || Math.abs(event.deltaX) > Math.abs(event.deltaY)
        || event.target.closest('.gallery-viewport, .works-list')
      ) {
        return
      }

      event.preventDefault()

      const deltaScale = event.deltaMode === 1
        ? 18
        : event.deltaMode === 2
          ? window.innerHeight
          : 1

      targetY = Math.min(
        Math.max(targetY + event.deltaY * deltaScale * 0.72, 0),
        getMaxScroll(),
      )

      if (!isAnimating) {
        currentY = window.scrollY
        isAnimating = true
        animationFrameId = window.requestAnimationFrame(animate)
      }
    }

    const syncScrollPosition = () => {
      if (isAnimating) return
      currentY = window.scrollY
      targetY = window.scrollY
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('scroll', syncScrollPosition, { passive: true })

    return () => {
      window.cancelAnimationFrame(animationFrameId)
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('scroll', syncScrollPosition)
    }
  }, [pathname])

  return null
}

function App () {
  const { pathname } = useLocation()
  const showFooter = !pathname.startsWith('/works')

  return (
    <div className='screen'>
      <div className='black-flame'>
        <ScrollToTop />
        <SmoothScroll pathname={pathname} />
        <Header />
        <div key={pathname} className='page-transition'>
          <Routes>
            <Route path='/' element={<Top />} />
            <Route path='/works' element={<Works />} />
            <Route path='/works/:slug' element={<OtherWorkDetail />} />
            <Route path='/profile' element={<Profile />} />
          </Routes>
        </div>
        {showFooter && <Footer />}
      </div>
    </div>
    
    
  );
}

export default App;
