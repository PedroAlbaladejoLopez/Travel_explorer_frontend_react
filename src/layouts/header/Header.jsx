import './Header.css';
import { NavLink } from 'react-router-dom';

function Header() {
    return (
        <header className="header">

            <h1 className="header-title"><NavLink to="/" className="header-logo">Travel Explorer</NavLink></h1>

            <nav className="header-nav">
                <NavLink className="header-link" to="/">Inicio</NavLink>
                <NavLink className="header-link" to="/destinations">Destinos</NavLink>
                <NavLink className="header-link" to="/activities">Actividades</NavLink>
                <NavLink className="header-link" to="/my-trips">Mis viajes</NavLink>
            </nav>

        </header>
    );
}

export default Header;