export default function Door({ item }) {
  return (
    <li className="door">
      <span className="door-label">{item.label}</span>
      <div className="door-inside">
        <span className="door-emoji">{item.emoji}</span>
        <p className="door-text">{item.text}</p>
      </div>
    </li>
  );
}
