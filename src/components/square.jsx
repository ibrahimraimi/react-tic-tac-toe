export function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      <span className="value">{value}</span>
    </button>
  );
}
