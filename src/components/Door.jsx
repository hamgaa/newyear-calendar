export default function Door({ item, isOpened, isLocked, onDoorClick }) {
  function handleClick() {
    if (isLocked) return;
    onDoorClick(item.id);
  }

  const className = [
    'door',
    isOpened ? 'opened' : '',
    isLocked ? 'locked' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li className={className} onClick={handleClick}>
      <span className="door-label">{item.label}</span>
      <div className="door-inside">
        <span className="door-emoji">{item.emoji}</span>
        <p className="door-text">{item.text}</p>
      </div>
    </li>
  );
}
