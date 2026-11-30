import logo from '../assets/logo.png';
import '../App.css';
import { CerrarSesion } from '../utils/CerrarSesion.js';
import { NavLink, useNavigate } from 'react-router-dom';

function NavbarInventario({ setVistaActual, vistaActiva = 'Inventario', alSalir }) {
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

      <nav className="sidebar-menu">
        <button
          type="button"
          onClick={() => setVistaActual && setVistaActual('Inventario')}
          className={`btn text-start text-white w-100 ${
            vistaActiva === 'Inventario' ? 'active' : ''
          }`}
        >
          <i className="fa-solid fa-boxes-stacked"></i> Inventario
        </button>

        <button
          type="button"
          onClick={() => setVistaActual && setVistaActual('Movimientos_Inventario')}
          className={`btn text-start text-white w-100 ${
            vistaActiva === 'Movimientos_Inventario' ? 'active' : ''
          }`}
        >
          <i className="fa-solid fa-arrow-right-arrow-left"></i> Movimientos
        </button>

       <li className="nav-item ms-2">
              <button className="btn btn-login-nav" onClick={logout}>
                Cerrar Sesion
              </button>
            </li>
      </nav>
    </aside >
  );
}

export default NavbarInventario;