import React from 'react'
import Timer from '../Timer/Timer'
import './Header.css'

function Header ({ elapsedTime, isRunning, bestTime }) {
  return (
    <header className='header'>
      <div className='header__brand'>
        <span className='header__icon' aria-hidden='true'>
          🧩
        </span>
        <h1 className='header__title'>Sliding Puzzle</h1>
      </div>
      <Timer
        elapsedTime={elapsedTime}
        bestTime={bestTime}
        visible={isRunning}
      />
    </header>
  )
}

export default Header
