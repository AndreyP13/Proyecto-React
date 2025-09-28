import React, { useState } from "react";
import "./NuevoProyectoModal.css";

export default function NuevoProyectoModal({ open, onClose }) {
  const [activeTab, setActiveTab] = useState("general"); // pestañas: general, fechas, informe, documentos
const cambios = [
  { usuario: "Usuario 1", original: "Planeación", cambio: "Ejecución", fecha: "2025-07-10", objeto: "Estado" },
  { usuario: "Usuario 2", original: "2025-06-20", cambio: "2025-07-05", fecha: "2025-07-11", objeto: "Fecha real" }
];
  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container proyecto-form-container">
        <div className="modal-header">
          <h2>Crear y editar proyecto</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        {/* NAV DE TABS */}
        <div className="tabs">
          <button
            className={`tab ${activeTab === "general" ? "activo" : ""}`}
            onClick={() => setActiveTab("general")}
          >
            Información general
          </button>
          <button
            className={`tab ${activeTab === "fechas" ? "activo" : ""}`}
            onClick={() => setActiveTab("fechas")}
          >
            Fechas progresión e indicadores
          </button>
          <button
            className={`tab ${activeTab === "informe" ? "activo" : ""}`}
            onClick={() => setActiveTab("informe")}
          >
            Informe
          </button>
          <button
            className={`tab ${activeTab === "documentos" ? "activo" : ""}`}
            onClick={() => setActiveTab("documentos")}
          >
            Documentos
          </button>
        </div>

        {/* CONTENIDO DE PESTAÑAS */}
        <div className="tab-content">
          {activeTab === "general" && (
            <form className="proyecto-form">
              <label>Nombre de proyecto</label>
              <input type="text" placeholder="Ej. Proyecto CRM" defaultValue="Proyecto 1" />

              <label>Identificador</label>
              <input type="text" placeholder="Ej. LRP-541" defaultValue="LRP-541" />

              <label>Configuración</label>
              <div className="chips">
                <button type="button">Etapa inicio</button>
                <button type="button">Etapa planeación</button>
                <button type="button">Etapa ejecución</button>
                <button type="button">Etapa cierre</button>
              </div>

              <label>Descripción y avances por estado</label>
              <textarea defaultValue="El proyecto inició..." />

              <div className="form-row">
                <div>
                  <label>Estado de proyecto</label>
                  <select>
                    <option>Por iniciar</option>
                    <option>En curso</option>
                    <option>Finalizado</option>
                  </select>
                </div>
                <div>
                  <label>Tipo de proyecto</label>
                  <select>
                    <option>Estándar</option>
                    <option>Ágil</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div>
                  <label>Clientes</label>
                  <select>
                    <option>Banco XS</option>
                    <option>Banco 20</option>
                  </select>
                </div>
                <div>
                  <label>Equipo Asignado</label>
                  <select>
                    <option>Equipo 1</option>
                    <option>Equipo 2</option>
                  </select>
                </div>
              </div>

              <label>Oportunidad del proyecto</label>
              <select>
                <option>A tiempo</option>
                <option>Con retraso</option>
              </select>
            </form>
          )}

          {activeTab === "fechas" && (
            <form className="proyecto-form">
              <label>📅 Fechas estimadas:</label>
              <div className="form-row">
                <input type="date" />
                <input type="date" />
              </div>

              <label>📆 Fechas reales:</label>
              <div className="form-row">
                <input type="date" />
                <input type="date" />
              </div>

              <label>📝 Justificación de retraso:</label>
              <div className="form-row">
                <textarea placeholder="Describa brevemente"></textarea>
                <button type="button" className="btn-secundario">Cargar justificación</button>
              </div>

              <div className="form-row">
                <div>
                  <label>⏱ Horas de proyecto:</label>
                  <input type="text" placeholder="Ej: 74 hrs" />
                </div>
                <div>
                  <label>✅ Porcentaje de avance:</label>
                  <input type="text" placeholder="Ej: 80%" />
                </div>
              </div>

              <div className="form-row">
                <div>
                  <label>🔑 Indicador actual:</label>
                  <input type="text" />
                </div>
                <div>
                  <label>🎯 Indicador esperado:</label>
                  <input type="text" />
                </div>
              </div>

              <label>📊 Indicador final:</label>
              <input type="text" />
            </form>
          )}

          {activeTab === "informe" && (
            <div>
               <div className="informe-proyecto">
              <div className="informe-header">
                <h3>📑 Informe de Cambios</h3>
                <button className="descargar-btn">⬇ Descargar</button>
              </div>
              <table className="tabla-informe">
                <thead>
                  <tr>
                    <th>Usuario</th>
                    <th>Original</th>
                    <th>Cambio</th>
                    <th>Fecha</th>
                    <th>ID Objeto</th>
                  </tr>
                </thead>
                <tbody>
                  {cambios.map((c, i) => (
                    <tr key={i}>
                      <td>{c.usuario}</td>
                      <td>{c.original}</td>
                      <td>{c.cambio}</td>
                      <td>{c.fecha}</td>
                      <td>{c.objeto}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            </div>
          )}

          {activeTab === "documentos" && (
            <div>
              <h3>📂 Documentos</h3>
              <input type="file" multiple />
            </div>
          )}
        </div>

        {/* BOTONES DE ACCIÓN */}
        <div className="acciones-form">
          <button type="submit" className="btn-guardar">Crear/Actualizar</button>
          <button type="button" className="btn-cancelar" onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}
