import TaskItem from "./TaskItem";

// List component: renders one TaskItem for every task it receives in props.
function TaskList({ tasks, onToggle, onDelete }) {
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <section className="card">
      <h2>My Tasks</h2>

      {tasks.length === 0 ? (
        <p className="muted">No tasks yet. Add your first task above.</p>
      ) : (
        <>
          <p className="muted">
            {completedCount} of {tasks.length} tasks completed
          </p>
          <ul className="task-list">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

export default TaskList;
