import Door from './Door';

export default function Calendar({ days }) {
  return (
    <ul className="calendar">
      {days.map((day) => (
        <Door key={day.id} item={day} />
      ))}
    </ul>
  );
}
