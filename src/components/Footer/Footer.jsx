import MailImg from '../../assets/icon-mail.webp'
import InstagramImg from '../../assets/icon-instagram.webp'
import './Footer.css'

const Footer = () => {
    return (
        <footer className='footer'>
            <section className='left'>
                <p className='footer-text'>
                    すずきふうかの
                    <br />
                    ポートフォリオ
                </p>
                <nav className='small-nav'>
                    <ul>
                        <li>TOP</li>
                        <li>WORKS</li>
                        <li>PROFILE</li>
                    </ul>
                </nav>
            </section>

            <section className='right'>
                <p className='footer-text'>
                    CONTACT
                </p>
                <div className='contact-block'>
                    <img src={MailImg} className='contact-icon'></img>
                    <div className='contact-text'>kmc2419@kamiyama.ac.jp</div>
                </div>
                <div className='contact-block'>
                    <img src={InstagramImg} className='contact-icon'></img>
                    <div className='contact-text'>_fff.11o7</div>
                </div>
            </section>
        </footer>
    )
}

export default Footer;