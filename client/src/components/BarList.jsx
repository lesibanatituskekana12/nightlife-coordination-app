import BarCard from './BarCard';
export default function BarList({ bars, onAdd, onRemove }) {
  return <div>{bars.map(bar => <BarCard key={bar.name} bar={bar} onAdd={onAdd} onRemove={onRemove} />)}</div>;
}
