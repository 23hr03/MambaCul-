import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header>
      <h1>Barça Legends</h1>
      <nav>
        <Link to="/Home">Inicio</Link>
        <Link to="/dashboard">Productos</Link>
        <Link to="/collections">Colecciones</Link>
        <Link to="/contact">Contacto</Link>
      </nav>
    </header>
  );
};

export { Header };