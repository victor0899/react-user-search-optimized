import React, { useEffect, useState, useRef } from 'react'

const LazyImage = React.memo(function LazyImage({ src, alt, name, style }) {
  const [imageSrc, setImageSrc] = useState(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const imgRef = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && src && !imageSrc) {
          setImageSrc(src)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (imgRef.current) {
      observer.observe(imgRef.current)
    }

    return () => observer.disconnect()
  }, [src, imageSrc])

  const handleLoad = () => {
    setIsLoaded(true)
  }

  const getInitials = () => {
    return name.split(' ').slice(0,2).map(s => s[0]?.toUpperCase() || '').join('')
  }

  return (
    <div ref={imgRef} style={style}>
      {imageSrc && (
        <img
          src={imageSrc}
          alt={alt}
          onLoad={handleLoad}
          style={{
            ...style,
            display: isLoaded ? 'block' : 'none'
          }}
        />
      )}
      {(!isLoaded || !imageSrc) && (
        <span style={{
          display: 'inline-grid',
          placeItems: 'center',
          ...style,
          background: '#f3f3f3',
          fontSize: 12
        }}>
          {getInitials()}
        </span>
      )}
    </div>
  )
})

export default LazyImage