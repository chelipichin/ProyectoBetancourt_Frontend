import { useNavigate, NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';
import { CerrarSesion } from '../utils/CerrarSesion.js';

function NavbarInventario({ setVistaActual }) {
  const navigate = useNavigate();

  function logout() {
    CerrarSesion();
    navigate('/', { replace: true });
  }

  return (
    <aside className="sidebar offcanvas offcanvas-start show" tabIndex="-1" id="sidebarMenu">
      <div className="sidebar-logo">
        <img src={logo} alt="Logo Taller De Betancourt" />
        <h2>Taller De Betancourt</h2>
        <p>Gestión De Inventarios</p>
      </div>
      <li className="nav-item">
        <NavLink className="nav-link" to="/Inventario">Inventario</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to="/Movimientos_Inventarios">Movimientos</NavLink>
      </li>
      <li>
        <button className="btn btn-login-nav" onClick={logout}>
          Cerrar Sesion
        </button>
      </li>
    </aside >
  );
}

export default NavbarInventario;