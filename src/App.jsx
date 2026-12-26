import { useState } from 'react';
import Calendar from './components/Calendar';
import { days } from './data/data';

export default function App() {
  const [openedCount, setOpenedCount] = useState(0);

  function handleDoorOpen() {
    setOpenedCount((prev) => prev + 1);
  }

  return (
    <main className="app">
      <h1 className="app-title">newyear calendar</h1>
      <p className="stats">
        Відкрито віконець: {openedCount} з {days.length}.
      </p>
      <Calendar days={days} onDoorOpen={handleDoorOpen} />
    </main>
  );
}
