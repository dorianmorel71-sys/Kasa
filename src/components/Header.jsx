import { NavLink } from 'react-router-dom';
import logo from '../images/logo.svg';
import './Header.scss';

function Header() {
    return (
        <header className="header">
            <img src={logo} alt="Kasa" className="header__logo" />
            <nav className="header__nav">
                <NavLink to="/" end>Accueil</NavLink>
                <NavLink to="/about">A Propos</NavLink>
            </nav>
        </header>
    )
}

export default Header
