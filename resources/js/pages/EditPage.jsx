import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

export default function EditPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState({ nombre: '', cantidad: 0, precio: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Cargar datos existentes
  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch(`/api/inventario/${id}`);
        if (!res.ok) throw new Error('Error al cargar el registro');
        const data = await res.json();

        setForm({
          nombre: data.nombre || '',
          cantidad: Number(data.cantidad) || 0,
          precio: Number(data.precio) || 0,
        });
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  // Actualizar datos
  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(`/api/inventario/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Error al actualizar el registro');
      nav('/');
    } catch (e) {
      setError(e.message);
    }
  };

  if (loading) return <p>Cargando...</p>;

  return (
    <div style={{ padding: 24 }}>
      <h1>Editar producto #{id}</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={submit}>
        <div>
          <label>Nombre: </label>
          <input
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            required
          />
        </div>
        <div>
          <label>Cantidad: </label>
          <input
            type="number"
            value={form.cantidad}
            onChange={(e) =>
              setForm({ ...form, cantidad: Number(e.target.value) })
            }
            min="0"
            required
          />
        </div>
        <div>
          <label>Precio: </label>
          <input
            type="number"
            step="0.01"
            value={form.precio}
            onChange={(e) =>
              setForm({ ...form, precio: Number(e.target.value) })
            }
            min="0"
            required
          />
        </div>
        <button type="submit">Actualizar</button>
        <span style={{ marginLeft: 12 }}>
          <Link to="/">Cancelar</Link>
        </span>
      </form>
    </div>
  );
}
