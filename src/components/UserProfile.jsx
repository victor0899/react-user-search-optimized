import React, { useEffect, useState } from 'react'
import http from '../lib/http'
import LazyImage from './LazyImage'
import UserProfileSkeleton from './UserProfileSkeleton'

const UserProfile = React.memo(function UserProfile({ userId, onClose }) {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!userId) return
    
    const loadProfile = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await http.get(`/users/${userId}`)
        setProfile(res.data)
      } catch (e) {
        setError(e?.message || String(e))
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [userId])

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  if (!userId) return null

  return (
    <div 
      style={{
        position: 'fixed', 
        inset: 0, 
        background: 'rgba(0,0,0,0.5)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        zIndex: 1000
      }}
      onClick={handleOverlayClick}
    >
      <div style={{
        background: 'white',
        borderRadius: 12,
        padding: 24,
        maxWidth: 400,
        width: '90%',
        maxHeight: '80vh',
        overflow: 'auto',
        position: 'relative'
      }}>
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            background: 'none',
            border: 'none',
            fontSize: 24,
            cursor: 'pointer',
            color: '#666'
          }}
        >
          ×
        </button>

        {loading && <UserProfileSkeleton />}
        {error && <p style={{color: '#b00'}}>Error: {error}</p>}
        {profile && (
          <div style={{paddingRight: 20}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20}}>
              <LazyImage
                src={profile.image}
                alt=""
                name={`${profile.firstName} ${profile.lastName}`}
                style={{width: 80, height: 80, borderRadius: '50%', objectFit: 'cover'}}
              />
              <div>
                <h2 style={{margin: 0, fontSize: 24}}>{profile.firstName} {profile.lastName}</h2>
                <p style={{margin: '4px 0', color: '#666'}}>{profile.email}</p>
              </div>
            </div>
            
            <div style={{display: 'grid', gap: 12}}>
              <div><strong>Teléfono:</strong> {profile.phone}</div>
              <div><strong>Edad:</strong> {profile.age} años</div>
              <div><strong>Género:</strong> {profile.gender}</div>
              <div><strong>Universidad:</strong> {profile.university}</div>
              <div><strong>Compañía:</strong> {profile.company?.name}</div>
              <div><strong>Título:</strong> {profile.company?.title}</div>
              <div><strong>Dirección:</strong> {profile.address?.city}, {profile.address?.state}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
})

export default UserProfile