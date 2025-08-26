interface SquareProps {
  value: string | null;
  onClick: () => void;
  isWinning: boolean;
  disabled: boolean;
}

export function Square({ value, onClick, isWinning, disabled }: SquareProps) {
  const handleClick = () => {
    if (!disabled && !value) {
      onClick();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <button
      className={`game-square font-pixel text-4xl flex items-center justify-center cursor-pointer ${
        isWinning ? 'winning-square' : ''
      } ${disabled ? 'opacity-75 cursor-not-allowed' : 'hover:bg-accent2 dark:hover:bg-accent2'} ${
        value === 'X' ? 'text-accent' : value === 'O' ? 'text-accent3' : ''
      }`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      disabled={disabled || !!value}
      aria-label={`Square ${value || 'empty'}`}
    >
      {value}
    </button>
  );
}