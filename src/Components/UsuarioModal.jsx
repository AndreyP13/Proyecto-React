import React, { useState } from "react";
import "./UsuarioModal.css";
import EditarUsuarioModal from "./EditarUsuarioModal";

export default function UsuarioModal({ open, onClose, usuarios = [] }) {
  const [showEditar, setShowEditar] = useState(false);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);

  if (!open) return null;

  const abrirNuevoUsuario = () => {
    setUsuarioSeleccionado({
      nombre: "",
      permisos: "Normal",
      email: "",
      equipo: "",
      estado: "Activo",
    });
    setShowEditar(true);
  };

  return (
    <div className="overlay">
      <div className="usuarios-container">
        <div className="usuarios-header">
          <h2>Usuarios</h2>
          <button className="cerrar" onClick={onClose}>✖</button>
        </div>

        <div className="usuarios-filtros">
          <input type="text" placeholder="🔍 Buscar usuario" />
          <button onClick={abrirNuevoUsuario}>+ Agregar nuevo usuario</button>
          <select>
            <option>Usuarios activos - acceso permitido</option>
            <option>Usuarios activos - acceso denegado</option>
            <option>Inactivos</option>
          </select>
        </div>

        <table className="usuarios-tabla">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Permisos</th>
              <th>Tipos de proyectos asignado</th>
              <th>Número de proyectos</th>
              <th>Equipo</th>
              <th>Email</th>
              <th>Estado</th>
              <th>Última actividad</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <tr 
                key={u.id} 
                onClick={() => { setUsuarioSeleccionado(u); setShowEditar(true); }}
                style={{ cursor: "pointer" }}
              >
                <td>{u.nombre}</td>
                <td>{u.permisos}</td>
                <td>{u.tipos}</td>
                <td>{u.proyectos}</td>
                <td>{u.equipo}</td>
                <td>{u.email}</td>
                <td>{u.estado}</td>
                <td>{u.ultimaActividad}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Submodal para editar/agregar */}
      <EditarUsuarioModal 
        open={showEditar} 
        onClose={() => setShowEditar(false)} 
        usuario={usuarioSeleccionado}
      />
    </div>
  );
}
