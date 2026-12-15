export default function ConfirmModal({ estudiante, onCancel, onConfirm }) {
  if (!estudiante) return null;
  return (
    <div className="overlay" onClick={onCancel}>
      <div className="modal modal-sm" onClick={(e) => e.stopPropagation()}>
        <h3>Eliminar estudiante</h3>
        <p className="muted">
          ¿Seguro que deseas eliminar a <strong>{estudiante.nombres} {estudiante.apellidos}</strong> (código {estudiante.codigo})?
          Esta acción no se puede deshacer.
        </p>
        <div className="modal-actions">
          <button className="btn" onClick={onCancel}>Cancelar</button>
          <button className="btn danger" onClick={onConfirm}>Sí, eliminar</button>
        </div>
      </div>
    </div>
  );
}
