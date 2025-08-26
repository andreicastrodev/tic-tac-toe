export function isDraw(squares: (string | null)[]): boolean {
  return squares.every(square => square !== null);
}