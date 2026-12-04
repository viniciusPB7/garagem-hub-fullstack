import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          Garagem &amp; Oficina Hub
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
            Veículos
          </NavLink>
          <NavLink to="/veiculos/novo" className={({ isActive }) => (isActive ? "active" : "")}>
            Novo Veículo
          </NavLink>
          <NavLink to="/garagens/nova" className={({ isActive }) => (isActive ? "active" : "")}>
            Nova Garagem
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
