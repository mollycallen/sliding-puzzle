import React from 'react'
import './Tile.css'

function Tile ({ value, onClick, isCelebrating, isHighlighted, isSolving }) {
  const isEmpty = value === 0

  const className = [
    'tile',
    isEmpty ? 'tile--empty' : '',
    isCelebrating ? 'tile--celebrating' : '',
    isHighlighted ? 'tile--highlighted' : '',
    isSolving ? 'tile--solving' : ''
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={className} onClick={isEmpty ? undefined : onClick}>
      {isEmpty ? '' : value}
    </div>
  )
}

export default Tile
