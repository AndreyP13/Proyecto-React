import React, { useState } from "react";
import "./Principal.css";
import TareasModal from "../Components/TareasModal";
import TiempoModal from "../Components/TiempoModal";
import EquipoModal from "../Components/EquipoModal";
import DocumentosModal from "../Components/DocumentosModal";
import ProyectosModal from "../Components/ProyectoModal";
import UsuarioModal from "../Components/UsuarioModal";
import ReportesModal from "../Components/ReportesModal";
import GlobalTimeModal from "../Components/GlobalTimeModal";

export default function PrincipalPage() {
  const [showTareas, setShowTareas] = useState(false);
  const [showTiempo, setShowTiempo] = useState(false);
  const [showEquipo, setShowEquipo] = useState(false);
  const [showDocumentos, setShowDocumentos] = useState(false);
  const [showProyectos, setShowProyectos] = useState(false);
  const [showUsuario, setShowUsuario] = useState(false);
  const [showReportes, setShowReportes] = useState(false);
  const [showGlobalTime, setShowGlobalTime] = useState(false);

  const usuariosDemo = [
  {
    id: 1,
    nombre: "Andrey Valencia",
    permisos: "Administrador",
    proyectos: "15 Proyectos",
    tipos: "2 Tipos",
    equipo: "DXS Andrey 1",
    email: "andrey@mail.com",
    estado: "Activo",
    ultimaActividad: "2025/07/25"
  },
  {
    id: 2,
    nombre: "Carlos Mosquera",
    permisos: "Normal",
    proyectos: "10 Proyectos",
    tipos: "1 Tipo",
    equipo: "DXS Andrey 1",
    email: "carlos@mail.com",
    estado: "Activo",
    ultimaActividad: "2025/07/25"
  },
  {
    id: 3,
    nombre: "Juana Hernandez",
    permisos: "Normal",
    proyectos: "9 Proyectos",
    tipos: "1 Tipo",
    equipo: "DXS Andrey 1",
    email: "juana@mail.com",
    estado: "Activo - acceso denegado",
    ultimaActividad: "2025/05/14"
  },
  {
    id: 4,
    nombre: "Maria Perez",
    permisos: "Normal",
    proyectos: "9 Proyectos",
    tipos: "3 Tipos",
    equipo: "DXS Andres 2",
    email: "maria@mail.com",
    estado: "Activo",
    ultimaActividad: "2025/07/20"
  }
];

  return (
    <div className="principal-container">
      {/* HEADER */}
      <header className="header">
        <img src="/Imagenes/23.PNG" alt="Logo" className="logo" />
        <div className="botones-header">
          <li><button onClick={() => setShowUsuario(true)}>Usuarios</button></li>
          <li><button onClick={() => setShowReportes(true)}>📊 Reportes</button></li>
          <li><button onClick={() => setShowGlobalTime(true)}>Tiempo Global</button></li>
        </div>
        <input
          type="text"
          placeholder="Buscar proyectos y tareas..."
          className="buscador"
        />
        <div className="usuario-info">
          <span>andrey.valecia</span>
          <div className="dropdown">
            <button className="dropbtn">Perfil ⌄</button>
            <div className="dropdown-content">
              <li><a href="#">Ver perfil</a></li>
              <li><a href="#">Cerrar sesión</a></li>
            </div>
          </div>
          <img src="/Imagenes/perfil.png" alt="Usuario" className="perfil-img" />
        </div>
      </header>

      {/* SIDEBAR */}
      <aside className="sidebar">
        <ul>
          <li>Menu inicial</li>
          <li><button onClick={() => setShowTareas(true)}>Tareas</button></li>
          <li><button onClick={ () => setShowTiempo(true) }>Tiempo</button></li>
          <li><button onClick={ () => setShowEquipo(true) }>Equipo</button></li>
          <li><button onClick={ () => setShowDocumentos(true) }>Documentos</button></li>
          <li><button onClick={ () => setShowProyectos(true) }>Proyectos</button></li>
        </ul>
        <div className="proyectos-scroll">
          <h4>Mis Proyectos</h4>
          <ul>
            <li>Proyecto A</li>
            <li>Proyecto B</li>
            <li>Proyecto C</li>
            <li>Proyecto D</li>
            <li>Proyecto E</li>
            <li>Proyecto F</li>
            <li>Proyecto G</li>
          </ul>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main-content">
        <section className="dashboard">
          <h1>Panel de Control</h1>
          <div className="features">
            <div className="feature">
              <h2>📋 Mis Tareas</h2>
              <p>🔸 Asignado: 1<br />🔸 Finalizado: 0<br />🔸 Marcado: 1<br />❗ Atrasado: 0</p>
            </div>
            <div className="feature">
              <h2>⏱️ Mi Tiempo</h2>
              <p>⏰ Reloj de tiempo: 00:00:00<br />🕒 Total horas para ejecutar esta semana: 48</p>
            </div>
            <div className="feature">
              <h2>🧩 Mi equipo</h2>
              <p>🔹 En curso<br />🔹 Aprobado<br />🔹 Rechazado</p>
            </div>
            <div className="feature">
              <h2>📂 Mis Proyectos</h2>
              <p>📁 Asignado: 1<br />📁 Finalizados: 1</p>
            </div>
            <div className="feature">
              <h2>📑 Informes</h2>
              <p>🔍 Personalizados<br />📝 Generados</p>
            </div>
            <div className="feature">
              <h2>🚨 Alertas</h2>
              <p>🛑 Proyecto con stopper: 0<br />❗ Tareas vencidas: 0<br />🔔 Horas sin diligenciar: 0</p>
            </div>
          </div>
        </section>

        <section className="informacion-proyecto">
          <div className="info-header">
            <h2>Información de proyecto</h2>
            <div className="botones-accion">
              <button className="boton-ver">Ver más</button>
              <button className="boton-editar">Editar</button>
            </div>
          </div>

          <div className="tareas">
            <div>
              <strong>📝 Nombre de Tarea:</strong><br /><br />
              <strong>Tarea 1:</strong> Diseñar interfaz de usuario<br />
              <strong>Tarea 2:</strong> Diseñar logueo<br />
              <strong>Tarea 3:</strong> Crear JSON
            </div>
            <div>
              <strong>📅 Fechas de Inicio:</strong><br /><br />
              <strong>Tarea 1:</strong> 2025-05-22<br />
              <strong>Tarea 2:</strong> 2025-05-28<br />
              <strong>Tarea 3:</strong> 2025-05-30
            </div>
            <div>
              <strong>📅 Fechas Finales:</strong><br /><br />
              <strong>Tarea 1:</strong> 2025-06-18<br />
              <strong>Tarea 2:</strong> 2025-06-19<br />
              <strong>Tarea 3:</strong> 2025-06-20
            </div>
            <div>
              <strong>👤 Gestionado por:</strong><br /><br />
              <strong>Asignado a:</strong> Andrey<br />
              <strong>Equipo:</strong> 3<br />
              <strong>Ocupación:</strong> 20%<br />
              <strong>Proyecto:</strong> Construir CRM
            </div>
            <div>
              <strong>📝 Información proyecto:</strong><br /><br />
              <strong>Cliente:</strong> Banco SAC<br />
              <strong>Horas de desarrollo estimadas:</strong> 120<br />
              <strong>Indicador actual:</strong> 0%<br />
              <strong>Indicador esperado:</strong> 100%
            </div>
          </div>

          <h2>Documentos</h2>
          <div className="documentos">
            <div className="doc-item">📎 PGP Anexado: 1</div>
            <div className="doc-item">📎 Justificaciones: 2</div>
            <div className="doc-item">📎 Cronograma: 1</div>
          </div>
        </section>
      </main>
    
    {/* MODALES */}
      <TareasModal open={showTareas} onClose={() => setShowTareas(false)} />
      <TiempoModal open={showTiempo} onClose={() => setShowTiempo(false)} />
      <EquipoModal open={showEquipo} onClose={() => setShowEquipo(false)} />
      <DocumentosModal open={showDocumentos} onClose={() => setShowDocumentos(false)} />
      <ProyectosModal open={showProyectos} onClose={() => setShowProyectos(false)} />
      <UsuarioModal 
      open={showUsuario} 
      onClose={() => setShowUsuario(false)} 
        usuarios={usuariosDemo}
      />
      <ReportesModal open={showReportes} onClose={() => setShowReportes(false)} />
      <GlobalTimeModal open={showGlobalTime} onClose={() => setShowGlobalTime(false)} />

    </div>
  );
}