import { Square } from './Square';

interface BoardProps {
  squares: (string | null)[];
  onClick: (index: number) => void;
  winningLine: number[];
  disabled: boolean;
}

export function Board({ squares, onClick, winningLine, disabled }: BoardProps) {
  const renderSquare = (i: number) => (
    <Square
      key={i}
      value={squares[i]}
      onClick={() => onClick(i)}
      isWinning={winningLine.includes(i)}
      disabled={disabled}
    />
  );

  return (
    <div
      className="grid grid-cols-3 gap-2 p-4 bg-card dark:bg-card-dark rounded-none border-4 border-ink dark:border-ink-dark"
      style={{
        boxShadow: '6px 6px 0px 0px var(--ink)',
      }}
      role="grid"
      aria-label="Tic-tac-toe board"
    >
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(renderSquare)}
    </div>
  );
}