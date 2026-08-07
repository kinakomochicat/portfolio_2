import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import mamechiyoImg from '../../assets/works/mamechiyo/mamechiyo-top.webp'
import pcn2024Img from '../../assets/works/pcn2024/pcn2024-top.webp'
import pcn2025Img from '../../assets/works/pcn2025/pcn2025-top.webp'
import fuurinImg from '../../assets/works/fuurin/fuurin-top.webp'
import hopoImg from '../../assets/works/hopo/hopo-top.webp'
import cookcatImg from '../../assets/works/cookcat/cookcat-top.webp'
import nengajoImg from '../../assets/works/nengajo/nengajo-top.webp'
import webdesignImg from '../../assets/works/webdesign/webdesign-top.webp'
import editorialImg from '../../assets/works/editorial/editorial-top.webp'
import desktopImg from '../../assets/works/desktop/desktop-top.webp'
import licenseImg from '../../assets/works/license/license-top.webp'
import swipeIcon from '../../assets/icon-swipe.webp'
import arrowIcon from '../../assets/icon-arrow.webp'
import './Gallery.css'

const galleryWorks = [
  { id: 1, slug: 'mamechiyo', date: '2024.08', title: '水出しアイスコーヒー\n豆ちよ焙煎所', type: '水出しアイスコーヒー\n豆ちよ焙煎所', image: mamechiyoImg, className: 'gallery-card--wide' },
  { id: 2, slug: 'pcn2024', date: '2024.07', title: 'プチプログラマー体験バナー', type: 'プチプログラマー体験\nバナー', image: pcn2024Img, className: 'gallery-card--square' },
  { id: 3, slug: 'pcn2025', date: '2025.05', title: '神山アイデアファクトリー', type: '神山アイデアファクトリー\nバナー・チラシ', image: pcn2025Img, className: 'gallery-card--tall' },
  { id: 4, slug: 'fuurin', date: '2025.12', title: 'fuurin', type: 'fuurin', image: fuurinImg, className: 'gallery-card--wide' },
  { id: 5, slug: 'hopo', date: '2024.3', title: 'hopo', type: 'hopo', image: hopoImg, className: 'gallery-card--square' },
  { id: 6, slug: 'cookcat', date: '2024.3', title: 'cookcat', type: 'cookcat', image: cookcatImg, className: 'gallery-card--tall' },
  { id: 7, slug: 'nengajo', date: '2026.01', title: '年賀状2026「うまくいく」', type: '年賀状2026「うまくいく」', image: nengajoImg, className: 'gallery-card--square' },
  { id: 8, slug: 'webdesign', date: '2025.9', title: 'Webデザイン授業成果物', type: 'Webデザイン授業成果物', image: webdesignImg, className: 'gallery-card--wide' },
  { id: 9, slug: 'editorial', date: '2025.9', title: 'エディトリアルデザイン授業成果物', type: 'エディトリアルデザイン授業成果物', image: editorialImg, className: 'gallery-card--square' },
  { id: 10, slug: 'desktop', date: '2024.8', title: '壁紙', type: '壁紙', image: desktopImg, className: 'gallery-card--wide' },
  { id: 11, slug: 'license', date: '2024.8', title: 'ウチの猫の免許証', type: 'ウチの猫の免許証', image: licenseImg, className: 'gallery-card--square' },
]

const ENTER_HOLD_DISTANCE = 20
const EXIT_HOLD_TIME = 650

