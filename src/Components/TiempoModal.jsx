import React from "react";
import "./TiempoModal.css";

export default function TiempoModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="tiempo-container">
      <div className="tiempo-overlay">
        <div className="tiempo-content">
          <button className="tiempo-cerrar" onClick={onClose}>×</button>

          <h2>Gestión de Tiempo - Timesheet Semanal</h2>

          <div className="tiempo-filtros">
            <label>Semana:</label>
            <input type="week" />
            <span> Del 2025-07-21 al 2025-07-27</span>
          </div>

          <div className="tiempo-barra">
            <input
              type="text"
              placeholder="Buscar proyecto o estado..."
              className="tiempo-buscar"
            />
            <button className="tiempo-agregar">+ Agregar Proyecto</button>
          </div>

          <table className="tiempo-tabla">
            <thead>
              <tr>
                <th></th>
                <th>Proyecto</th>
                <th>Lun</th>
                <th>Mar</th>
                <th>Mié</th>
                <th>Jue</th>
                <th>Vie</th>
                <th>Total</th>
                <th>Editar</th>
                <th>Eliminar</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><input type="checkbox" defaultChecked /></td>
                <td>Proyecto A</td>
                <td>2</td>
                <td>4</td>
                <td>3</td>
                <td>5</td>
                <td>0</td>
                <td>14</td>
                <td>✏️</td>
                <td>🗑️</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td colSpan="2"><strong>Total Día</strong></td>
                <td>0</td>
                <td>0</td>
                <td>0</td>
                <td>0</td>
                <td>0</td>
                <td>0</td>
                <td></td>
                <td></td>
              </tr>
            </tfoot>
          </table>

          <p className="tiempo-footer">1 proyecto(s)</p>
        </div>
      </div>
    </div>
  );
}
