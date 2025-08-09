import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../utils/config";
import { setToken, setRefreshToken } from "../utils/token";
import type { LoginResponse } from "../services/login_auth";
import { toast } from "react-toastify";
import "../style/Login.css"

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await axios.post<LoginResponse>(`${API_URL}/token/`, {
        username,
        password,
      });

      const { access, refresh } = response.data;
      setToken(access);
      setRefreshToken(refresh);
      toast.success("✅ Inicio de sesión exitoso");
      navigate("/dashboard");
    } catch (err) {
      toast.error("❌ Usuario o contraseña incorrectos");
      console.error(err);
    }
  };

  return (
    <div className="login-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleLogin} className="login-form">
        <input
          type="text"
          name="username"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Ingresar</button>
      </form>
    </div>
  );
};

export default Login;