function Gallery() {
  const galleryRef = useRef(null)
  const viewportRef = useRef(null)
  const canvasRef = useRef(null)
  const positionRef = useRef({ x: 0, y: 0 })
  const expansionProgressRef = useRef(0)
  const hasSnappedRef = useRef(false)
  const fullscreenHoldRef = useRef(0)
  const exitReadyAtRef = useRef(0)
  const hasShownMobileGuideRef = useRef(false)

  useEffect(() => {
    const gallery = galleryRef.current
    if (!gallery) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      if (
        entry.isIntersecting
        && window.innerWidth <= 700
        && !hasShownMobileGuideRef.current
      ) {
        hasShownMobileGuideRef.current = true
        gallery.classList.add('gallery--mobile-guide-visible')
      }
    }, { threshold: 0.35 })

    observer.observe(gallery)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const gallery = galleryRef.current
    const main = gallery?.closest('main')

    if (!gallery) return undefined

    let animationFrameId

    const updateGallerySize = () => {
      const viewportWidth = window.innerWidth
      const viewportHeight = window.innerHeight

      if (viewportWidth <= 700) {
        expansionProgressRef.current = 0
        positionRef.current = { x: 0, y: 0 }
        canvasRef.current?.style.removeProperty('transform')
        gallery.classList.remove('gallery--fullscreen', 'gallery--released', 'gallery--show-guide')
        return
      }

      const galleryTop = gallery.getBoundingClientRect().top + window.scrollY
      const mainContentWidth = main?.clientWidth ?? Math.min(viewportWidth * 0.62, 960)
      const startWidth = Math.min(mainContentWidth, viewportWidth)
      const startHeight = Math.max(360, viewportHeight * 0.48)
      // Galleryの中心と画面の中心が重なったところから拡大する。
      const startScroll = galleryTop + startHeight / 2 - viewportHeight / 2
      const endScroll = galleryTop
      const distance = Math.max(endScroll - startScroll, 1)
      const progress = Math.min(
        Math.max((window.scrollY - startScroll) / distance, 0),
        1,
      )
      const currentWidth = startWidth + (viewportWidth - startWidth) * progress
      const currentHeight = startHeight + (viewportHeight - startHeight) * progress

      expansionProgressRef.current = progress
      gallery.style.setProperty('--gallery-width', `${currentWidth}px`)
      gallery.style.setProperty('--gallery-height', `${currentHeight}px`)
      gallery.style.setProperty('--gallery-start-height', `${startHeight}px`)
      gallery.style.setProperty('--gallery-main-width', `${mainContentWidth}px`)
      gallery.classList.toggle('gallery--fullscreen', progress >= 0.999)

      if (progress >= 0.999 && !hasSnappedRef.current) {
        hasSnappedRef.current = true
        fullscreenHoldRef.current = 0
        exitReadyAtRef.current = 0
        gallery.classList.add('gallery--show-guide')
        window.scrollTo({ top: endScroll, behavior: 'auto' })
      } else if (progress < 0.98) {
        hasSnappedRef.current = false
        fullscreenHoldRef.current = 0
        exitReadyAtRef.current = 0
        gallery.classList.remove('gallery--show-guide')
      }

      if (window.scrollY < endScroll - 2) {
        gallery.classList.remove('gallery--released')
      }
    }

    const requestUpdate = () => {
      window.cancelAnimationFrame(animationFrameId)
      animationFrameId = window.requestAnimationFrame(updateGallerySize)
    }

    updateGallerySize()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.cancelAnimationFrame(animationFrameId)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [])

  useEffect(() => {
    const viewport = viewportRef.current
    const canvas = canvasRef.current

    if (!viewport || !canvas) return undefined

    const handleWheel = (event) => {
      if (window.innerWidth <= 700) return

      if (expansionProgressRef.current < 0.999) return

      if (galleryRef.current?.classList.contains('gallery--released')) return

      const isVerticalGesture = Math.abs(event.deltaY) >= Math.abs(event.deltaX)

      if (
        isVerticalGesture
        && event.deltaY > 0
        && fullscreenHoldRef.current < ENTER_HOLD_DISTANCE
      ) {
        event.preventDefault()
        fullscreenHoldRef.current += event.deltaY
        return
      }

      const movableX = Math.max(canvas.scrollWidth - viewport.clientWidth, 0)
      const movableY = Math.max(canvas.scrollHeight - viewport.clientHeight, 0)
      const isAtTop = positionRef.current.y >= -1
      const isAtBottom = positionRef.current.y <= -movableY + 1

      // 上下の端ではホイール操作をページに返す。
      if (isVerticalGesture && isAtBottom && event.deltaY > 0) {
        if (exitReadyAtRef.current === 0) {
          exitReadyAtRef.current = performance.now() + EXIT_HOLD_TIME
        }

        if (performance.now() < exitReadyAtRef.current) {
          event.preventDefault()
          return
        }

        event.preventDefault()
        galleryRef.current?.classList.add('gallery--released')
        window.requestAnimationFrame(() => {
          window.scrollBy({ top: Math.max(event.deltaY, 80), behavior: 'auto' })
        })
        return
      }

      if (!isAtBottom || event.deltaY < 0) {
        exitReadyAtRef.current = 0
      }

      if (isVerticalGesture && isAtTop && event.deltaY < 0) {
        galleryRef.current?.classList.remove('gallery--released')
        return
      }

      event.preventDefault()
      galleryRef.current?.classList.remove('gallery--released')

      const nextX = Math.min(
        Math.max(positionRef.current.x - event.deltaX, -movableX),
        0,
      )
      const nextY = Math.min(
        Math.max(positionRef.current.y - event.deltaY, -movableY),
        0,
      )

      positionRef.current = { x: nextX, y: nextY }
      canvas.style.transform = `translate3d(${nextX}px, ${nextY}px, 0)`
    }

    viewport.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      viewport.removeEventListener('wheel', handleWheel)
    }
  }, [])

  return (
    <section ref={galleryRef} className='gallery'>
      <div className='gallery-caption caption'>
        <div className='stripe-line' aria-hidden='true'></div>
        <div className='caption-text'>
          <h2 className='caption-title'>GALLERY</h2>
          <h3 className='caption-smalltitle'>つくってきたもの</h3>
        </div>
      </div>

      <div
        ref={viewportRef}
        className='gallery-viewport'
      >
        <div ref={canvasRef} className='gallery-canvas'>
          {galleryWorks.map((work) => (
            <article
              key={work.id}
              className={`gallery-card ${work.className}`}
            >
              <Link className='gallery-card-link' to={`/works/${work.slug}`}>
                <img src={work.image} alt={work.title.replace('\n', ' ')} />
                <div className='gallery-card-cover'>
                  <p className='gallery-card-date'>{work.date}</p>
                  <div className='gallery-card-name'>
                    <p>{work.type}</p>
                  </div>
                  <img className='gallery-card-arrow' src={arrowIcon} alt='' />
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className='gallery-operation-guide' aria-hidden='true'>
          <div className='gallery-operation-guide-content'>
            <img className='gallery-direction-icon' src={swipeIcon} alt='' />
            <p>上下左右にスワイプして作品を見る</p>
          </div>
        </div>
      </div>

      <div className='gallery-mobile-guide' aria-hidden='true'>
        <img src={swipeIcon} alt='' />
        <p>タップして詳細を開く</p>
        <p>左右にスクロール</p>
      </div>
    </section>
  )
}

export default Gallery
