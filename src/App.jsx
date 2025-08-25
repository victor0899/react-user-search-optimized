import React, { useState } from 'react'
import UserList from './components/UserList.jsx'

export default function App() {
  const [filters, setFilters] = useState({
    query: '',
    page: 1,
    pageSize: 10,
  })

  return (
    <main style={{
      maxWidth: '800px', 
      margin: '40px auto', 
      padding: '0 20px', 
      fontFamily: 'system-ui, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
      minHeight: '100vh',
      width: '100%'
    }}>
      <header style={{textAlign: 'center', marginBottom: '32px'}}>
        <h1 style={{margin: '0 0 12px', fontSize: 'clamp(24px, 5vw, 32px)', color: '#2c3e50'}}>
          Listado de usuarios (React)
        </h1>
        <p style={{margin: '0 0 16px', color: '#666', fontSize: '16px'}}>
          Búsqueda y paginación optimizada con DummyJSON
        </p>
      </header>

      <UserList value={filters} onChange={setFilters} />

      <pre style={{marginTop: 16, background: '#f8f8f8', border: '1px solid #eee', padding: 12, borderRadius: 8}}>
        Estado en el padre:
        {JSON.stringify(filters, null, 2)}
      </pre>
    </main>
  )
}
