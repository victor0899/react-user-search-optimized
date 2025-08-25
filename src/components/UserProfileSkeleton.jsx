import React from 'react'

const SkeletonBar = ({ width = '100%', height = '20px', style = {} }) => (
  <div 
    style={{
      height,
      width,
      background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
      backgroundSize: '200% 100%',
      animation: 'shimmer 1.5s infinite',
      borderRadius: '4px',
      ...style
    }}
  />
)

const UserProfileSkeleton = () => {
  return (
    <>
      <style>
        {`
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
        `}
      </style>
      <div style={{paddingRight: 20}}>
        {/* Header con avatar y nombre */}
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20}}>
          <div 
            style={{
              width: 80, 
              height: 80, 
              borderRadius: '50%', 
              background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s infinite'
            }}
          />
          <div>
            <SkeletonBar width="180px" height="24px" style={{marginBottom: '8px'}} />
            <SkeletonBar width="140px" height="16px" />
          </div>
        </div>
        
        {/* Información del perfil */}
        <div style={{display: 'grid', gap: 12}}>
          <SkeletonBar width="120px" height="16px" />
          <SkeletonBar width="100px" height="16px" />
          <SkeletonBar width="80px" height="16px" />
          <SkeletonBar width="160px" height="16px" />
          <SkeletonBar width="140px" height="16px" />
          <SkeletonBar width="110px" height="16px" />
          <SkeletonBar width="180px" height="16px" />
        </div>
      </div>
    </>
  )
}

export default UserProfileSkeleton