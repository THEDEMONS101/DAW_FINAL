import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { cerrarSesion, esAdmin, getRol, getUsername } from "../auth";
import logo from "../assets/logo-uncp.png";
import StudentModal from "../components/StudentModal";
import ConfirmModal from "../components/ConfirmModal";
import Toast from "../components/Toast";
import { IconSearch, IconPlus, IconEdit, IconTrash, IconLogout, IconUsers, IconBook, IconShield, IconLock } from "../components/Icons";

const iniciales = (e) => `${e.nombres?.[0] || ""}${e.apellidos?.[0] || ""}`.toUpperCase();

export default function Students() {
  const [lista, setLista] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [modal, setModal] = useState({ abierto: false, estudiante: null });
  const [errorModal, setErrorModal] = useState("");
  const [aEliminar, setAEliminar] = useState(null);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();
  const admin = esAdmin();

  const avisar = (tipo, texto) => {
    setToast({ tipo, texto });
    setTimeout(() => setToast(null), 3000);
  };

  const cargar = async () => {
    try {
      const { data } = await api.get("/students");
      setLista(data);
    } catch {
      avisar("error", "No se pudo cargar la lista de estudiantes");
    }
  };

  useEffect(() => { cargar(); }, []);

  const filtrada = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return lista;
    return lista.filter((e) =>
      [e.codigo, e.dni, e.nombres, e.apellidos, e.correo, e.carreraProfesional]
        .some((v) => (v || "").toLowerCase().includes(q)));
  }, [lista, busqueda]);

  const carreras = new Set(lista.map((e) => e.carreraProfesional)).size;

  const abrirNuevo = () => { setErrorModal(""); setModal({ abierto: true, estudiante: null }); };
  const abrirEditar = (e) => { setErrorModal(""); setModal({ abierto: true, estudiante: e }); };
  const cerrarModal = () => setModal({ abierto: false, estudiante: null });

  const guardar = async (form) => {
    try {
      if (modal.estudiante?.id) {
        await api.put(`/students/${modal.estudiante.id}`, form);
        avisar("ok", "Estudiante actualizado correctamente");
      } else {
        await api.post("/students", form);
        avisar("ok", "Estudiante registrado correctamente");
      }
      cerrarModal();
      cargar();
    } catch (err) {
      setErrorModal(err.response?.data?.error || "No se pudo guardar el estudiante");
    }
  };

  const eliminar = async () => {
    try {
      await api.delete(`/students/${aEliminar.id}`);
      avisar("ok", "Estudiante eliminado");
      setAEliminar(null);
      cargar();
    } catch (err) {
      setAEliminar(null);
      avisar("error", err.response?.status === 403 ? "No tienes permisos para eliminar" : "No se pudo eliminar");
    }
  };

  const salir = () => { cerrarSesion(); navigate("/login"); };

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-brand">
          <img src={logo} alt="UNCP" />
          <div>
            <strong>Sistema de Estudiantes</strong>
            <span>Facultad de Ingeniería de Sistemas · UNCP</span>
          </div>
        </div>
        <div className="topbar-user">
          <div className="user-chip">
            <span className="avatar sm">{getUsername()[0]?.toUpperCase()}</span>
            <div>
              <b>{getUsername()}</b>
              <span className={`badge ${admin ? "gold" : "blue"}`}>{admin ? "Administrador" : "Estudiante"}</span>
            </div>
          </div>
          <button className="btn ghost" onClick={salir}><IconLogout /> <span className="hide-sm">Salir</span></button>
        </div>
      </header>

      <main className="container">
        <section className="stats">
          <div className="stat"><span className="stat-icon"><IconUsers /></span><div><b>{lista.length}</b><small>Estudiantes registrados</small></div></div>
          <div className="stat"><span className="stat-icon"><IconBook /></span><div><b>{carreras}</b><small>Carreras profesionales</small></div></div>
          <div className="stat"><span className="stat-icon"><IconShield /></span><div><b>{getRol() === "ADMIN" ? "Admin" : "Estudiante"}</b><small>{admin ? "Puedes crear, editar y eliminar" : "Puedes crear y editar"}</small></div></div>
        </section>

        <section className="card">
          <div className="toolbar">
            <div className="search">
              <IconSearch />
              <input placeholder="Buscar por nombre, código, DNI, correo..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
            </div>
            <button className="btn primary" onClick={abrirNuevo}><IconPlus /> Nuevo estudiante</button>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Estudiante</th><th>Código</th><th>DNI</th><th>Correo</th><th>Carrera</th><th className="right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtrada.length === 0 && (
                  <tr><td colSpan="6" className="vacio">{lista.length === 0 ? "Aún no hay estudiantes registrados" : "Sin resultados para tu búsqueda"}</td></tr>
                )}
                {filtrada.map((s) => (
                  <tr key={s.id}>
                    <td data-label="Estudiante">
                      <div className="person">
                        <span className="avatar">{iniciales(s)}</span>
                        <div><b>{s.nombres}</b><small>{s.apellidos}</small></div>
                      </div>
                    </td>
                    <td data-label="Código">{s.codigo}</td>
                    <td data-label="DNI">{s.dni}</td>
                    <td data-label="Correo">{s.correo}</td>
                    <td data-label="Carrera"><span className="badge soft">{s.carreraProfesional}</span></td>
                    <td data-label="Acciones" className="right">
                      <div className="row-actions">
                        <button className="btn sm" onClick={() => abrirEditar(s)}><IconEdit /> Editar</button>
                        {admin ? (
                          <button className="btn sm danger" onClick={() => setAEliminar(s)}><IconTrash /> Eliminar</button>
                        ) : (
                          <span className="locked" title="Solo los administradores pueden eliminar"><IconLock /></span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer className="footer">© 2026 Universidad Nacional del Centro del Perú · Facultad de Ingeniería de Sistemas · Huancayo</footer>

      <StudentModal key={modal.estudiante?.id ?? (modal.abierto ? "nuevo" : "cerrado")}
        abierto={modal.abierto} estudiante={modal.estudiante} onClose={cerrarModal} onSave={guardar} error={errorModal} />
      <ConfirmModal estudiante={aEliminar} onCancel={() => setAEliminar(null)} onConfirm={eliminar} />
      <Toast toast={toast} />
    </div>
  );
}
