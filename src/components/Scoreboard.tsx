import { GameScores } from '../lib/storage';

interface ScoreboardProps {
  scores: GameScores;
}

export function Scoreboard({ scores }: ScoreboardProps) {
  return (
    <div className="bg-card dark:bg-card-dark p-6 border-4 border-ink dark:border-ink-dark rounded-none shadow-pixel dark:shadow-pixel-dark">
      <h2 className="font-pixel text-xl mb-4 text-center text-accent">SCOREBOARD</h2>
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="flex flex-col">
          <span className="font-pixel text-2xl text-accent mb-1">{scores.xWins}</span>
          <span className="font-retro text-lg">Player X</span>
        </div>
        <div className="flex flex-col">
          <span className="font-pixel text-2xl text-ink dark:text-ink-dark mb-1">{scores.draws}</span>
          <span className="font-retro text-lg">Draws</span>
        </div>
        <div className="flex flex-col">
          <span className="font-pixel text-2xl text-accent3 mb-1">{scores.oWins}</span>
          <span className="font-retro text-lg">Player O</span>
        </div>
      </div>
    </div>
  );
}