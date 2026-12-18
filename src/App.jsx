import Calendar from './components/Calendar';
import { days } from './data/data';

export default function App() {
  return (
    <main className="app">
      <h1 className="app-title">newyear calendar</h1>
      <Calendar days={days} />
    </main>
  );
}
