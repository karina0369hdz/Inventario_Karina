import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function ListPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const res = await fetch('/api/inventario');
      const data = await res.json();
      setItems(data);
    } catch (e) {
      setError('No se pudo cargar el inventario');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <div className="text-center mt-5"><div className="spinner-border" role="status"></div><p>Cargando...</p></div>;
  if (error) return <div className="alert alert-danger text-center mt-3">{error}</div>;

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fw-bold">Inventario</h1>
        <Link to="/nuevo" className="btn btn-primary">
          <i className="bi bi-plus-circle"></i> Nuevo
        </Link>
      </div>

      <div className="card shadow-lg">
        <div className="card-body p-0">
          <table className="table table-hover mb-0">
            <thead className="table-dark">
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Nombre</th>
                <th scope="col">Cantidad</th>
                <th scope="col">Precio</th>
                <th scope="col" className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {items.length > 0 ? (
                items.map((i) => (
                  <tr key={i.id}>
                    <td>{i.id}</td>
                    <td>{i.nombre}</td>
                    <td>{i.cantidad}</td>
                    <td>${Number(i.precio).toFixed(2)}</td>
                    <td className="text-center">
                      <Link to={`/editar/${i.id}`} className="btn btn-warning btn-sm me-2">
                        Editar
                      </Link>
                      <Link to={`/eliminar/${i.id}`} className="btn btn-danger btn-sm">
                        Eliminar
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center p-4">No hay productos en el inventario</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
