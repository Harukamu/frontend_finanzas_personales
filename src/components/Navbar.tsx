import { useNavigate } from "react-router-dom";
import { getToken, removeToken } from "../utils/token";
import "./Navbar.css";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { IoIosMoon, IoIosSunny } from "react-icons/io";

const Navbar = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useContext(ThemeContext);
  const token = getToken();

  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span className="logo" onClick={() => navigate("/")}>
          Finanzas Personales
        </span>
      </div>
      <div className="navbar-right">
        {token ? (
          <>
            <button onClick={() => navigate("/dashboard")}>Dashboard</button>
            <button onClick={() => navigate("/ranking")}>Ranking</button>
            <button
              onClick={toggleTheme}
              title="Cambiar tema"
              className="theme-toggle-btn"
            >
              {theme === "light" ? <IoIosMoon size={20} /> : <IoIosSunny size={20} />}
            </button>
            <button onClick={handleLogout}>Cerrar sesión</button>
          </>
        ) : (
          <>
            <button onClick={() => navigate("/login")}>Iniciar sesión</button>
            <button onClick={() => navigate("/register")}>Registrarse</button>
            <button
              onClick={toggleTheme}
              title="Cambiar tema"
              className="theme-toggle-btn"
            >
              {theme === "light" ? <IoIosMoon size={20} /> : <IoIosSunny size={20} />}
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
