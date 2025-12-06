function TaskItem({ id, texte, fait, onToggle, onDelete }) {
  return (
    <li className={fait ? "tache tache-fait" : "tache"}>
      <label>
        <input type="checkbox" checked={fait} onChange={() => onToggle(id)} />
        <span>{texte}</span>
      </label>
      <button onClick={() => onDelete(id)}>Supprimer</button>
    </li>
  );
}

export default TaskItem;
