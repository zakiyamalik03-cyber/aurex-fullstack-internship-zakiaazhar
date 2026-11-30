import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

// Page 1: the Week 1 Task Manager, used as a page.
// The tasks live in App (the parent), so they are not lost when you change pages.
function TasksPage({ tasks, onAddTask, onToggle, onDelete }) {
  return (
    <>
      <TaskForm onAddTask={onAddTask} tasks={tasks} />
      <TaskList tasks={tasks} onToggle={onToggle} onDelete={onDelete} />
    </>
  );
}

export default TasksPage;
