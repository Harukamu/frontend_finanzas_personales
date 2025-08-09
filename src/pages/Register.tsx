import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../utils/config";
import { toast } from "react-toastify";
import "../style/Register.css"; // Asegúrate de tener este archivo

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    password1: "",
    password2: "",
  });

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password1 !== formData.password2) {
      toast.warn("Las contraseñas no coinciden");
      return;
    }

    try {
      await axios.post(`${API_URL}/v1/register/`, {
        username: formData.username,

        password: formData.password1,
      });

      toast.success("✅ Usuario registrado correctamente");
      navigate("/login");
    } catch (err) {
      toast.error("❌ No se pudo registrar. ¿El usuario ya existe?");
      console.error(err);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Crear cuenta</h2>
        <form onSubmit={handleRegister} className="register-form">
          <input name="username" placeholder="Usuario" onChange={handleChange} required />
          <input name="first_name" placeholder="Nombre" onChange={handleChange} required />
          <input name="last_name" placeholder="Apellido" onChange={handleChange} required />
          <input type="email" name="email" placeholder="Correo electrónico" onChange={handleChange} required />
          <input type="password" name="password1" placeholder="Contraseña" onChange={handleChange} required />
          <input type="password" name="password2" placeholder="Repetir contraseña" onChange={handleChange} required />
          <button type="submit" className="register-btn">Registrarse</button>
        </form>
      </div>
    </div>
  );
};

export default Register;

