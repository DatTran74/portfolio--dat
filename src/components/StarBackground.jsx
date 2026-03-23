import { useEffect, useState } from 'react'

const StarBackground = () => {
  const createStars = (viewportWidth, viewportHeight) => {
    const number = Math.min(220, Math.floor((viewportWidth * viewportHeight) / 2000))
    const newStars = []

    for (let i = 0; i < number; i++) {
      newStars.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.5,
        animationDuration: Math.random() * 4 + 2,
      })
    }

    return newStars
  }

  const createMeteors = () => {
    const number = 4
    const newMeteors = []

    for (let i = 0; i < number; i++) {
      newMeteors.push({
        id: i,
        size: Math.random() * 2 + 1,
        x: Math.random() * 100,
        y: Math.random() * 20,
        delay: Math.random() * 15,
        animationDuration: Math.random() * 3 + 3,
      })
    }

    return newMeteors
  }

  const [stars, setStars] = useState(() => {
    if (typeof window === 'undefined') return []
    return createStars(window.innerWidth, window.innerHeight)
  })

  const [meteors, setMeteors] = useState(() => {
    if (typeof window === 'undefined') return []
    return createMeteors()
  })

  useEffect(() => {
    const handleResize = () => {
      setStars(createStars(window.innerWidth, window.innerHeight))
      setMeteors(createMeteors())
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])
 


  return (
    <div className='fixed inset-0 overflow-hidden pointer-events-none z-0'>
      {stars.map((star) => (
        <div
          key={star.id}
          className='star animate-pulse-subtle'
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDuration: `${star.animationDuration}s`,
          }}
        />
      ))}

      {meteors.map((meteor) => (
        <div
          key={meteor.id}
          className='meteor animate-meteor'
          style={{
            left: `${meteor.x}%`,
            top: `${meteor.y}%`,
            width: meteor.size *50 +"px",
            height: meteor.size *2 + "px",
            animationDelay: `${meteor.delay}s`,
            animationDuration: `${meteor.animationDuration}s`,
          }}
        />
      ))}

    </div>
  )
}

export default StarBackground