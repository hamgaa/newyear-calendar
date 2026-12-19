import { useState } from 'react';
import Door from './Door';

export default function Calendar({ days }) {
  const [openedIds, setOpenedIds] = useState([]);

  function handleDoorClick(id) {
    setOpenedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  return (
    <ul className="calendar">
      {days.map((day) => (
        <Door
          key={day.id}
          item={day}
          isOpened={openedIds.includes(day.id)}
          onDoorClick={handleDoorClick}
        />
      ))}
    </ul>
  );
}
