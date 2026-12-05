import { Link, NavLink, useNavigate } from "react-router-dom";
import { clearAuthSession, getStoredUser, getToken } from "../services/api";

export default function Navbar() {
  const navigate = useNavigate();
  const token = getToken();
  const user = getStoredUser();

  function handleLogout() {
    clearAuthSession();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          Garagem &amp; Oficina Hub
        </Link>
        <nav className="nav-links">
          {token ? (
            <>
              <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
                Veículos
              </NavLink>
              <NavLink to="/veiculos/novo" className={({ isActive }) => (isActive ? "active" : "")}>
                Novo Veículo
              </NavLink>
              <NavLink to="/garagens/nova" className={({ isActive }) => (isActive ? "active" : "")}>
                Nova Garagem
              </NavLink>
              <span className="user-pill">{user?.nome || user?.email || "Autenticado"}</span>
              <button type="button" className="btn btn-sm btn-outline" onClick={handleLogout}>
                Sair
              </button>
            </>
          ) : (
            <NavLink to="/login" className={({ isActive }) => (isActive ? "active" : "")}>
              Login / Registro
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
