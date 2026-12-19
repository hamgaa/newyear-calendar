export default function Door({ item, isOpened, onDoorClick }) {
  function handleClick() {
    onDoorClick(item.id);
  }

  return (
    <li
      className={isOpened ? 'door opened' : 'door'}
      onClick={handleClick}
    >
      <span className="door-label">{item.label}</span>
      <div className="door-inside">
        <span className="door-emoji">{item.emoji}</span>
        <p className="door-text">{item.text}</p>
      </div>
    </li>
  );
}
