# AUREX Full-Stack Internship (Month 2)

- **Intern Name:** Zakia Azhar
- **Internship Domain:** Full-Stack Engineering
- **Week Number:** Week 1 (Month 2)

## Task / Project Description
- **Task 1: React Project Setup and GitHub.** Created a new React project with Vite and pushed it to GitHub.
- **Task 2: React Task Manager (Component Version).** Rebuilt my Month 1 Task Manager as a React application with separate components. The tasks are managed with `useState`, and data is passed to the components with props.

## Features
- Add a task (form component with validation)
- Show the tasks in a list component using props
- Mark a task as completed
- Delete a task
- Task counter

## Project Structure
```
src/
├── components/
│   ├── TaskForm.jsx   (form to add a task)
│   ├── TaskList.jsx   (renders the list using props)
│   └── TaskItem.jsx   (one task row)
├── App.jsx            (owns the tasks state)
├── App.css
├── index.css
└── main.jsx
```

## Technologies Used
- React.js (components, props, useState)
- Vite
- Node.js and npm
- Git and GitHub

## How to Run the Project
1. Clone the repository:
   ```bash
   git clone https://github.com/zakiyamalik03-cyber/aurex-fullstack-internship-zakiaazhar.git
   ```
2. Open the project folder:
   ```bash
   cd aurex-fullstack-internship-zakiaazhar
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the link shown in the terminal (usually http://localhost:5173).

## What I Learned
- Creating a React project with Vite and its folder structure
- Building components and passing data with props
- Managing state with the useState hook
- Lifting state up to the parent component (App)
- Rendering lists with map() and keys

## Known Limitations / Issues
- Tasks are kept in memory only, so they disappear after a page refresh. A backend and database will be added in later weeks.
