import { useState } from "react";
import { IconClose } from "./Icons";

const vacio = { codigo: "", dni: "", nombres: "", apellidos: "", correo: "", carreraProfesional: "Ingeniería de Sistemas" };

export default function StudentModal({ abierto, estudiante, onClose, onSave, error }) {
  const [form, setForm] = useState(estudiante || vacio);
  if (!abierto) return null;

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const enviar = (e) => { e.preventDefault(); onSave(form); };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>{estudiante?.id ? "Editar estudiante" : "Registrar estudiante"}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar"><IconClose /></button>
        </div>
        <form className="form-grid" onSubmit={enviar}>
          <label>Código
            <input name="codigo" value={form.codigo} onChange={cambiar} placeholder="Ej. 2019100619G" required />
          </label>
          <label>DNI
            <input name="dni" value={form.dni} onChange={cambiar} placeholder="8 dígitos" maxLength={8} pattern="\d{8}" title="8 dígitos" required />
          </label>
          <label>Nombres
            <input name="nombres" value={form.nombres} onChange={cambiar} required />
          </label>
          <label>Apellidos
            <input name="apellidos" value={form.apellidos} onChange={cambiar} required />
          </label>
          <label className="span2">Correo electrónico
            <input name="correo" type="email" value={form.correo} onChange={cambiar} placeholder="usuario@uncp.edu.pe" required />
          </label>
          <label className="span2">Carrera profesional
            <input name="carreraProfesional" value={form.carreraProfesional} onChange={cambiar} required />
          </label>
          {error && <div className="alert error span2">{error}</div>}
          <div className="modal-actions span2">
            <button type="button" className="btn" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn primary">{estudiante?.id ? "Guardar cambios" : "Registrar"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
