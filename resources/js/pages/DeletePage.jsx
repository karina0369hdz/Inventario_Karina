import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

export default function DeletePage() {
  const { id } = useParams();
  const nav = useNavigate();

  const eliminar = async () => {
    if (!confirm("¿Deseas eliminar este producto?")) return;
    try {
      const res = await fetch(`/api/inventario/${id}`, {
        method: "DELETE",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Error al eliminar");
      nav("/");
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card shadow-lg p-4" style={{ maxWidth: "500px", width: "100%" }}>
        <div className="card-body text-center">
          <h2 className="text-danger mb-3">
            <i className="bi bi-exclamation-triangle-fill"></i> Eliminar Producto
          </h2>
          <p className="fw-bold text-muted">ID: {id}</p>
          <p className="text-secondary mb-4">Esta acción no se puede deshacer. ¿Estás seguro de que deseas eliminar este producto?</p>
          <div className="d-flex justify-content-center gap-3">
            <button className="btn btn-danger px-4" onClick={eliminar}>
              <i className="bi bi-trash"></i> Eliminar
            </button>
            <Link className="btn btn-secondary px-4" to="/">
              <i className="bi bi-arrow-left-circle"></i> Cancelar
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
