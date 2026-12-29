import './Header.css';
import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Header() {
    const [numClicksDestinos, setNumClicksDestinos] = useState(0);
    const navigate = useNavigate();
    const navigateToDestinos = () => {
        setNumClicksDestinos(numClicksDestinos + 1)
        navigate("/destinations");
    };
    return (
        <header className="header">
            <div className="header-logo-container">
                <img className="header-icon" src="./icono.png" alt="" />
            </div>
            <div className="header-center-area">
                <h1 className="header-title"><NavLink to="/" className="header-logo">Travel Explorer</NavLink></h1>

                <nav className="header-nav">
                    <NavLink className="header-link" to="/">Inicio</NavLink>
                    <button className="header-link" onClick={navigateToDestinos}>Destinos {numClicksDestinos > 0 ? `${numClicksDestinos}` : ''}</button>
                    <NavLink className="header-link" to="/activities">Actividades</NavLink>
                    <NavLink className="header-link" to="/my-trips">Mis viajes</NavLink>
                    <a className="header-link" href="https://github.com/PedroAlbaladejoLopez/Travel_explorer_frontend_react" target="_blank" rel="noopener noreferrer">Enlace al repo</a>
                </nav>
            </div>
            <div className="login-area">
            </div>
        </header>
    );
}

export default Header;