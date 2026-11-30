// One task row. Everything it needs comes from props.
function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={task.completed ? "completed" : ""}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.text}" as completed`}
      />
      <span className="task-text">{task.text}</span>
      <button
        type="button"
        className="delete-btn"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete "${task.text}"`}
      >
        Delete
      </button>
    </li>
  );
}

export default TaskItem;
