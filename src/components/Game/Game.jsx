import React from 'react'
import PuzzleBoard from '../PuzzleBoard/PuzzleBoard'
import VictoryModal from '../VictoryModal/VictoryModal'
import './Game.css'

function Game ({
  board,
  solving,
  highlightedTile,
  celebratingTiles,
  showVictory,
  isNewRecord,
  elapsedTime,
  onTileClick,
  onPlayAgain
}) {
  return (
    <div className='game'>
      <PuzzleBoard
        board={board}
        onTileClick={onTileClick}
        highlightedTile={highlightedTile}
        celebratingTiles={celebratingTiles}
        solving={solving}
      />
      {showVictory && (
        <VictoryModal
          elapsedTime={elapsedTime}
          isNewRecord={isNewRecord}
          onPlayAgain={onPlayAgain}
        />
      )}
    </div>
  )
}

export default Game
