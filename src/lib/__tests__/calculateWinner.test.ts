import { describe, it, expect } from 'vitest';
import { calculateWinner } from '../calculateWinner';

describe('calculateWinner', () => {
  it('should return null for empty board', () => {
    const squares = Array(9).fill(null);
    const result = calculateWinner(squares);
    expect(result.winner).toBeNull();
    expect(result.line).toEqual([]);
  });

  it('should detect horizontal wins', () => {
    // Top row
    const squares1 = ['X', 'X', 'X', null, null, null, null, null, null];
    const result1 = calculateWinner(squares1);
    expect(result1.winner).toBe('X');
    expect(result1.line).toEqual([0, 1, 2]);

    // Middle row
    const squares2 = [null, null, null, 'O', 'O', 'O', null, null, null];
    const result2 = calculateWinner(squares2);
    expect(result2.winner).toBe('O');
    expect(result2.line).toEqual([3, 4, 5]);

    // Bottom row
    const squares3 = [null, null, null, null, null, null, 'X', 'X', 'X'];
    const result3 = calculateWinner(squares3);
    expect(result3.winner).toBe('X');
    expect(result3.line).toEqual([6, 7, 8]);
  });

  it('should detect vertical wins', () => {
    // Left column
    const squares1 = ['O', null, null, 'O', null, null, 'O', null, null];
    const result1 = calculateWinner(squares1);
    expect(result1.winner).toBe('O');
    expect(result1.line).toEqual([0, 3, 6]);

    // Middle column
    const squares2 = [null, 'X', null, null, 'X', null, null, 'X', null];
    const result2 = calculateWinner(squares2);
    expect(result2.winner).toBe('X');
    expect(result2.line).toEqual([1, 4, 7]);

    // Right column
    const squares3 = [null, null, 'O', null, null, 'O', null, null, 'O'];
    const result3 = calculateWinner(squares3);
    expect(result3.winner).toBe('O');
    expect(result3.line).toEqual([2, 5, 8]);
  });

  it('should detect diagonal wins', () => {
    // Top-left to bottom-right
    const squares1 = ['X', null, null, null, 'X', null, null, null, 'X'];
    const result1 = calculateWinner(squares1);
    expect(result1.winner).toBe('X');
    expect(result1.line).toEqual([0, 4, 8]);

    // Top-right to bottom-left
    const squares2 = [null, null, 'O', null, 'O', null, 'O', null, null];
    const result2 = calculateWinner(squares2);
    expect(result2.winner).toBe('O');
    expect(result2.line).toEqual([2, 4, 6]);
  });

  it('should return null for no winner', () => {
    const squares = ['X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', 'O'];
    const result = calculateWinner(squares);
    expect(result.winner).toBeNull();
    expect(result.line).toEqual([]);
  });

  it('should return the first winner found', () => {
    // Both X and O have winning combinations (shouldn't happen in real game)
    const squares = ['X', 'X', 'X', 'O', 'O', 'O', null, null, null];
    const result = calculateWinner(squares);
    expect(result.winner).toBe('X'); // First row is checked first
    expect(result.line).toEqual([0, 1, 2]);
  });
});