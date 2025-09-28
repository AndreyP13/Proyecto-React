import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Login.css";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulación de login exitoso
    setTimeout(() => {
      alert("✅ Bienvenido " + username);
      navigate("/principal"); // Redirige al dashboard
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="loginContainer">
      <div className="login-box">
        <img src="/Imagenes/23.PNG" alt="Logo" className="login-logo" />
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nombre de usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Cargando..." : "Acceder"}
          </button>
        </form>
        <a href="/forgot-password" className="forgot-link">
          ¿Olvidaste la contraseña?
        </a>
      </div>
    </div>
  );
};

export default LoginPage;