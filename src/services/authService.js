
const API_URL = 'http://localhost:8080/api/auth';

export async function iniciarSesion(correo, password) {
  const response = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      correo,
      password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.mensaje || 'Error al iniciar sesión');
  }

  // Guardar los datos de la sesión
  sessionStorage.setItem('token', data.token);
  sessionStorage.setItem('role', data.role);
  sessionStorage.setItem('userId', data.id);
  sessionStorage.setItem('correo', data.correo);
  sessionStorage.setItem('nombre', data.nombre);
  sessionStorage.setItem('expiresAt', data.expiresAt);

  return data;
}

export async function obtenerPerfil() {
  const token = sessionStorage.getItem('token');

  if (!token) {
    throw new Error('No hay una sesión iniciada');
  }

  const response = await fetch(`${API_URL}/me`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Sesión inválida');
  }

  return await response.json();
}

export function cerrarSesion() {
  sessionStorage.clear();
  window.location.href = '/';
}
