import React from "react";
import "./TareasModal.css";

export default function TareasModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="tareas-modal-container">
      <div className="tareas-modal-overlay">
        <div className="tareas-modal-content">
          {/* HEADER */}
          <div className="tareas-modal-header">
            <h2>Mis tareas</h2>
            <span className="tareas-proyecto">Proyecto: Proyecto A</span>
            <button className="tareas-cerrar-btn" onClick={onClose}>×</button>
          </div>

          {/* BOTONES FILTRO */}
          <div className="tareas-modal-filtros">
            <button>Todos</button>
            <button>Pendientes</button>
            <button>En proceso</button>
            <button>Atrasadas</button>
            <button>Completadas</button>
            <button className="tareas-crear-btn">+ Crear nueva tarea</button>
          </div>

          {/* TABLA */}
          <table className="tareas-tabla">
            <thead>
              <tr>
                <th>Nombre de tarea</th>
                <th>Responsable</th>
                <th>Estado</th>
                <th>Fecha inicio</th>
                <th>Fecha fin</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Tarea 1</td>
                <td>Andrey</td>
                <td>Pendiente</td>
                <td>2025-05-22</td>
                <td>2025-06-18</td>
                <td><button className="tareas-accion-btn">⋮</button></td>
              </tr>
              <tr>
                <td>Tarea 2</td>
                <td>Andrey</td>
                <td>En proceso</td>
                <td>2025-05-22</td>
                <td>2025-06-18</td>
                <td><button className="tareas-accion-btn">⋮</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
