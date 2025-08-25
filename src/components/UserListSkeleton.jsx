import React from 'react'

const SkeletonItem = () => (
  <li style={{
    listStyle: 'none', 
    padding: '10px 12px', 
    borderBottom: '1px solid #f2f2f2', 
    display: 'flex', 
    alignItems: 'center', 
    gap: 10
  }}>
    <div 
      style={{
        width: 32, 
        height: 32, 
        borderRadius: '50%', 
        background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite'
      }}
    />
    <div 
      style={{
        height: 20,
        background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
        borderRadius: 4,
        width: Math.random() > 0.5 ? '120px' : '150px'
      }}
    />
  </li>
)

const UserListSkeleton = ({ count = 5 }) => {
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
      <ul style={{border: '1px solid #eee', borderRadius: 8, padding: 0, margin: 0, minHeight: 52}}>
        {Array.from({ length: count }, (_, i) => (
          <SkeletonItem key={i} />
        ))}
      </ul>
    </>
  )
}

export default UserListSkeleton