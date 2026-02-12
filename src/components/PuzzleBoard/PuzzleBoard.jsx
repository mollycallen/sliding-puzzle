import React from 'react'
import Tile from '../Tile/Tile'
import './PuzzleBoard.css'

function PuzzleBoard ({
  board,
  onTileClick,
  highlightedTile,
  celebratingTiles,
  solving
}) {
  return (
    <div className='puzzle-board'>
      {board.map((row, r) =>
        row.map((value, c) => {
          const index = r * 3 + c
          return (
            <Tile
              key={`${r}-${c}`}
              value={value}
              onClick={() => onTileClick(r, c)}
              isCelebrating={celebratingTiles.has(index)}
              isHighlighted={highlightedTile === index}
              isSolving={solving}
            />
          )
        })
      )}
    </div>
  )
}

export default PuzzleBoard
