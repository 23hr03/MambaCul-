import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header>
      <h1>Barça Legends</h1>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/products">Productos</Link>
        <Link to="/collections">Colecciones</Link>
        <Link to="/contact">Contacto</Link>
      </nav>
    </header>
  );
};

export { Header };