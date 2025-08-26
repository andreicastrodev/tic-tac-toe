import { describe, it, expect } from 'vitest';
import { isDraw } from '../isDraw';

describe('isDraw', () => {
  it('should return false for empty board', () => {
    const squares = Array(9).fill(null);
    expect(isDraw(squares)).toBe(false);
  });

  it('should return false for partially filled board', () => {
    const squares = ['X', 'O', null, 'O', 'X', null, null, null, null];
    expect(isDraw(squares)).toBe(false);
  });

  it('should return true for completely filled board', () => {
    const squares = ['X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', 'O'];
    expect(isDraw(squares)).toBe(true);
  });

  it('should return true even if there is a winner on a full board', () => {
    const squares = ['X', 'X', 'X', 'O', 'O', 'X', 'O', 'X', 'O'];
    expect(isDraw(squares)).toBe(true);
  });
});