export default function BarCard({ bar, onAdd, onRemove }) {
  return (
    <div>
      <h3>{bar.name}</h3>
      <button onClick={() => onAdd(bar)}>Going</button>
      <button onClick={() => onRemove(bar)}>Not Going</button>
    </div>
  );
}
