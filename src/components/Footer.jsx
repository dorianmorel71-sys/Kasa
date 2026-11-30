import logoWhite from '../images/logo_white.svg'
import './Footer.scss'

function Footer() {
    return (
        <footer className="footer">
            <img src={logoWhite} alt="Kasa" className="footer__logo" />
            <p className="footer__text">© 2020 Kasa. All rights reserved</p>
        </footer>
    )
}

export default Footer