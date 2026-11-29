
const API_URL = 'http://localhost:8080';

export async function apiFetch(endpoint, options = {}) {
  const token = sessionStorage.getItem('token');

  const headers = {
    ...(options.headers || {}),
  };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    sessionStorage.clear();
    window.location.href = '/';
    throw new Error('Sesión vencida o no autorizada');
  }

  if (response.status === 403) {
    throw new Error('No tienes permisos para esta operación');
  }

  if (!response.ok) {
    let mensaje = 'Error en la petición';

    try {
      const data = await response.json();
      mensaje = data.mensaje || data.message || mensaje;
    } catch {
      // Respuesta sin JSON
    }

    throw new Error(mensaje);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}
/* Agrega el token JWT



Se conecta al backend



Detecta errores 401



Detecta errores 403



Detecta otros errores HTTP



Devuelve los datos recibidos*/