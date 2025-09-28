import styles from "../Index.module.css";
import { Link } from "react-router-dom";

export default function IndexPage() {
  return (
    <>
      <header className={styles.header}>
        <p className={styles.contactoPequeno}>
          Contacto: Colombia 3052921749 Nacional: +573052921749
        </p>
        <a href="/" className={styles.logo}>
          <img src="/Imagenes/23.PNG" alt="Logo" className={styles.logoImg} />
          <span>
            Ambar <span className={styles.highlight}>projects</span>
          </span>
        </a>

        <nav className={styles.nav}>
          <ul>
            <li><a href="#recorrido">Recorrido</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#contacto">Contacto</a></li>
            <li><Link to="/registro">Registro</Link></li>
            <li><Link to="/login" className={styles.big}>Acceder</Link></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className={styles.hero}>
          <h1>Online Project Management Software</h1>
          <p>
            Una aplicación web para gestionar tus tareas, hojas de horas, documentos
            y gastos.
          </p>
          <Link to="/registro" className={`${styles.btn} ${styles.big}`}>
            Regístrese para obtener una cuenta gratuita
          </Link>
        </section>

        <section className={styles.features}>
          <div className={styles.feature}>
            <h2>📂 Organiza</h2>
            <p>
              Estructura tus tareas y documentos para acceder a ellos fácilmente en
              cualquier momento y en cualquier lugar.
            </p>
          </div>

          <div className={styles.feature}>
            <h2>📊 Seguimiento</h2>
            <p>
              Realice un seguimiento de quién hace qué en tiempo real y genere
              informes útiles.
            </p>
          </div>

          <div className={styles.feature}>
            <h2>🔄 Colabora</h2>
            <p>
              Mantenga a todos alineados y conectados con una comunicación centralizada.
            </p>
          </div>

          <div className={styles.feature}>
            <h2>📑 Informes</h2>
            <p>
              🔍 Genera informes de una forma precisa de proyectos, usuarios, equipos,
              tiempos y tareas
            </p>
          </div>

          <div className={styles.feature}>
            <h2>📋 Tareas</h2>
            <p>🔸 Asigna tareas sigue el avance de los proyectos</p>
          </div>

          <div className={styles.feature}>
            <h2>⏱️ Tiempo</h2>
            <p>⏰ Realiza seguimiento de horas y ocupación</p>
          </div>

          <div className={styles.feature}>
            <h2>🧩 Equipos</h2>
            <p>Controla tu equipo y su ocupación</p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        © 2025 Ambar Projects. Todos los derechos reservados.
      </footer>
    </>
  );
}
