import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import TasksPage from "./pages/TasksPage";
import UsersPage from "./pages/UsersPage";
import UserDetailPage from "./pages/UserDetailPage";
import FavoritesPage from "./pages/FavoritesPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";

function App() {
  // The tasks are kept here so every page change keeps them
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
        <h1>AUREX React App</h1>
        <p>Routing, API data and Context API</p>
        <Navbar />
      </header>

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <TasksPage
                tasks={tasks}
                onAddTask={addTask}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            }
          />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/users/:id" element={<UserDetailPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer>
        <p>&copy; 2026 Zakia Azhar. AUREX Full-Stack Internship, Month 2 Week 2.</p>
      </footer>
    </>
  );
}

export default App;
