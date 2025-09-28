import React from "react";
import "./EquipoModal.css";

export default function EquipoModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="equipo-container">
      <div className="equipo-overlay">
        <div className="equipo-content">
          <button className="equipo-cerrar" onClick={onClose}>×</button>

          <h2>Gestión de Equipos</h2>

          <div className="equipo-filtros">
            <select>
              <option>Equipo DXS Andrey</option>
              <option>Equipo Ventas</option>
              <option>Equipo Desarrollo</option>
            </select>
            <input
              type="text"
              placeholder="🔍 Buscar personas"
              className="equipo-buscar"
            />
          </div>

          <table className="equipo-tabla">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Proyectos del equipo</th>
                <th>Proyectos personales</th>
                <th>Ocupación %</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Andrey Valencia</td>
                <td>4</td>
                <td>2</td>
                <td>60%</td>
              </tr>
              <tr>
                <td>Lucía Pérez</td>
                <td>4</td>
                <td>1</td>
                <td>50%</td>
              </tr>
              <tr>
                <td>Carlos Mejía</td>
                <td>4</td>
                <td>1</td>
                <td>50%</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td colSpan="4"><strong>Total ocupación del equipo: 40%</strong></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}