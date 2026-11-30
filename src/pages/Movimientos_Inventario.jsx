import React, { useState, useMemo, useEffect, useCallback } from "react";
import NavbarInventario from "../components/NavbarInventario";
import "../css/Movimientos.css";

export const STORAGE_KEY_MOVIMIENTOS = "historial_movimientos_productos_v1";
export const EVENTO_MOVIMIENTO_PRODUCTO = "movimiento_producto_registrado";

const formatearPrecio = (valor) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(Number(valor) || 0);

const formatearFecha = (fechaStr) => {
  if (!fechaStr) return "";
  const fecha = new Date(fechaStr);
  return Number.isNaN(fecha.getTime())
    ? String(fechaStr)
    : fecha.toLocaleString("es-CO");
};

export const construirMovimientoPorAccionProducto = ({
  accion,
  productoActual,
  productoAnterior = null
}) => {
  const idProd =
    productoActual?.id_Producto ??
    productoActual?.id ??
    productoAnterior?.id_Producto ??
    productoAnterior?.id ??
    "N/A";

  const nombreProd =
    productoActual?.nombre ??
    productoActual?.Lproducto ??
    productoAnterior?.nombre ??
    productoAnterior?.Lproducto ??
    "Sin nombre";

  const cantActual = Number(productoActual?.cantidad) || 0;
  const precioActual = Number(productoActual?.precio) || 0;
  const estadoActual = productoActual?.estado || "Activo";

  const cantAnterior =
    productoAnterior != null ? Number(productoAnterior.cantidad) || 0 : null;
  const precioAnterior =
    productoAnterior != null ? Number(productoAnterior.precio) || 0 : null;

  let tipo = "MODIFICADO";
  let registro = "";

  if (accion === "AGREGAR" || accion === "CREACION") {
    tipo = "AGREGADO";
    registro = `El producto "${nombreProd}" fue agregado con ${cantActual} und. a ${formatearPrecio(precioActual)} (${estadoActual}).`;
  } else if (accion === "BORRAR" || accion === "ELIMINACION") {
    tipo = "ELIMINADO";
    registro = `El producto "${nombreProd}" (ID: ${idProd}) fue eliminado.`;
  } else {
    tipo = "MODIFICADO";
    const diffCant =
      cantAnterior !== null && cantAnterior !== cantActual
        ? ` | Cantidad: ${cantAnterior} → ${cantActual}`
        : ` | Cantidad: ${cantActual}`;
    const diffPrecio =
      precioAnterior !== null && precioAnterior !== precioActual
        ? ` | Precio: ${formatearPrecio(precioAnterior)} → ${formatearPrecio(precioActual)}`
        : ` | Precio: ${formatearPrecio(precioActual)}`;

    registro = `El producto "${nombreProd}" fue modificado${diffCant}${diffPrecio} (${estadoActual}).`;
  }

  return {
    idMovimiento: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    fechaHora: new Date().toISOString(),
    tipo, // AGREGADO | MODIFICADO | ELIMINADO
    id_Producto: idProd,
    nombreProducto: nombreProd,
    cantidad: cantActual,
    precio: precioActual,
    estado: estadoActual,
    registro
  };
};

function Movimientos_Inventario({ setVistaActual, alSalir }) {
  const leerMovimientos = useCallback(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_MOVIMIENTOS);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, []);

  const [movimientos, setMovimientos] = useState(leerMovimientos);
  const [busqueda, setBusqueda] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("TODOS");

  useEffect(() => {
    const actualizarLista = () => setMovimientos(leerMovimientos());

    window.addEventListener(EVENTO_MOVIMIENTO_PRODUCTO, actualizarLista);
    window.addEventListener("storage", actualizarLista);

    return () => {
      window.removeEventListener(EVENTO_MOVIMIENTO_PRODUCTO, actualizarLista);
      window.removeEventListener("storage", actualizarLista);
    };
  }, [leerMovimientos]);

  const limpiarRegistros = () => {
    localStorage.removeItem(STORAGE_KEY_MOVIMIENTOS);
    setMovimientos([]);
  };

  const badgeTipo = (tipo) => {
    switch (tipo) {
      case "AGREGADO":
        return "bg-success";
      case "MODIFICADO":
        return "bg-warning text-dark";
      case "ELIMINADO":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  };

  const movimientosFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return movimientos.filter((m) => {
      const coincideTipo = filtroTipo === "TODOS" || m.tipo === filtroTipo;
      if (!coincideTipo) return false;
      if (!q) return true;

      return (
        String(m.id_Producto ?? "").toLowerCase().includes(q) ||
        String(m.nombreProducto ?? "").toLowerCase().includes(q) ||
        String(m.registro ?? "").toLowerCase().includes(q) ||
        String(m.tipo ?? "").toLowerCase().includes(q)
      );
    });
  }, [movimientos, busqueda, filtroTipo]);

  return (
    <div className="d-flex">
      <NavbarInventario
        setVistaActual={setVistaActual}
        vistaActiva="Movimientos"
        alSalir={alSalir}
      />

      <div className="dashboard-layout flex-grow-1">
        <main className="dashboard-main container py-4">
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
            <div>
              <h2 className="mb-1">Historial de Movimientos de Productos</h2>
              <p className="text-muted mb-0">
                Registro de productos agregados, modificados y eliminados.
              </p>
            </div>

            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              onClick={limpiarRegistros}
              disabled={movimientos.length === 0}
            >
              Limpiar historial
            </button>
          </div>

          <div className="row g-2 mb-3">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control"
                placeholder="Buscar por ID, producto o registro..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={filtroTipo}
                onChange={(e) => setFiltroTipo(e.target.value)}
              >
                <option value="TODOS">Todos los registros</option>
                <option value="AGREGADO">Agregados</option>
                <option value="MODIFICADO">Modificados</option>
                <option value="ELIMINADO">Eliminados</option>
              </select>
            </div>
          </div>

          <div className="tabla-movimientos table-responsive">
            <table id="tablaMovimientos" className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Fecha y hora</th>
                  <th>Evento</th>
                  <th>ID Producto</th>
                  <th>Producto</th>
                  <th>Cantidad</th>
                  <th>Precio</th>
                  <th>Estado</th>
                  <th>Detalle del registro</th>
                </tr>
              </thead>
              <tbody>
                {movimientosFiltrados.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center py-4 text-muted">
                      No hay registros de movimientos para mostrar.
                    </td>
                  </tr>
                ) : (
                  movimientosFiltrados.map((mov) => (
                    <tr key={mov.idMovimiento}>
                      <td className="text-nowrap">
                        {formatearFecha(mov.fechaHora)}
                      </td>
                      <td>
                        <span className={`badge ${badgeTipo(mov.tipo)}`}>
                          {mov.tipo}
                        </span>
                      </td>
                      <td>{mov.id_Producto}</td>
                      <td>{mov.nombreProducto}</td>
                      <td>{mov.cantidad}</td>
                      <td>{formatearPrecio(mov.precio)}</td>
                      <td>{mov.estado}</td>
                      <td>{mov.registro}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Movimientos_Inventario;