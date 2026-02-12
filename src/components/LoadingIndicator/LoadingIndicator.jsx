import React, { useState, useEffect } from 'react'
import './LoadingIndicator.css'

const VARIANTS = ['dots', 'spinner', 'bounce', 'pulse', 'wave']

function LoadingIndicator ({ variant }) {
  // If no variant provided, randomly select one on mount
  const [randomVariant] = useState(
    () => VARIANTS[Math.floor(Math.random() * VARIANTS.length)]
  )
  const selectedVariant = variant || randomVariant

  switch (selectedVariant) {
    case 'dots':
      return <DotsAnimation />
    case 'spinner':
      return <SpinnerAnimation />
    case 'bounce':
      return <BounceAnimation />
    case 'pulse':
      return <PulseAnimation />
    case 'wave':
      return <WaveAnimation />
    default:
      return <DotsAnimation />
  }
}

// 1. Cycling dots: . → .. → ...
function DotsAnimation () {
  const [dots, setDots] = useState('.')

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => {
        if (prev === '.') return '..'
        if (prev === '..') return '...'
        return '.'
      })
    }, 400)
    return () => clearInterval(interval)
  }, [])

  return <span className='loading-dots'>{dots}</span>
}

// 2. Spinning circle
function SpinnerAnimation () {
  return (
    <span className='loading-spinner'>
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='3'
      >
        <circle cx='12' cy='12' r='10' strokeOpacity='0.3' />
        <path d='M12 2a10 10 0 0 1 10 10' strokeLinecap='round' />
      </svg>
    </span>
  )
}

// 3. Bouncing dots (like typing indicator)
function BounceAnimation () {
  return (
    <span className='loading-bounce'>
      <span className='loading-bounce__dot' style={{ animationDelay: '0s' }} />
      <span
        className='loading-bounce__dot'
        style={{ animationDelay: '0.15s' }}
      />
      <span
        className='loading-bounce__dot'
        style={{ animationDelay: '0.3s' }}
      />
    </span>
  )
}

// 4. Pulsing text
function PulseAnimation () {
  return <span className='loading-pulse'>...</span>
}

// 5. Wave dots (sequential fade)
function WaveAnimation () {
  return (
    <span className='loading-wave'>
      <span className='loading-wave__dot' style={{ animationDelay: '0s' }} />
      <span className='loading-wave__dot' style={{ animationDelay: '0.2s' }} />
      <span className='loading-wave__dot' style={{ animationDelay: '0.4s' }} />
    </span>
  )
}

export default LoadingIndicator
