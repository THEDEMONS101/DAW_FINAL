import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { guardarSesion } from "../auth";
import logo from "../assets/logo-uncp.png";
import { IconEye, IconShield, IconUsers, IconBook } from "../components/Icons";

export default function Login() {
  const [modo, setModo] = useState("login");
  const [form, setForm] = useState({ username: "", password: "" });
  const [ver, setVer] = useState(false);
  const [msg, setMsg] = useState({ tipo: "", texto: "" });
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setMsg({ tipo: "", texto: "" });
    setCargando(true);
    try {
      if (modo === "register") {
        await api.post("/register", form);
        setMsg({ tipo: "ok", texto: "Cuenta de estudiante creada. Ya puedes iniciar sesión." });
        setModo("login");
        setForm({ username: form.username, password: "" });
      } else {
        const { data } = await api.post("/login", form);
        guardarSesion(data);
        navigate("/students");
      }
    } catch (err) {
      setMsg({ tipo: "error", texto: err.response?.data?.error || "No se pudo conectar con el servidor" });
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="login-page">
      <aside className="brand-panel">
        <img src={logo} alt="Escudo UNCP" className="brand-logo" />
        <h1>Universidad Nacional<br />del Centro del Perú</h1>
        <p className="brand-fac">Facultad de Ingeniería de Sistemas</p>
        <ul className="brand-list">
          <li><IconUsers /> Gestión de estudiantes</li>
          <li><IconShield /> Acceso seguro con JWT</li>
          <li><IconBook /> Desarrollo de Aplicaciones Web</li>
        </ul>
        <small>Huancayo · Perú</small>
      </aside>

      <main className="form-panel">
        <form className="login-card" onSubmit={enviar}>
          <div className="tabs">
            <button type="button" className={modo === "login" ? "tab active" : "tab"} onClick={() => setModo("login")}>Ingresar</button>
            <button type="button" className={modo === "register" ? "tab active" : "tab"} onClick={() => setModo("register")}>Crear cuenta</button>
          </div>

          <h2>{modo === "login" ? "Bienvenido" : "Cuenta de estudiante"}</h2>
          <p className="muted">
            {modo === "login"
              ? "Ingresa con tu usuario para continuar."
              : "Las cuentas nuevas son de tipo estudiante. Las cuentas administrador las asigna el sistema."}
          </p>

          <label>Usuario
            <input name="username" value={form.username} onChange={cambiar} autoComplete="username" required />
          </label>
          <label>Contraseña
            <div className="pass">
              <input name="password" type={ver ? "text" : "password"} value={form.password} onChange={cambiar}
                     autoComplete={modo === "login" ? "current-password" : "new-password"} required />
              <button type="button" className="icon-btn" onClick={() => setVer(!ver)} aria-label="Mostrar contraseña"><IconEye /></button>
            </div>
          </label>

          {msg.texto && <div className={`alert ${msg.tipo}`}>{msg.texto}</div>}

          <button className="btn primary block" type="submit" disabled={cargando}>
            {cargando ? "Procesando..." : modo === "login" ? "Iniciar sesión" : "Registrarme"}
          </button>
        </form>
      </main>
    </div>
  );
}
