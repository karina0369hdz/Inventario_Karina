import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function CreatePage() {
  const nav = useNavigate()
  const [form, setForm] = useState({ nombre: '', cantidad: 0, precio: 0 })
  const [error, setError] = useState('')

  const submit = async e => {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch('/api/inventario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) throw new Error('Error al crear')
      nav('/')
    } catch (e) {
      setError(e.message)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '8px 10px',
    marginTop: '4px',
    marginBottom: '12px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    fontSize: '16px',
  }

  const labelStyle = {
    fontWeight: 'bold',
    fontSize: '14px',
  }

  const buttonStyle = {
    padding: '10px 20px',
    backgroundColor: '#4CAF50',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
  }

  const cancelStyle = {
    marginLeft: '12px',
    color: '#555',
    textDecoration: 'none',
    fontSize: '16px',
  }

  return (
    <div style={{ padding: 24, maxWidth: 500, margin: '0 auto', backgroundColor: '#f9f9f9', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <h1 style={{ textAlign: 'center', marginBottom: 24 }}>Nuevo producto</h1>
      <form onSubmit={submit}>
        <div>
          <label style={labelStyle}>Nombre:</label>
          <input
            style={inputStyle}
            value={form.nombre}
            onChange={e => setForm({ ...form, nombre: e.target.value })}
            required
          />
        </div>
        <div>
          <label style={labelStyle}>Cantidad:</label>
          <input
            type="number"
            style={inputStyle}
            value={form.cantidad}
            onChange={e => setForm({ ...form, cantidad: Number(e.target.value) })}
            min="0"
            required
          />
        </div>
        <div>
          <label style={labelStyle}>Precio:</label>
          <input
            type="number"
            step="0.01"
            style={inputStyle}
            value={form.precio}
            onChange={e => setForm({ ...form, precio: Number(e.target.value) })}
            min="0"
            required
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <button type="submit" style={buttonStyle}>Guardar</button>
          <Link to="/" style={cancelStyle}>Cancelar</Link>
        </div>
      </form>
      {error && <p style={{ color: 'red', marginTop: 12 }}>{error}</p>}
    </div>
  )
}

