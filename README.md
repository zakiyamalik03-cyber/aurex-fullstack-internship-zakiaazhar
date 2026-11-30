# AUREX Full-Stack Internship (Month 2)

- **Intern Name:** Zakia Azhar
- **Internship Domain:** Full-Stack Engineering
- **Current Week:** Week 2 (Month 2)

## Task / Project Description
- **Week 1:** React project setup with Vite and a React Task Manager built with components, props and state.
- **Week 2:** Extended the project into a multi-page React application that fetches data from a public REST API and shares state with the Context API.

## Pages
| Route | Page |
|---|---|
| `/` | Task Manager (Week 1) |
| `/users` | List of users fetched from the JSONPlaceholder API |
| `/users/:id` | User details (route parameter) |
| `/favorites` | Favourite users saved with the Context API |

## Features
- React Router with four pages and a "page not found" page
- Data fetching with `fetch()` and `useEffect` (custom `useFetch` hook)
- Loading and error states, with a "Try again" button
- Context API (`FavoritesContext`) for the favourite users, also used by the navigation badge
- Responsive layout with CSS Grid and Flexbox

## Project Structure
```
src/
├── components/   Navbar, Status, TaskForm, TaskList, TaskItem
├── context/      FavoritesContext.jsx
├── hooks/        useFetch.js
├── pages/        TasksPage, UsersPage, UserDetailPage, FavoritesPage, NotFoundPage
├── App.jsx
└── main.jsx
```

## Technologies Used
- React.js, React Router
- Context API, useState, useEffect
- Vite, Node.js and npm
- Git and GitHub

## How to Run the Project
```bash
git clone https://github.com/zakiyamalik03-cyber/aurex-fullstack-internship-zakiaazhar.git
cd aurex-fullstack-internship-zakiaazhar
npm install
npm run dev
```
Open the link shown in the terminal (usually http://localhost:5173).

## What I Learned
- Routing with React Router (Routes, Route, Link, NavLink, route parameters)
- Fetching data from a REST API and handling loading and error states
- Sharing state with the Context API instead of passing props through many levels
- Deploying a single page application

## Known Limitations / Issues
- The tasks and favourites are kept in memory, so they reset when the page is refreshed. A backend and database will be added in later weeks.
