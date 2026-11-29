
import { Navigate } from 'react-router-dom';

function RutasProtegidas({ children, rolesPermitidos }) {
  const token = sessionStorage.getItem('token');
  const rol = sessionStorage.getItem('role');
  const expiresAt = sessionStorage.getItem('expiresAt');

  // Verificar que exista el token
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Verificar vencimiento de la sesión
  if (expiresAt && Date.now() >= new Date(expiresAt).getTime()) {
    sessionStorage.clear();
    return <Navigate to="/" replace />;
  }

  // Verificar permisos por rol
  if (rolesPermitidos && !rolesPermitidos.includes(rol)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default RutasProtegidas;
