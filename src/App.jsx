import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

// App owns the state, because both TaskForm and TaskList need the tasks.
function App() {
  const [tasks, setTasks] = useState([]);
  const [nextId, setNextId] = useState(1);

  function addTask(text) {
    setTasks([...tasks, { id: nextId, text: text, completed: false }]);
    setNextId(nextId + 1);
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <>
      <header>
        <h1>React Task Manager</h1>
        <p>Component version: props and state</p>
      </header>

      <main>
        <TaskForm onAddTask={addTask} tasks={tasks} />
        <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
      </main>

      <footer>
        <p>&copy; 2026 Zakia Azhar. AUREX Full-Stack Internship, Month 2 Week 1.</p>
      </footer>
    </>
  );
}

export default App;
