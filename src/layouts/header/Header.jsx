import './Header.css';

function Header() {
    return (
        <header className="header">

            <h1 className="header-title">Travel Explorer</h1>

            <nav className="header-nav">
                <a className="header-link" href="#">Inicio</a>
                <a className="header-link" href="#">Destinos</a>
                <a className="header-link" href="#">Actividades</a>
                <a className="header-link" href="#">Mis viajes</a>
            </nav>

        </header>
    );
}

export default Header;