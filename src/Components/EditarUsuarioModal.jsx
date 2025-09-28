import React, { useState } from "react";
import "./EditarUsuarioModal.css";

export default function EditarUsuarioModal({ open, onClose, usuario }) {
  const [activeTab, setActiveTab] = useState("identificacion");

  if (!open) return null;

  return (
    <div className="overlay">
      <div className="editar-usuario-container">
        {/* HEADER */}
        <div className="header">
          <h2>Editar usuario</h2>
          <button className="cerrar" onClick={onClose}>✖</button>
        </div>

        {/* INFO PRINCIPAL */}
        <div className="info-usuario">
          <strong>{usuario?.nombre}</strong>
          <p>{usuario?.email}</p>
          <p>Permisos: {usuario?.permisos}</p>
        </div>

        {/* NAV DE TABS */}
        <div className="tabs">
          <button
            className={`tab ${activeTab === "identificacion" ? "activo" : ""}`}
            onClick={() => setActiveTab("identificacion")}
          >
            Identificación
          </button>
          <button
            className={`tab ${activeTab === "permisos" ? "activo" : ""}`}
            onClick={() => setActiveTab("permisos")}
          >
            Permisos de acceso
          </button>
          <button
            className={`tab ${activeTab === "notificaciones" ? "activo" : ""}`}
            onClick={() => setActiveTab("notificaciones")}
          >
            Notificaciones Email
          </button>
        </div>

        {/* CONTENIDO DE TABS */}
        <div className="tab-content">
          {activeTab === "identificacion" && (
            <form className="formulario">
              <div className="campo">
                <label>Nombre de usuario</label>
                <input type="text" defaultValue={usuario?.username || ""} />
              </div>
              <div className="campo">
                <label>Email</label>
                <input type="email" defaultValue={usuario?.email} />
              </div>
              <div className="campo">
                <label>Nombres</label>
                <input type="text" defaultValue={usuario?.nombres} />
              </div>
              <div className="campo">
                <label>Apellidos</label>
                <input type="text" defaultValue={usuario?.apellidos} />
              </div>
              <div className="campo">
                <label>Equipo</label>
                <input type="text" defaultValue={usuario?.equipo} />
              </div>
              <div className="campo">
                <label>Estado</label>
                <input type="text" defaultValue={usuario?.estado} />
              </div>
            </form>
          )}

          {activeTab === "permisos" && (
            <div>
              <p>Aquí van los checkboxes o roles para permisos.</p>
            </div>
          )}

          {activeTab === "notificaciones" && (
            <div>
              <p>Aquí van los switches para activar/desactivar emails.</p>
            </div>
          )}
        </div>

        {/* BOTONES DE ACCIÓN */}
        <div className="acciones">
          <button className="btn-rojo">Borrar</button>
          <button className="btn-azul">Actualizar</button>
        </div>

        <button className="cambiar-pass">Cambiar contraseña</button>
      </div>
    </div>
  );
}