
export function CerrarSesion() {
  sessionStorage.clear();
  localStorage.clear();

  window.location.href = '/';
}

export default CerrarSesion;
