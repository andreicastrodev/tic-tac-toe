import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  isDark: boolean;
  onThemeToggle: () => void;
}

export function Header({ isDark, onThemeToggle }: HeaderProps) {
  return (
    <header className="flex justify-between items-center mb-8 px-4">
      <h1 className="font-pixel text-2xl sm:text-3xl text-accent slide-in">
        8-BIT TIC-TAC-TOE
      </h1>
      <ThemeToggle isDark={isDark} onToggle={onThemeToggle} />
    </header>
  );
}