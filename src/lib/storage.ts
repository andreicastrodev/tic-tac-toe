export interface GameScores {
  xWins: number;
  oWins: number;
  draws: number;
}

export interface GameSettings {
  bestOf: number;
  darkMode: boolean;
}

const SCORES_KEY = 'tic-tac-toe-scores';
const SETTINGS_KEY = 'tic-tac-toe-settings';

const defaultScores: GameScores = {
  xWins: 0,
  oWins: 0,
  draws: 0,
};

const defaultSettings: GameSettings = {
  bestOf: 3,
  darkMode: false,
};

export const storage = {
  getScores: (): GameScores => {
    try {
      const stored = localStorage.getItem(SCORES_KEY);
      return stored ? JSON.parse(stored) : defaultScores;
    } catch {
      return defaultScores;
    }
  },

  setScores: (scores: GameScores): void => {
    try {
      localStorage.setItem(SCORES_KEY, JSON.stringify(scores));
    } catch {
      // Silently fail if localStorage is not available
    }
  },

  getSettings: (): GameSettings => {
    try {
      const stored = localStorage.getItem(SETTINGS_KEY);
      return stored ? { ...defaultSettings, ...JSON.parse(stored) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  },

  setSettings: (settings: GameSettings): void => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Silently fail if localStorage is not available
    }
  },

  clearScores: (): void => {
    try {
      localStorage.removeItem(SCORES_KEY);
    } catch {
      // Silently fail if localStorage is not available
    }
  },
};