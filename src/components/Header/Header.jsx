import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import logoImg from '../../assets/logo.webp'
import './Header.css'

const Header = () => {
    const { pathname } = useLocation()
    const navRef = useRef(null)
    const isTopPage = pathname === '/'
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    useEffect(() => {
        setIsMenuOpen(false)
    }, [pathname])

    useEffect(() => {
        const nav = navRef.current
        if (!nav) return

        if (!isTopPage) {
            nav.style.removeProperty('--top-nav-offset')
            return
        }

        let frameId = 0

        const updateNavPosition = () => {
            const header = nav.closest('.header')
            if (!header) return

            if (window.innerWidth <= 800) {
                nav.style.setProperty('--top-nav-offset', '0px')
                return
            }

            const headerTop = header.getBoundingClientRect().top
            const headerPaddingTop = Number.parseFloat(getComputedStyle(header).paddingTop)
            const normalTop = headerTop + headerPaddingTop
            const bottomSpace = window.innerWidth <= 800 ? 30 : 55
            const firstViewTop = window.innerHeight - bottomSpace - nav.offsetHeight
            const initialOffset = Math.max(0, firstViewTop - normalTop)
            const offset = Math.max(0, initialOffset - window.scrollY)

            nav.style.setProperty('--top-nav-offset', `${offset}px`)
        }

        const requestUpdate = () => {
            cancelAnimationFrame(frameId)
            frameId = requestAnimationFrame(updateNavPosition)
        }

        updateNavPosition()
        window.addEventListener('scroll', requestUpdate, { passive: true })
        window.addEventListener('resize', requestUpdate)

        return () => {
            cancelAnimationFrame(frameId)
            window.removeEventListener('scroll', requestUpdate)
            window.removeEventListener('resize', requestUpdate)
            nav.style.removeProperty('--top-nav-offset')
        }
    }, [isTopPage])

    return (
        <header className='header'>
            <NavLink to='/' className='logo-link' aria-label='トップページへ'>
                <img src={logoImg} className="logo" alt='すずきふうかのポートフォリオのロゴ'></img>
            </NavLink>
            <button
                type='button'
                className={`menu-button${isMenuOpen ? ' is-open' : ''}`}
                aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
                aria-expanded={isMenuOpen}
                aria-controls='main-menu'
                onClick={() => setIsMenuOpen((open) => !open)}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>
            <nav
                id='main-menu'
                ref={navRef}
                className={`header-nav${isTopPage ? ' header-nav--top' : ''}${isMenuOpen ? ' is-open' : ''}`}
                aria-label='メインメニュー'
            >
                <ul>
                    <li><NavLink to='/' end onClick={() => setIsMenuOpen(false)}>TOP</NavLink></li>
                    <li><NavLink to='/works' onClick={() => setIsMenuOpen(false)}>WORKS</NavLink></li>
                    <li><NavLink to='/profile' onClick={() => setIsMenuOpen(false)}>PROFILE</NavLink></li>
                </ul>
            </nav>
        </header>
    )
}

export default Header;
