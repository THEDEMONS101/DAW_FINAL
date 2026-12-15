import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const [modo, setModo] = useState("login");
  const [form, setForm] = useState({ username: "", password: "" });
  const [msg, setMsg] = useState({ tipo: "", texto: "" });
  const navigate = useNavigate();

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setMsg({ tipo: "", texto: "" });
    try {
      if (modo === "register") {
        await api.post("/register", form);
        setMsg({ tipo: "ok", texto: "Usuario registrado. Ahora inicia sesión." });
        setModo("login");
      } else {
        const { data } = await api.post("/login", form);
        localStorage.setItem("token", data.token);
        localStorage.setItem("username", data.username);
        navigate("/students");
      }
    } catch (err) {
      setMsg({ tipo: "error", texto: err.response?.data?.error || "Error de conexión con el servidor" });
    }
  };

  return (
    <div className="auth-wrap">
      <form className="card auth-card" onSubmit={enviar}>
        <h1>{modo === "login" ? "Iniciar sesión" : "Crear cuenta"}</h1>
        <p className="sub">Sistema de Estudiantes · UNCP</p>
        <input name="username" placeholder="Usuario" value={form.username} onChange={cambiar} required />
        <input name="password" type="password" placeholder="Contraseña" value={form.password} onChange={cambiar} required />
        {msg.texto && <div className={`alert ${msg.tipo}`}>{msg.texto}</div>}
        <button className="btn primary" type="submit">
          {modo === "login" ? "Ingresar" : "Registrarme"}
        </button>
        <button type="button" className="link" onClick={() => setModo(modo === "login" ? "register" : "login")}>
          {modo === "login" ? "¿No tienes cuenta? Regístrate" : "¿Ya tienes cuenta? Inicia sesión"}
        </button>
      </form>
    </div>
  );
}
