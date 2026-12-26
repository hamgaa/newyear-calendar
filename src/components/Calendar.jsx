import { useState } from 'react';
import { TODAY } from '../settings';
import Door from './Door';

export default function Calendar({ days, onDoorOpen }) {
  const [openedIds, setOpenedIds] = useState([]);

  function handleDoorClick(id) {
    if (openedIds.includes(id)) return;
    setOpenedIds((prev) => [...prev, id]);
    onDoorOpen?.();
  }

  return (
    <ul className="calendar">
      {days.map((day) => {
        const isLocked = day.date > TODAY;

        return (
          <Door
            key={day.id}
            item={day}
            isOpened={openedIds.includes(day.id)}
            isLocked={isLocked}
            onDoorClick={handleDoorClick}
          />
        );
      })}
    </ul>
  );
}
