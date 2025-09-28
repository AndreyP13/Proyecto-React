import React, { useState } from "react";
import "./ProyectoModal.css";
import NuevoProyectoModal from "./NuevoProyectoModal";

export default function ProyectosModal({ open, onClose }) {
  const [showNuevoProyecto, setShowNuevoProyecto] = useState(false);

  if (!open) return null;

  const proyectos = [
    {
      nombre: "Proyecto 1",
      progreso: 20,
      estado: "Inicio",
      ultima: { usuario: "Andrey Valencia", fecha: "10 de julio 2025,14:31:04" },
      cliente: "Banco 10",
    },
    {
      nombre: "Proyecto 2",
      progreso: 50,
      estado: "En curso",
      ultima: { usuario: "Lucía Pérez", fecha: "12 de julio 2025,10:15:30" },
      cliente: "Banco 20",
    },
    {
      nombre: "Proyecto 3",
      progreso: 100,
      estado: "Cierre",
      ultima: { usuario: "Carlos Mejía", fecha: "15 de julio 2025,09:00:00" },
      cliente: "Banco 30",
    },
    {
      nombre: "Proyecto 4",
      progreso: 100,
      estado: "Finalizado",
      ultima: { usuario: "Andrey Valencia", fecha: "20 de julio 2025,16:45:00" },
      cliente: "Banco 40",
    },
  ];

  return (
    <div className="modal-overlay">
      <div className="modal-container proyectos-container">
        {/* HEADER */}
        <div className="modal-header">
          <h2>Mis Proyectos</h2>
          <div className="acciones-header">
            <input
              type="text"
              placeholder="🔍 Buscar proyectos"
              className="buscador-proyectos"
            />
            <button className="nuevo-proyecto" onClick={() => setShowNuevoProyecto(true)}>
              + Nuevo Proyecto
            </button>
            <button className="close-btn" onClick={onClose}>×</button>
          </div>
        </div>

        {/* TABLA */}
        <table className="tabla-proyectos">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Progreso</th>
              <th>Estado</th>
              <th>Última actualización</th>
              <th>Cliente</th>
            </tr>
          </thead>
          <tbody>
            {proyectos.map((p, i) => (
              <tr key={i}>
                <td>{p.nombre}</td>
                <td>
                  <div className="barra-container">
                    <div
                      className="barra-progreso"
                      style={{ width: `${p.progreso}%` }}
                    ></div>
                  </div>
                  <span>{p.progreso}%</span>
                </td>
                <td>{p.estado}</td>
                <td>
                  {p.ultima.usuario}<br />
                  <small>{p.ultima.fecha}</small>
                </td>
                <td>{p.cliente}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL NUEVO PROYECTO */}
      <NuevoProyectoModal open={showNuevoProyecto} onClose={() => setShowNuevoProyecto(false)} />
    </div>
  );
}
