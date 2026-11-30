import { useState } from "react";

// Form component: collects the text of a new task.
// It receives the function onAddTask from its parent (App) as a prop.
function TaskForm({ onAddTask, tasks }) {
  const [text, setText] = useState("");   // what the user is typing
  const [error, setError] = useState(""); // validation message

  function validate(value) {
    const trimmed = value.trim();
    if (trimmed === "") {
      return "Please write a task before adding it.";
    }
    if (trimmed.length < 3) {
      return "The task must be at least 3 characters long.";
    }
    if (trimmed.length > 60) {
      return "The task must be 60 characters or fewer.";
    }
    const isDuplicate = tasks.some(
      (task) => task.text.toLowerCase() === trimmed.toLowerCase()
    );
    if (isDuplicate) {
      return "This task is already in your list.";
    }
    return "";
  }

  function handleSubmit(event) {
    event.preventDefault();

    const message = validate(text);
    if (message !== "") {
      setError(message);
      return;
    }

    onAddTask(text.trim()); // tell the parent to add the task
    setText("");
    setError("");
  }

  return (
    <section className="card">
      <h2>Add a Task</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="task-input">New task</label>
        <div className="form-row">
          <input
            id="task-input"
            type="text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="e.g. Learn React props"
            autoComplete="off"
          />
          <button type="submit">Add Task</button>
        </div>
      </form>
      <p className="error" role="alert">{error}</p>
    </section>
  );
}

export default TaskForm;
