import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const vacio = { codigo: "", dni: "", nombres: "", apellidos: "", correo: "", carreraProfesional: "" };

export default function Students() {
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState(vacio);
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState({ tipo: "", texto: "" });
  const navigate = useNavigate();

  const cargar = async () => {
    try {
      const { data } = await api.get("/students");
      setLista(data);
    } catch {
      setMsg({ tipo: "error", texto: "No se pudo cargar la lista" });
    }
  };

  useEffect(() => { cargar(); }, []);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const guardar = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/students/${editId}`, form);
        setMsg({ tipo: "ok", texto: "Estudiante actualizado" });
      } else {
        await api.post("/students", form);
        setMsg({ tipo: "ok", texto: "Estudiante registrado" });
      }
      setForm(vacio);
      setEditId(null);
      cargar();
    } catch (err) {
      setMsg({ tipo: "error", texto: err.response?.data?.error || "Error al guardar" });
    }
  };

  const editar = (est) => {
    setEditId(est.id);
    setForm({
      codigo: est.codigo, dni: est.dni, nombres: est.nombres,
      apellidos: est.apellidos, correo: est.correo, carreraProfesional: est.carreraProfesional,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const eliminar = async (id) => {
    if (!window.confirm("¿Eliminar este estudiante?")) return;
    try {
      await api.delete(`/students/${id}`);
      setMsg({ tipo: "ok", texto: "Estudiante eliminado" });
      cargar();
    } catch {
      setMsg({ tipo: "error", texto: "No se pudo eliminar" });
    }
  };

  const cancelar = () => { setForm(vacio); setEditId(null); };

  const salir = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <>
      <header className="topbar">
        <strong>Gestión de Estudiantes</strong>
        <div>
          <span className="user">👤 {localStorage.getItem("username")}</span>
          <button className="btn" onClick={salir}>Cerrar sesión</button>
        </div>
      </header>

      <main className="container">
        <section className="card">
          <h2>{editId ? "Editar estudiante" : "Registrar estudiante"}</h2>
          <form className="grid" onSubmit={guardar}>
            <input name="codigo" placeholder="Código" value={form.codigo} onChange={cambiar} required />
            <input name="dni" placeholder="DNI (8 dígitos)" maxLength={8} value={form.dni} onChange={cambiar} required />
            <input name="nombres" placeholder="Nombres" value={form.nombres} onChange={cambiar} required />
            <input name="apellidos" placeholder="Apellidos" value={form.apellidos} onChange={cambiar} required />
            <input name="correo" type="email" placeholder="Correo electrónico" value={form.correo} onChange={cambiar} required />
            <input name="carreraProfesional" placeholder="Carrera profesional" value={form.carreraProfesional} onChange={cambiar} required />
            <div className="actions">
              <button className="btn primary" type="submit">{editId ? "Actualizar" : "Registrar"}</button>
              {editId && <button type="button" className="btn" onClick={cancelar}>Cancelar</button>}
            </div>
          </form>
          {msg.texto && <div className={`alert ${msg.tipo}`}>{msg.texto}</div>}
        </section>

        <section className="card">
          <h2>Lista de estudiantes ({lista.length})</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Código</th><th>DNI</th><th>Nombres</th><th>Apellidos</th>
                  <th>Correo</th><th>Carrera</th><th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {lista.length === 0 && <tr><td colSpan="7" className="vacio">Sin registros</td></tr>}
                {lista.map((s) => (
                  <tr key={s.id}>
                    <td>{s.codigo}</td><td>{s.dni}</td><td>{s.nombres}</td><td>{s.apellidos}</td>
                    <td>{s.correo}</td><td>{s.carreraProfesional}</td>
                    <td className="acc">
                      <button className="btn sm" onClick={() => editar(s)}>Editar</button>
                      <button className="btn sm danger" onClick={() => eliminar(s.id)}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}
