import BarList from '../components/BarList';
export default function Home() {
  const bars = [];
  return <div><h1>Bars in your area</h1><BarList bars={bars} /></div>;
}
