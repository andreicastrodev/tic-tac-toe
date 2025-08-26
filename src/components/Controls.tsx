interface ControlsProps {
  onNewRound: () => void;
  onResetAll: () => void;
  bestOf: number;
  onBestOfChange: (value: number) => void;
  disabled: boolean;
}

export function Controls({ onNewRound, onResetAll, bestOf, onBestOfChange, disabled }: ControlsProps) {
  const bestOfOptions = [3, 5, 7];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={onNewRound}
          disabled={disabled}
          className="pixel-button bg-accent2 hover:bg-accent2/80 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          NEW ROUND
        </button>
        <button
          onClick={onResetAll}
          disabled={disabled}
          className="pixel-button bg-accent hover:bg-accent/80 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          RESET ALL
        </button>
      </div>
      
      <div className="flex flex-col items-center space-y-2">
        <label className="font-pixel text-sm">BEST OF:</label>
        <div className="flex gap-2">
          {bestOfOptions.map((option) => (
            <button
              key={option}
              onClick={() => onBestOfChange(option)}
              disabled={disabled}
              className={`pixel-button px-3 py-1 text-xs ${
                bestOf === option 
                  ? 'bg-accent3 text-ink dark:text-ink-dark' 
                  : 'bg-card dark:bg-card-dark hover:bg-accent3/50'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}