import React, { useState } from "react";
import "./ReportesModal.css";

export default function ReportesModal({ open, onClose }) {
  const [activeTab, setActiveTab] = useState("tareas");

  if (!open) return null;

  return (
    <div className="overlay">
      <div className="reportes-container">
        {/* HEADER */}
        <div className="header">
          <h2>📊 Reportes</h2>
          <button className="cerrar" onClick={onClose}>✖</button>
        </div>

        {/* NAV DE TABS */}
        <div className="tabs">
          <button
            className={`tab ${activeTab === "tareas" ? "activo" : ""}`}
            onClick={() => setActiveTab("tareas")}
          >
            Tareas
          </button>
          <button
            className={`tab ${activeTab === "proyectos" ? "activo" : ""}`}
            onClick={() => setActiveTab("proyectos")}
          >
            Proyectos
          </button>
          <button
            className={`tab ${activeTab === "usuarios" ? "activo" : ""}`}
            onClick={() => setActiveTab("usuarios")}
          >
            Usuarios
          </button>
          <button
            className={`tab ${activeTab === "tiempo" ? "activo" : ""}`}
            onClick={() => setActiveTab("tiempo")}
          >
            Tiempo
          </button>
        </div>

        {/* BOTONES SUPERIORES */}
        <div className="acciones-superior">
          <button className="btn-secundario">➕ Agregar más campos</button>
          <button className="btn-secundario">📑 Reportes predeterminados</button>
          <button className="btn-secundario">📝 Crea tu reporte</button>
        </div>

        {/* CONTENIDO DE TABS */}
        <div className="contenido">
          {activeTab === "tareas" && <p>Contenido de tareas...</p>}
          {activeTab === "proyectos" && <p>Contenido de proyectos...</p>}
          {activeTab === "usuarios" && <p>Contenido de usuarios...</p>}
          {activeTab === "tiempo" && <p>Contenido de tiempo...</p>}
        </div>

        {/* BOTONES INFERIORES */}
        <div className="acciones-inferior">
          <button className="btn-azul">👁 Ver</button>
          <button className="btn-verde">⬇ Descargar</button>
          <button className="btn-gris">🗑 Eliminar</button>
        </div>
      </div>
    </div>
  );
}
