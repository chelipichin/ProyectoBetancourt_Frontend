export function verificarSesion() {
  const token = sessionStorage.getItem('token');
  const expiresAt = sessionStorage.getItem('expiresAt');

  if (!token || !expiresAt) {
    return false;
  }

  const fechaExpiracion = new Date(expiresAt).getTime();

  if (Date.now() >= fechaExpiracion) {
    sessionStorage.clear();
    return false;
  }

  return true;
}