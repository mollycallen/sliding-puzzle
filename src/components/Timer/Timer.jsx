import React from 'react'
import { formatTime } from '../../utils/timeUtils'
import './Timer.css'

function Timer ({ elapsedTime, bestTime, visible }) {
  return (
    <div className={`timer ${visible ? '' : 'timer--faded'}`}>
      <span className='timer__current'>⏱ {formatTime(elapsedTime)}</span>
      {bestTime && (
        <span className='timer__best'>Best: {formatTime(bestTime)}</span>
      )}
    </div>
  )
}

export default Timer
