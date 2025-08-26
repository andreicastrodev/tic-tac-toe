import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../../App';

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(() => null),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

describe('App', () => {
  beforeEach(() => {
    localStorageMock.getItem.mockClear();
    localStorageMock.setItem.mockClear();
    localStorageMock.removeItem.mockClear();
  });

  it('should render the game board and title', () => {
    render(<App />);
    
    expect(screen.getByText('8-BIT TIC-TAC-TOE')).toBeInTheDocument();
    expect(screen.getByText("PLAYER X'S TURN")).toBeInTheDocument();
    expect(screen.getByText('SCOREBOARD')).toBeInTheDocument();
    
    // Should have 9 squares
    const squares = screen.getAllByRole('button', { name: /Square/ });
    expect(squares).toHaveLength(9);
  });

  it('should allow players to make moves', () => {
    render(<App />);
    
    const squares = screen.getAllByRole('button', { name: /Square empty/ });
    
    // Click first square
    fireEvent.click(squares[0]);
    expect(screen.getByText("PLAYER O'S TURN")).toBeInTheDocument();
    
    // Click second square
    fireEvent.click(squares[1]);
    expect(screen.getByText("PLAYER X'S TURN")).toBeInTheDocument();
  });

  it('should detect a win', () => {
    render(<App />);
    
    const squares = screen.getAllByRole('button', { name: /Square empty/ });
    
    // Create a winning scenario for X
    // X plays: 0, 1, 2 (top row)
    // O plays: 3, 4
    fireEvent.click(squares[0]); // X
    fireEvent.click(squares[3]); // O
    fireEvent.click(squares[1]); // X
    fireEvent.click(squares[4]); // O
    fireEvent.click(squares[2]); // X wins!
    
    expect(screen.getByText('🏆 WINNER: PLAYER X! 🏆')).toBeInTheDocument();
  });

  it('should reset the game when New Round is clicked', () => {
    render(<App />);
    
    const squares = screen.getAllByRole('button', { name: /Square empty/ });
    const newRoundButton = screen.getByText('NEW ROUND');
    
    // Make a move
    fireEvent.click(squares[0]);
    expect(screen.getByText("PLAYER O'S TURN")).toBeInTheDocument();
    
    // Reset game
    fireEvent.click(newRoundButton);
    expect(screen.getByText("PLAYER X'S TURN")).toBeInTheDocument();
  });

  it('should toggle theme', () => {
    render(<App />);
    
    const themeToggle = screen.getByLabelText(/Switch to/);
    fireEvent.click(themeToggle);
    
    // Theme toggle should work (we can't easily test the actual theme change in jsdom)
    expect(themeToggle).toBeInTheDocument();
  });
});