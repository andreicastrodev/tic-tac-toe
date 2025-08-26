import { useState, useEffect, useCallback } from 'react';
import { Board } from './components/Board';
import { Scoreboard } from './components/Scoreboard';
import { Controls } from './components/Controls';
import { Header } from './components/Header';
import { calculateWinner } from './lib/calculateWinner';
import { isDraw } from './lib/isDraw';
import { storage, GameScores, GameSettings } from './lib/storage';
import { toggleTheme, setTheme } from './lib/theme';

type GameStatus = 'playing' | 'won' | 'draw';

function App() {
  const [squares, setSquares] = useState<(string | null)[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');
  const [winningLine, setWinningLine] = useState<number[]>([]);
  const [scores, setScores] = useState<GameScores>(() => storage.getScores());
  const [settings, setSettings] = useState<GameSettings>(() => storage.getSettings());
  const [seriesWinner, setSeriesWinner] = useState<'X' | 'O' | null>(null);

  // Initialize theme on mount
  useEffect(() => {
    setTheme(settings.darkMode);
  }, []);

  // Save settings when they change
  useEffect(() => {
    storage.setSettings(settings);
  }, [settings]);

  // Save scores when they change
  useEffect(() => {
    storage.setScores(scores);
  }, [scores]);

  // Check for series winner
  useEffect(() => {
    const targetWins = Math.ceil(settings.bestOf / 2);
    if (scores.xWins >= targetWins) {
      setSeriesWinner('X');
    } else if (scores.oWins >= targetWins) {
      setSeriesWinner('O');
    } else {
      setSeriesWinner(null);
    }
  }, [scores, settings.bestOf]);

  const handleSquareClick = useCallback((index: number) => {
    if (squares[index] || gameStatus !== 'playing') {
      return;
    }

    const newSquares = [...squares];
    newSquares[index] = isXNext ? 'X' : 'O';
    setSquares(newSquares);

    const winResult = calculateWinner(newSquares);
    if (winResult.winner) {
      setGameStatus('won');
      setWinningLine(winResult.line);
      // Update scores
      setScores(prev => ({
        ...prev,
        xWins: winResult.winner === 'X' ? prev.xWins + 1 : prev.xWins,
        oWins: winResult.winner === 'O' ? prev.oWins + 1 : prev.oWins,
      }));
    } else if (isDraw(newSquares)) {
      setGameStatus('draw');
      setScores(prev => ({ ...prev, draws: prev.draws + 1 }));
    } else {
      setIsXNext(!isXNext);
    }
  }, [squares, gameStatus, isXNext]);

  const handleNewRound = useCallback(() => {
    setSquares(Array(9).fill(null));
    setIsXNext(true);
    setGameStatus('playing');
    setWinningLine([]);
    setSeriesWinner(null);
  }, []);

  const handleResetAll = useCallback(() => {
    handleNewRound();
    const newScores = { xWins: 0, oWins: 0, draws: 0 };
    setScores(newScores);
    storage.clearScores();
  }, [handleNewRound]);

  const handleBestOfChange = useCallback((bestOf: number) => {
    setSettings(prev => ({ ...prev, bestOf }));
    // Reset series if changing best-of
    handleResetAll();
  }, [handleResetAll]);

  const handleThemeToggle = useCallback(() => {
    const newDarkMode = toggleTheme();
    setSettings(prev => ({ ...prev, darkMode: newDarkMode }));
  }, []);

  const getStatusMessage = () => {
    if (seriesWinner) {
      return `🎉 SERIES WINNER: PLAYER ${seriesWinner}! 🎉`;
    }
    if (gameStatus === 'won') {
      const winner = calculateWinner(squares).winner;
      return `🏆 WINNER: PLAYER ${winner}! 🏆`;
    }
    if (gameStatus === 'draw') {
      return '🤝 IT\'S A DRAW! 🤝';
    }
    return `PLAYER ${isXNext ? 'X' : 'O'}'S TURN`;
  };

  const isGameDisabled = gameStatus !== 'playing' || !!seriesWinner;

  return (
    <div className="min-h-screen bg-bg dark:bg-bg-dark transition-colors duration-300">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Header isDark={settings.darkMode} onThemeToggle={handleThemeToggle} />
        
        {/* Status Message */}
        <div className="text-center mb-6">
          <div
            className={`font-pixel text-lg sm:text-xl p-4 bg-card dark:bg-card-dark border-4 border-ink dark:border-ink-dark rounded-none shadow-pixel dark:shadow-pixel-dark ${
              gameStatus !== 'playing' || seriesWinner ? 'winner-banner' : ''
            }`}
            role="status"
            aria-live="polite"
          >
            {getStatusMessage()}
          </div>
        </div>

        {/* Game Board */}
        <div className="flex justify-center mb-8">
          <Board
            squares={squares}
            onClick={handleSquareClick}
            winningLine={winningLine}
            disabled={isGameDisabled}
          />
        </div>

        {/* Scoreboard */}
        <div className="mb-6">
          <Scoreboard scores={scores} />
        </div>

        {/* Series Progress */}
        {settings.bestOf > 1 && (
          <div className="text-center mb-6">
            <div className="font-pixel text-sm text-ink dark:text-ink-dark">
              BEST OF {settings.bestOf} • FIRST TO {Math.ceil(settings.bestOf / 2)} WINS
            </div>
            <div className="font-retro text-xs mt-1 text-ink dark:text-ink-dark opacity-75">
              X: {scores.xWins}/{Math.ceil(settings.bestOf / 2)} • O: {scores.oWins}/{Math.ceil(settings.bestOf / 2)}
            </div>
          </div>
        )}

        {/* Controls */}
        <Controls
          onNewRound={handleNewRound}
          onResetAll={handleResetAll}
          bestOf={settings.bestOf}
          onBestOfChange={handleBestOfChange}
          disabled={false}
        />

        {/* Footer */}
        <div className="text-center mt-8 text-xs font-retro text-ink dark:text-ink-dark opacity-50">
          Built with React + TypeScript + Tailwind
        </div>
      </div>
    </div>
  );
}

export default App;