import React, { useMemo, useCallback, useState } from 'react'
import LazyImage from './LazyImage'
import UserProfile from './UserProfile'
import UserListSkeleton from './UserListSkeleton'
import { useDebounce } from '../hooks/useDebounce'
import { useUserSearch } from '../hooks/useUserSearch'

const UserList = React.memo(function UserList({ value: filters, onChange }) {
  const [selectedUserId, setSelectedUserId] = useState(null)
  const debouncedFilters = useDebounce(filters, 300)
  const { loading, items, total, loadError } = useUserSearch(debouncedFilters)

  const setQuery = useCallback((q) => {
    onChange({ ...filters, query: String(q ?? ''), page: 1 })
  }, [filters, onChange])
  
  const setPageSize = useCallback((n) => onChange({ ...filters, pageSize: Number(n), page: 1 }), [filters, onChange])
  
  const goTo = useCallback((p) => p > 0 && onChange({ ...filters, page: p }), [filters, onChange])

  const pageSizeOptions = useMemo(() => [5, 10, 20], [])

  const totalPages = useMemo(() => {
    return Math.ceil(total / debouncedFilters.pageSize)
  }, [total, debouncedFilters.pageSize])

  const handleUserClick = useCallback((userId) => {
    setSelectedUserId(userId)
  }, [])

  const handleCloseProfile = useCallback(() => {
    setSelectedUserId(null)
  }, [])

  const userListItems = useMemo(() => {
    return items.map(u => (
      <li 
        key={u.id} 
        style={{
          listStyle: 'none', 
          padding: '10px 12px', 
          borderBottom: '1px solid #f2f2f2', 
          display: 'flex', 
          alignItems: 'center', 
          gap: 10,
          cursor: 'pointer',
          transition: 'background-color 0.2s'
        }}
        onClick={() => handleUserClick(u.id)}
        onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f9fa'}
        onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
      >
        <LazyImage
          src={u.avatar}
          alt=""
          name={u.name}
          style={{width: 32, height: 32, borderRadius: '50%', objectFit: 'cover'}}
        />
        <span>{u.name}</span>
      </li>
    ))
  }, [items, handleUserClick])

  return (
    <section>
      <div style={{
        display: 'flex', 
        gap: '16px', 
        alignItems: 'center', 
        margin: '16px 0', 
        flexWrap: 'wrap',
        background: '#f9f9f9',
        padding: '20px',
        borderRadius: '12px',
        border: '1px solid #e1e5e9'
      }}>
        <label style={{flex: '1 1 280px', minWidth: '280px'}}>
          <span style={{display: 'block', marginBottom: '6px', fontWeight: '500', color: '#374151'}}>
            Buscar usuario
          </span>
          <div style={{position: 'relative'}}>
            <div style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#9ca3af',
              fontSize: '16px',
              pointerEvents: 'none',
              zIndex: 1
            }}>
              🔍
            </div>
            <input
              value={filters.query}
              onChange={(e) => setQuery(e.target.value)}
              type="search"
              placeholder="Escribe un nombre... (ej. John)"
              style={{
                width: '100%', 
                padding: '10px 12px 10px 40px', 
                border: '2px solid #e1e5e9', 
                borderRadius: '8px',
                fontSize: '14px',
                transition: 'border-color 0.2s',
                outline: 'none'
              }}
              onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
              onBlur={(e) => e.target.style.borderColor = '#e1e5e9'}
            />
          </div>
        </label>

        <label style={{minWidth: '120px'}}>
          <span style={{display: 'block', marginBottom: '6px', fontWeight: '500', color: '#374151'}}>
            Por página
          </span>
          <select
            value={filters.pageSize}
            onChange={(e) => setPageSize(e.target.value)}
            style={{
              padding: '10px 12px', 
              borderRadius: '8px', 
              border: '2px solid #e1e5e9',
              fontSize: '14px',
              background: 'white',
              minWidth: '80px'
            }}
          >
            {pageSizeOptions.map(size => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </label>

        <div style={{
          marginLeft: 'auto',
          textAlign: 'right',
          minWidth: '120px'
        }}>
          <div style={{fontSize: '14px', color: '#6b7280'}}>
            <strong style={{color: '#1f2937', fontSize: '18px'}}>{total}</strong> resultados
          </div>
          {loading && (
            <div style={{fontSize: '12px', color: '#3b82f6', marginTop: '4px'}}>
              Buscando...
            </div>
          )}
        </div>
      </div>

      {loadError && (
        <p style={{color: '#b00', margin: '8px 0'}}>Error al cargar usuarios: {loadError}</p>
      )}

      {loading ? (
        <UserListSkeleton count={debouncedFilters.pageSize} />
      ) : (
        <ul style={{border: '1px solid #eee', borderRadius: 8, padding: 0, margin: 0, minHeight: 52}}>
          {userListItems}
          {!loadError && items.length === 0 && (
            <li style={{listStyle: 'none', padding: 12, color: '#777'}}>Sin resultados</li>
          )}
        </ul>
      )}

      <nav style={{
        display: 'flex', 
        gap: '12px', 
        justifyContent: 'center', 
        alignItems: 'center',
        marginTop: '24px',
        padding: '16px',
        background: '#f9f9f9',
        borderRadius: '12px',
        border: '1px solid #e1e5e9'
      }}>
        <button 
          disabled={debouncedFilters.page <= 1} 
          onClick={() => goTo(debouncedFilters.page - 1)}
          style={{
            padding: '8px 16px',
            borderRadius: '6px',
            border: '1px solid #d1d5db',
            background: debouncedFilters.page <= 1 ? '#f3f4f6' : '#ffffff',
            color: debouncedFilters.page <= 1 ? '#9ca3af' : '#374151',
            cursor: debouncedFilters.page <= 1 ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          ← Anterior
        </button>
        
        <span style={{
          padding: '8px 12px',
          background: '#3b82f6',
          color: 'white',
          borderRadius: '6px',
          fontSize: '14px',
          fontWeight: '500',
          minWidth: '100px',
          textAlign: 'center'
        }}>
          {debouncedFilters.page} / {String(totalPages)}
        </span>
        
        <button 
          disabled={debouncedFilters.page >= totalPages} 
          onClick={() => goTo(debouncedFilters.page + 1)}
          style={{
            padding: '8px 16px',
            borderRadius: '6px',
            border: '1px solid #d1d5db',
            background: debouncedFilters.page >= totalPages ? '#f3f4f6' : '#ffffff',
            color: debouncedFilters.page >= totalPages ? '#9ca3af' : '#374151',
            cursor: debouncedFilters.page >= totalPages ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          Siguiente →
        </button>
      </nav>
      
      <UserProfile userId={selectedUserId} onClose={handleCloseProfile} />
    </section>
  )
})

export default UserList