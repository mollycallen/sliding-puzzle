import React, { useState, useCallback } from 'react'
import Header from './components/Header/Header'
import Controls from './components/Controls/Controls'
import Game from './components/Game/Game'
import { usePuzzle } from './hooks/usePuzzle'
import { useTimer } from './hooks/useTimer'
import { useBestTime } from './hooks/useBestTime'
import './styles/variables.css'
import './styles/animations.css'
import './App.css'

function App () {
  const { elapsedTime, isRunning, start, stop, reset } = useTimer()
  const { bestTime, submitTime } = useBestTime()
  const {
    board,
    solved,
    solving,
    highlightedTile,
    initBoard,
    moveTile,
    autoSolve
  } = usePuzzle()

  const [showVictory, setShowVictory] = useState(false)
  const [isNewRecord, setIsNewRecord] = useState(false)
  const [celebratingTiles, setCelebratingTiles] = useState(new Set())

  const triggerCelebration = useCallback(delay => {
    setTimeout(() => {
      setShowVictory(true)
      for (let i = 0; i < 9; i++)
        setTimeout(
          () => setCelebratingTiles(prev => new Set([...prev, i])),
          i * 50
        )
    }, delay)
  }, [])

  const initGame = useCallback(() => {
    initBoard()
    reset()
    setShowVictory(false)
    setIsNewRecord(false)
    setCelebratingTiles(new Set())
  }, [initBoard, reset])

  const handleTileClick = useCallback(
    (r, c) => {
      start()
      const didSolve = moveTile(r, c)
      if (didSolve) {
        stop()
        setIsNewRecord(submitTime(elapsedTime))
        triggerCelebration(300)
      }
    },
    [start, moveTile, stop, submitTime, elapsedTime, triggerCelebration]
  )

  const handleSolve = useCallback(() => {
    stop()
    // Don't await — let autoSolve run async so UI updates immediately
    autoSolve()
  }, [stop, autoSolve])

  return (
    <div className='app'>
      <Header
        elapsedTime={elapsedTime}
        isRunning={isRunning}
        bestTime={bestTime}
      />
      <Controls
        onSolve={handleSolve}
        onNewGame={initGame}
        solving={solving}
        solved={solved}
      />
      <main className='app-main'>
        <Game
          board={board}
          solving={solving}
          highlightedTile={highlightedTile}
          celebratingTiles={celebratingTiles}
          showVictory={showVictory}
          isNewRecord={isNewRecord}
          elapsedTime={elapsedTime}
          onTileClick={handleTileClick}
          onPlayAgain={initGame}
        />
      </main>
    </div>
  )
}

export default App
