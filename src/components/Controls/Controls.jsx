import React from 'react'
import LoadingIndicator from '../LoadingIndicator/LoadingIndicator'
import './Controls.css'

function Controls ({ onSolve, onNewGame, solving, solved }) {
  return (
    <div className='controls'>
      <button
        className={`btn btn--danger ${solving ? 'btn--solving' : ''} ${
          solved ? 'btn--disabled' : ''
        }`}
        onClick={onSolve}
        disabled={solving || solved}
      >
        {solving ? (
          <>
            Solving
            <LoadingIndicator />
          </>
        ) : (
          'Give Up & Watch Solution'
        )}
      </button>

      <button
        className={`btn btn--success ${solving ? 'btn--disabled' : ''}`}
        onClick={onNewGame}
        disabled={solving}
      >
        New Game
      </button>
    </div>
  )
}

export default Controls
