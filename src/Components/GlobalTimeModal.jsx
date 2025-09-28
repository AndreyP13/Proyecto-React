import React from "react";
import "./GlobalTimeModal.css";

export default function GlobalTimeModal({ open, onClose }) {
  if (!open) return null;

  const data = [
    { usuario: "Andrey Valencia", faltantes: 5, trabajado: 42, progreso: 1, rechazado: 5, aprobado: 37, nota: "Horas rechazadas" },
    { usuario: "Alejandra Londoño", faltantes: 0, trabajado: 42, progreso: 0, rechazado: 0, aprobado: 42, nota: "Horas completas" },
    { usuario: "Carlos Velez", faltantes: 2, trabajado: 40, progreso: 0, rechazado: 0, aprobado: 40, nota: "Horas faltantes" },
    { usuario: "Maria Londoño", faltantes: 20, trabajado: 45, progreso: 20, rechazado: 0, aprobado: 25, nota: "Pendiente aprobación" },
  ];

  return (
    <div className="overlay">
      <div className="modal-container">
        {/* Header */}
        <div className="modal-header">
          <h2>🗂️ Tiempo Global de Usuarios</h2>
          <button onClick={onClose} className="close-btn">×</button>
        </div>

        {/* Filtros */}
        <div className="modal-filtros">
          <label><b>Semana:</b></label>
          <select>
            <option>Semana --</option>
            <option>Semana 30</option>
            <option>Semana 31</option>
          </select>
          <span>2025-07-21 – 2025-07-27</span>
          <input type="text" placeholder="🔍 Buscar proyecto o estado..." />
        </div>

        {/* Tabla */}
        <table className="tabla-tiempo">
          <thead>
            <tr>
              <th></th>
              <th>Usuario</th>
              <th>Horas faltantes</th>
              <th>Total trabajado</th>
              <th>En progreso</th>
              <th>Rechazado</th>
              <th>Aprobado</th>
              <th>Nota</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                <td><input type="checkbox" /></td>
                <td>{row.usuario}</td>
                <td>{row.faltantes.toFixed(2)}</td>
                <td>{row.trabajado.toFixed(2)}</td>
                <td>{row.progreso.toFixed(2)}</td>
                <td>{row.rechazado.toFixed(2)}</td>
                <td>{row.aprobado.toFixed(2)}</td>
                <td>{row.nota}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Botones */}
        <div className="modal-actions">
          <button className="btn-green">📥 Descargar informe</button>
          <button className="btn-blue">🔔 Enviar recordatorio usuarios con horas incompletas</button>
        </div>
      </div>
    </div>
  );
}