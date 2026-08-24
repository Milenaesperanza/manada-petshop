import CartWidget from "./CartWidget";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="barra-navegacion">
            <span className="logo">Manada Pet Shop</span>

            <ul className="lista-categorias">
                <li>🐶 Perros</li>
                <li>🐱 Gatos</li>
            </ul>

            <CartWidget />
        </nav>
    );
}

export default Navbar;