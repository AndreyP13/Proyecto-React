import React from "react";
import "./DocumentosModal.css";

export default function DocumentosModal({ open, onClose }) {
  if (!open) return null;

  const proyectos = [
    { nombre: "Proyecto A", cantidad: 4, fecha: "2025-07-20" },
    { nombre: "Proyecto B", cantidad: 3, fecha: "2025-07-21" },
    { nombre: "Proyecto C", cantidad: 7, fecha: "2025-07-18" },
    { nombre: "Proyecto D", cantidad: 0, fecha: "-" },
  ];

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <h2>Documentos</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          {/* Filtros */}
          <div className="filtros">
            <select>
              <option>Mis proyectos</option>
              <option>Otros proyectos</option>
            </select>
            <input
              type="text"
              placeholder="🔍 Buscar documentos"
              className="buscador-docs"
            />
          </div>

          {/* Tabla */}
          <table className="tabla-docs">
            <thead>
              <tr>
                <th>Nombre proyecto</th>
                <th>Cantidad de documentos</th>
                <th>Última fecha documento cargado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {proyectos.map((p, i) => (
                <tr key={i}>
                  <td>{p.nombre}</td>
                  <td>{p.cantidad}</td>
                  <td>{p.fecha}</td>
                  <td className="acciones">
                    <button title="Ver">👁</button>
                    <button title="Subir">⬆</button>
                    <button title="Eliminar">🗑</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}