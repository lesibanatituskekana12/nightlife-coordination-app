import BarList from '../components/BarList';
export default function Dashboard() {
  const bars = [];
  return <div><h1>Your Dashboard</h1><BarList bars={bars} /></div>;
}
