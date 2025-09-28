import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../Registro.css";

export default function RegistroPage() {
  // Estados del formulario
  const [fullName, setFullName] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [terms, setTerms] = useState(false);

  // Estados auxiliares
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Validaciones básicas
    if (!terms) {
      setError("Debes aceptar los términos y condiciones.");
      return;
    }
    if (password !== confirm) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setLoading(true);

    // Simulación de registro exitoso (sin backend)
    setTimeout(() => {
      alert("✅ Usuario registrado con éxito: " + fullName);
      navigate("/login"); // 👈 redirige directamente al login
      setLoading(false);
    }, 1000); // pequeña espera para simular carga
  };

  // Componente Header
  const Header = () => (
    <header
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#1a2a3a",
        padding: "15px 0",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <img
          src="/Imagenes/23.PNG" // 👈 desde public
          alt="Logo"
          style={{ height: "50px", width: "50px", objectFit: "contain" }}
        />
        <span style={{ color: "white", fontSize: "20px", fontWeight: "bold" }}>
          Ambar Projects
        </span>
      </div>
    </header>
  );

  // Render principal
  return (
    <>
      <Header />
<div className="registro-container">   {/* Contenedor que centra */}
  <div className="formulario-registro"> {/* Caja blanca del form */}
    <h2>REGISTRARSE</h2>

    {/* Mensaje de error */}
    {error && <div className="error">{error}</div>}

    {/* Formulario */}
    <form onSubmit={handleSubmit}>
      <label>Nombre completo</label>
      <input
        type="text"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        required
      />

      <label>Correo electrónico</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <label>Nombre de usuario</label>
      <input
        type="text"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        required
      />

      <label>Contraseña</label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <label>Confirmar contraseña</label>
      <input
        type="password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        required
      />

      <label className="terminos">
        <input
          type="checkbox"
          checked={terms}
          onChange={(e) => setTerms(e.target.checked)}
          required
        />
        Acepto los términos y condiciones
      </label>

      <button type="submit" disabled={loading}>
        {loading ? "Enviando..." : "Registrarse"}
      </button>
    </form>

    <p>
      ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión</Link>
    </p>
  </div>
</div>
    </>
  );
}
