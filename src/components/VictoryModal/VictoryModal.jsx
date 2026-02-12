import React from 'react'
import { formatTime } from '../../utils/timeUtils'
import './VictoryModal.css'

function VictoryModal ({ elapsedTime, isNewRecord, onPlayAgain }) {
  return (
    <div className='victory-overlay'>
      <div className='victory-modal'>
        <h2 className='victory-modal__title'>🎉 Congratulations! 🎉</h2>
        <p className='victory-modal__subtitle'>You solved the puzzle!</p>
        <p
          className={`victory-modal__time ${
            isNewRecord ? 'victory-modal__time--record' : ''
          }`}
        >
          Time: {formatTime(elapsedTime)}
          {isNewRecord && ' — NEW RECORD!'}
        </p>
        <button className='victory-modal__btn' onClick={onPlayAgain}>
          Play Again
        </button>
      </div>
    </div>
  )
}

export default VictoryModal
