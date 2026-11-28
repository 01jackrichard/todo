# To-Do List App

A clean, responsive interactive To-Do List web application built with vanilla HTML, CSS, and JavaScript. Tasks are dynamically rendered via DOM manipulation and persisted in `localStorage` so they remain across page refreshes.

## Features

- **Add Tasks**: Create new tasks via the input form (whitespace-trimmed, empty submissions ignored).
- **Mark Complete**: Toggle completion by clicking the checkbox or task text, with distinct strikethrough and muted styling.
- **Delete Tasks**: Remove individual tasks or clear all completed tasks at once.
- **Filter Views**: Switch between **All**, **Active**, and **Completed** tasks with a live remaining-items counter.
- **Persistent Storage**: Automatically saves and restores tasks using `localStorage`.
- **Accessible & Responsive**: Semantic HTML, keyboard focus indicators, ARIA labels, and mobile-friendly layout.

## Project Structure

```text
todo/
├── index.html   # App markup and semantic layout
├── styles.css   # Responsive styling and completed-task states
├── app.js       # DOM manipulation, filtering, and localStorage sync
└── README.md    # Project documentation
```

## Getting Started

No build step or dependencies required.

1. Clone the repository:
   ```bash
   git clone https://github.com/01jackrichard/todo.git
   cd todo
   ```
2. Open `index.html` directly in your browser, or serve the folder with any static server:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (DOM API & `localStorage`)
